require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const crypto = require("crypto");
const promClient = require("prom-client");
const pool = require("./db");
const { publishEvent } = require("./sqs");

const app = express();
const PORT = process.env.PORT || 3000;

const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });

const httpDuration = new promClient.Histogram({
  name: "http_request_duration_seconds",
  help: "Duration of HTTP requests in seconds",
  labelNames: ["method", "route", "status"],
  buckets: [0.05, 0.1, 0.3, 0.5, 1, 2, 5],
  registers: [register],
});

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  const end = httpDuration.startTimer();
  res.on("finish", () => end({ method: req.method, route: req.path, status: String(res.statusCode) }));
  next();
});

function auth(req, res, next) {
  const user = req.header("x-user-id");
  if (!user) return res.status(401).json({ error: "unauthenticated" });
  req.userId = user;
  next();
}

function adminOnly(req, res, next) {
  if (req.header("x-user-role") !== "admin") return res.status(403).json({ error: "forbidden" });
  next();
}

app.get("/health", (_req, res) => res.json({ status: "ok", service: "booking-api" }));

app.get("/ready", async (_req, res) => {
  try { await pool.query("SELECT 1"); res.json({ status: "ready" }); }
  catch (e) { res.status(503).json({ status: "not-ready", error: e.message }); }
});

app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.post("/api/bookings/test-drives", auth, async (req, res) => {
  const { car_slug, showroom, slot } = req.body || {};
  if (!car_slug || !showroom || !slot) return res.status(400).json({ error: "missing_fields" });
  try {
    const { rows } = await pool.query(
      "INSERT INTO test_drives (user_id, car_slug, showroom, slot) VALUES ($1,$2,$3,$4) RETURNING *",
      [req.userId, car_slug, showroom, slot]
    );
    await publishEvent("test_drive_created", rows[0]);
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "slot_taken" });
    console.error(e); res.status(500).json({ error: "internal_error" });
  }
});

app.post("/api/bookings/reservations", auth, async (req, res) => {
  const { car_slug, token_amount } = req.body || {};
  if (!car_slug || !token_amount) return res.status(400).json({ error: "missing_fields" });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows: carRows } = await client.query("SELECT * FROM cars WHERE slug = $1 FOR UPDATE", [car_slug]);
    if (!carRows[0]) { await client.query("ROLLBACK"); return res.status(404).json({ error: "car_not_found" }); }
    if (carRows[0].status !== "available") { await client.query("ROLLBACK"); return res.status(409).json({ error: "car_not_available" }); }
    await client.query("UPDATE cars SET status = 'reserved' WHERE slug = $1", [car_slug]);
    const reference = "VEL-" + crypto.randomBytes(4).toString("hex").toUpperCase();
    const { rows } = await client.query(
      "INSERT INTO reservations (user_id, car_slug, token_amount, reference) VALUES ($1,$2,$3,$4) RETURNING *",
      [req.userId, car_slug, token_amount, reference]
    );
    await client.query("COMMIT");
    await publishEvent("reservation_created", rows[0]);
    res.status(201).json(rows[0]);
  } catch (e) {
    await client.query("ROLLBACK"); console.error(e); res.status(500).json({ error: "internal_error" });
  } finally { client.release(); }
});

app.get("/api/bookings/me", auth, async (req, res) => {
  try {
    const drives = await pool.query("SELECT * FROM test_drives WHERE user_id = $1 ORDER BY created_at DESC", [req.userId]);
    const resv = await pool.query("SELECT * FROM reservations WHERE user_id = $1 ORDER BY created_at DESC", [req.userId]);
    res.json({ test_drives: drives.rows, reservations: resv.rows });
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

// ---- Admin routes ----
app.get("/api/admin/bookings", adminOnly, async (_req, res) => {
  try {
    const drives = await pool.query("SELECT * FROM test_drives ORDER BY created_at DESC LIMIT 100");
    const resv = await pool.query("SELECT * FROM reservations ORDER BY created_at DESC LIMIT 100");
    res.json({ test_drives: drives.rows, reservations: resv.rows });
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

app.post("/api/admin/test-drives/:id/:action", adminOnly, async (req, res) => {
  const { action } = req.params;
  if (!["approve", "reject"].includes(action)) return res.status(400).json({ error: "invalid_action" });
  const status = action === "approve" ? "approved" : "rejected";
  try {
    const { rows } = await pool.query("UPDATE test_drives SET status = $1 WHERE id = $2 RETURNING *", [status, req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    await publishEvent("test_drive_" + status, rows[0]);
    res.json(rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

app.post("/api/admin/reservations/:id/:action", adminOnly, async (req, res) => {
  const { action } = req.params;
  if (!["approve", "cancel"].includes(action)) return res.status(400).json({ error: "invalid_action" });
  const status = action === "approve" ? "confirmed" : "cancelled";
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const { rows } = await client.query("UPDATE reservations SET status = $1 WHERE id = $2 RETURNING *", [status, req.params.id]);
    if (!rows[0]) { await client.query("ROLLBACK"); return res.status(404).json({ error: "not_found" }); }
    if (action === "cancel") {
      await client.query("UPDATE cars SET status = 'available' WHERE slug = $1", [rows[0].car_slug]);
    }
    await client.query("COMMIT");
    res.json(rows[0]);
  } catch (e) { await client.query("ROLLBACK"); console.error(e); res.status(500).json({ error: "internal_error" }); }
  finally { client.release(); }
});

app.get("/api/admin/stats", adminOnly, async (_req, res) => {
  try {
    const cars = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='available')::int AS available FROM cars");
    const drives = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='pending')::int AS pending FROM test_drives");
    const resv = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='reserved')::int AS active FROM reservations");
    res.json({ cars: cars.rows[0], test_drives: drives.rows[0], reservations: resv.rows[0] });
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

const server = app.listen(PORT, () => console.log(`booking-api listening on ${PORT}`));
process.on("SIGTERM", async () => { server.close(async () => { try { await pool.end(); } catch {} process.exit(0); }); });
