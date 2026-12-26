require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const promClient = require("prom-client");
const pool = require("./db");
const { connectCache, getCache } = require("./cache");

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

function adminOnly(req, res, next) {
  if (req.header("x-user-role") !== "admin") return res.status(403).json({ error: "forbidden" });
  next();
}

app.get("/health", (_req, res) => res.json({ status: "ok", service: "catalog-api" }));

app.get("/ready", async (_req, res) => {
  try { await pool.query("SELECT 1"); res.json({ status: "ready" }); }
  catch (e) { res.status(503).json({ status: "not-ready", error: e.message }); }
});

app.get("/metrics", async (_req, res) => {
  res.set("Content-Type", register.contentType);
  res.end(await register.metrics());
});

app.get("/api/cars", async (_req, res) => {
  try {
    const cache = getCache();
    if (cache) {
      const cached = await cache.get("cars:list");
      if (cached) return res.json(JSON.parse(cached));
    }
    const { rows } = await pool.query("SELECT * FROM cars ORDER BY created_at DESC LIMIT 50");
    if (cache) await cache.set("cars:list", JSON.stringify(rows), { EX: 60 });
    res.json(rows);
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

app.get("/api/cars/:slug", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT * FROM cars WHERE slug = $1", [req.params.slug]);
    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    res.json(rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

// ---- Admin: cars CRUD ----
app.post("/api/admin/cars", adminOnly, async (req, res) => {
  const { slug, brand, model, year, price, fuel, color, status, image_url, model_url } = req.body || {};
  if (!slug || !brand || !model) return res.status(400).json({ error: "missing_fields" });
  try {
    const { rows } = await pool.query(
      "INSERT INTO cars (slug, brand, model, year, price, fuel, color, status, image_url, model_url) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) RETURNING *",
      [slug, brand, model, year || null, price || null, fuel || null, color || null, status || "available", image_url || null, model_url || null]
    );
    const cache = getCache();
    if (cache) await cache.del("cars:list");
    res.status(201).json(rows[0]);
  } catch (e) {
    if (e.code === "23505") return res.status(409).json({ error: "slug_exists" });
    console.error(e); res.status(500).json({ error: "internal_error" });
  }
});

app.put("/api/admin/cars/:slug", adminOnly, async (req, res) => {
  const fields = ["brand", "model", "year", "price", "fuel", "color", "status", "image_url", "model_url"];
  const updates = []; const values = []; let idx = 1;
  for (const f of fields) {
    if (req.body[f] !== undefined) { updates.push(`${f} = $${idx++}`); values.push(req.body[f]); }
  }
  if (!updates.length) return res.status(400).json({ error: "no_fields" });
  values.push(req.params.slug);
  try {
    const { rows } = await pool.query(`UPDATE cars SET ${updates.join(", ")} WHERE slug = $${idx} RETURNING *`, values);
    if (!rows[0]) return res.status(404).json({ error: "not_found" });
    const cache = getCache();
    if (cache) await cache.del("cars:list");
    res.json(rows[0]);
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

app.delete("/api/admin/cars/:slug", adminOnly, async (req, res) => {
  try {
    const { rowCount } = await pool.query("DELETE FROM cars WHERE slug = $1", [req.params.slug]);
    if (!rowCount) return res.status(404).json({ error: "not_found" });
    const cache = getCache();
    if (cache) await cache.del("cars:list");
    res.json({ deleted: req.params.slug });
  } catch (e) { console.error(e); res.status(500).json({ error: "internal_error" }); }
});

const server = app.listen(PORT, () => console.log(`catalog-api listening on ${PORT}`));

async function shutdown() {
  console.log("shutting down...");
  server.close(async () => {
    try { await pool.end(); } catch {}
    const cache = getCache();
    if (cache) { try { await cache.quit(); } catch {} }
    process.exit(0);
  });
}
process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);

connectCache().catch((e) => console.warn("redis not connected:", e.message));
