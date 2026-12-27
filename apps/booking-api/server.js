require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const promClient = require("prom-client");
const pool = require("./db");
const app = express();
const PORT = process.env.PORT || 3002;
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });
const httpDuration = new promClient.Histogram({ name:"http_request_duration_seconds", help:"Duration", labelNames:["method","route","status"], buckets:[0.05,0.1,0.3,0.5,1,2,5], registers:[register] });
app.use(helmet({ contentSecurityPolicy:false }));
app.use(cors());
app.use(express.json());
app.use((req,res,next)=>{ const end=httpDuration.startTimer(); res.on("finish",()=>end({method:req.method,route:req.path,status:String(res.statusCode)})); next(); });
function auth(req,res,next){ const u=req.header("x-user-id"); if(!u) return res.status(401).json({error:"unauthenticated"}); req.userId=u; next(); }
function adminOnly(req,res,next){ if(req.header("x-user-role")!=="admin") return res.status(403).json({error:"forbidden"}); next(); }
app.get("/health",(_q,r)=>r.json({status:"ok",service:"booking-api",db:"postgres"}));
app.get("/ready",async(_q,r)=>{ try{ await pool.query("SELECT 1"); r.json({status:"ready"}); }catch(e){ r.status(503).json({status:"not-ready",error:e.message}); } });
app.get("/metrics",async(_q,r)=>{ r.set("Content-Type",register.contentType); r.end(await register.metrics()); });
app.post("/api/bookings/test-drives", auth, async(q,r)=>{
  const {car_slug,showroom,slot} = q.body||{};
  if(!car_slug||!showroom||!slot) return r.status(400).json({error:"missing_fields"});
  try{ const {rows}=await pool.query("INSERT INTO test_drives (user_id, car_slug, showroom, slot) VALUES ($1,$2,$3,$4) RETURNING *",[q.userId,car_slug,showroom,slot]); r.status(201).json(rows[0]); }
  catch(e){ if(e.code==="23505") return r.status(409).json({error:"slot_taken"}); console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.post("/api/bookings/reservations", auth, async(q,r)=>{
  const {car_slug,token_amount} = q.body||{};
  if(!car_slug||!token_amount) return r.status(400).json({error:"missing_fields"});
  const client = await pool.connect();
  try{
    await client.query("BEGIN");
    const {rows:carRows}=await client.query("SELECT * FROM cars WHERE slug=$1 FOR UPDATE",[car_slug]);
    if(!carRows[0]){ await client.query("ROLLBACK"); return r.status(404).json({error:"car_not_found"}); }
    if(carRows[0].status!=="available"){ await client.query("ROLLBACK"); return r.status(409).json({error:"car_not_available"}); }
    await client.query("UPDATE cars SET status='reserved' WHERE slug=$1",[car_slug]);
    const reference = "VEL-" + crypto.randomBytes(4).toString("hex").toUpperCase();
    const {rows}=await client.query("INSERT INTO reservations (user_id, car_slug, token_amount, reference) VALUES ($1,$2,$3,$4) RETURNING *",[q.userId,car_slug,token_amount,reference]);
    await client.query("COMMIT");
    r.status(201).json(rows[0]);
  }catch(e){ await client.query("ROLLBACK"); console.error(e); r.status(500).json({error:"internal_error"}); }
  finally{ client.release(); }
});
app.get("/api/bookings/me", auth, async(q,r)=>{
  try{
    const td = await pool.query("SELECT * FROM test_drives WHERE user_id=$1 ORDER BY created_at DESC",[q.userId]);
    const rs = await pool.query("SELECT * FROM reservations WHERE user_id=$1 ORDER BY created_at DESC",[q.userId]);
    r.json({ test_drives: td.rows, reservations: rs.rows });
  }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.get("/api/admin/bookings", adminOnly, async(_q,r)=>{
  try{
    const td = await pool.query("SELECT * FROM test_drives ORDER BY created_at DESC LIMIT 100");
    const rs = await pool.query("SELECT * FROM reservations ORDER BY created_at DESC LIMIT 100");
    r.json({ test_drives: td.rows, reservations: rs.rows });
  }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.post("/api/admin/test-drives/:id/:action", adminOnly, async(q,r)=>{
  const a=q.params.action;
  if(!["approve","reject"].includes(a)) return r.status(400).json({error:"invalid_action"});
  const status = a==="approve" ? "approved" : "rejected";
  try{ const {rows}=await pool.query("UPDATE test_drives SET status=$1 WHERE id=$2 RETURNING *",[status,q.params.id]); if(!rows[0]) return r.status(404).json({error:"not_found"}); r.json(rows[0]); }
  catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.post("/api/admin/reservations/:id/:action", adminOnly, async(q,r)=>{
  const a=q.params.action;
  if(!["approve","cancel"].includes(a)) return r.status(400).json({error:"invalid_action"});
  const status = a==="approve" ? "confirmed" : "cancelled";
  const client = await pool.connect();
  try{
    await client.query("BEGIN");
    const {rows}=await client.query("UPDATE reservations SET status=$1 WHERE id=$2 RETURNING *",[status,q.params.id]);
    if(!rows[0]){ await client.query("ROLLBACK"); return r.status(404).json({error:"not_found"}); }
    if(a==="cancel") await client.query("UPDATE cars SET status='available' WHERE slug=$1",[rows[0].car_slug]);
    await client.query("COMMIT");
    r.json(rows[0]);
  }catch(e){ await client.query("ROLLBACK"); console.error(e); r.status(500).json({error:"internal_error"}); }
  finally{ client.release(); }
});
app.get("/api/admin/stats", adminOnly, async(_q,r)=>{
  try{
    const cars = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='available')::int AS available FROM cars");
    const td = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='pending')::int AS pending FROM test_drives");
    const rs = await pool.query("SELECT count(*)::int AS total, count(*) FILTER (WHERE status='reserved')::int AS active FROM reservations");
    r.json({ cars: cars.rows[0], test_drives: td.rows[0], reservations: rs.rows[0] });
  }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
async function runMigrations(){
  const dir = path.join(__dirname,"migrations");
  if(!fs.existsSync(dir)) return;
  for(const f of fs.readdirSync(dir).filter(x=>x.endsWith(".sql")).sort()){
    try{ await pool.query(fs.readFileSync(path.join(dir,f),"utf8")); console.log("[migrate] applied:", f); }
    catch(e){ if(!/already exists/i.test(e.message)) console.error("[migrate] failed:", f, e.message); }
  }
}
(async()=>{ await runMigrations(); app.listen(PORT, ()=>console.log(`booking-api (postgres) on ${PORT}`)); })();
