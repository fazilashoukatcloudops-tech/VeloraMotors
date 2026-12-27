require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const promClient = require("prom-client");
const fs = require("fs");
const path = require("path");
const pool = require("./db");
const app = express();
const PORT = process.env.PORT || 3001;
const register = new promClient.Registry();
promClient.collectDefaultMetrics({ register });
const httpDuration = new promClient.Histogram({ name:"http_request_duration_seconds", help:"Duration", labelNames:["method","route","status"], buckets:[0.05,0.1,0.3,0.5,1,2,5], registers:[register] });
app.use(helmet({ contentSecurityPolicy:false }));
app.use(cors());
app.use(express.json());
app.use((req,res,next)=>{ const end=httpDuration.startTimer(); res.on("finish",()=>end({method:req.method,route:req.path,status:String(res.statusCode)})); next(); });
function adminOnly(req,res,next){ if(req.header("x-user-role")!=="admin") return res.status(403).json({error:"forbidden"}); next(); }
app.get("/health",(_q,r)=>r.json({status:"ok",service:"catalog-api",db:"postgres"}));
app.get("/ready",async(_q,r)=>{ try{ await pool.query("SELECT 1"); r.json({status:"ready"}); }catch(e){ r.status(503).json({status:"not-ready",error:e.message}); } });
app.get("/metrics",async(_q,r)=>{ r.set("Content-Type",register.contentType); r.end(await register.metrics()); });
app.get("/api/cars", async(_q,r)=>{ try{ const {rows}=await pool.query("SELECT * FROM cars ORDER BY price DESC"); r.json(rows); }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); } });
app.get("/api/cars/:slug", async(q,r)=>{ try{ const {rows}=await pool.query("SELECT * FROM cars WHERE slug=$1",[q.params.slug]); if(!rows[0]) return r.status(404).json({error:"not_found"}); r.json(rows[0]); }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); } });
app.post("/api/admin/cars", adminOnly, async(q,r)=>{
  const b=q.body||{};
  if(!b.slug||!b.brand||!b.model) return r.status(400).json({error:"missing_fields"});
  try {
    const {rows}=await pool.query(
      `INSERT INTO cars (slug, brand, model, year, price, msrp, fuel, color, status, badge, zero_to_sixty, rpm, hp, image_url, model_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING *`,
      [b.slug,b.brand,b.model,b.year||null,b.price||null,b.msrp||b.price||null,b.fuel||null,b.color||null,b.status||"available",b.badge||null,b.zeroToSixty||null,b.rpm||null,b.hp||null,b.image_url||null,b.model_url||null]
    );
    r.status(201).json(rows[0]);
  } catch(e){ if(e.code==="23505") return r.status(409).json({error:"slug_exists"}); console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.put("/api/admin/cars/:slug", adminOnly, async(q,r)=>{
  const map={brand:"brand",model:"model",year:"year",price:"price",msrp:"msrp",fuel:"fuel",color:"color",status:"status",badge:"badge",zeroToSixty:"zero_to_sixty",rpm:"rpm",hp:"hp",image_url:"image_url",model_url:"model_url"};
  const up=[], val=[]; let i=1;
  for(const [k,col] of Object.entries(map)) if(q.body[k]!==undefined){ up.push(`${col} = $${i++}`); val.push(q.body[k]); }
  if(!up.length) return r.status(400).json({error:"no_fields"});
  val.push(q.params.slug);
  try{
    const {rows}=await pool.query(`UPDATE cars SET ${up.join(", ")} WHERE slug = $${i} RETURNING *`, val);
    if(!rows[0]) return r.status(404).json({error:"not_found"});
    r.json(rows[0]);
  }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
app.delete("/api/admin/cars/:slug", adminOnly, async(q,r)=>{
  try{ const {rowCount}=await pool.query("DELETE FROM cars WHERE slug=$1",[q.params.slug]); if(!rowCount) return r.status(404).json({error:"not_found"}); r.json({deleted:q.params.slug}); }catch(e){ console.error(e); r.status(500).json({error:"internal_error"}); }
});
async function runMigrations(){
  const dir = path.join(__dirname,"migrations");
  if(!fs.existsSync(dir)) return;
  for(const f of fs.readdirSync(dir).filter(x=>x.endsWith(".sql")).sort()){
    try{ await pool.query(fs.readFileSync(path.join(dir,f),"utf8")); console.log("[migrate] applied:", f); }
    catch(e){ if(!/already exists/i.test(e.message)) console.error("[migrate] failed:", f, e.message); }
  }
}
async function seedCars(){
  const count = await pool.query("SELECT count(*)::int AS c FROM cars");
  if(count.rows[0].c > 0){ console.log("[seed] cars already present:", count.rows[0].c); return; }
  const seed = require("./seed");
  let inserted=0;
  for(const c of seed){
    try{ const r = await pool.query(
      `INSERT INTO cars (slug, brand, model, year, price, msrp, fuel, color, status, badge, zero_to_sixty, rpm, hp, image_url, model_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) ON CONFLICT (slug) DO NOTHING`,
      [c.slug,c.brand,c.model,c.year,c.price,c.msrp,c.fuel,c.color,c.status,c.badge,c.zeroToSixty,c.rpm,c.hp,c.image_url,c.model_url]
    ); if(r.rowCount) inserted++; }
    catch(e){ console.error("seed fail:", c.slug, e.message); }
  }
  console.log(`[seed] ${inserted} cars inserted`);
}
(async()=>{ await runMigrations(); await seedCars(); app.listen(PORT, ()=>console.log(`catalog-api (postgres) on ${PORT}`)); })();
