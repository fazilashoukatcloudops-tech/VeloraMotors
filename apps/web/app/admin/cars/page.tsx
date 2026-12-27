"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { loadCars, saveCar, deleteCarApi } from "@/lib/api";
import type { Car } from "@/lib/data";
const EMPTY = { slug:"", brand:"Velora", model:"", year:"2025", price:"", msrp:"", fuel:"Petrol", color:"Obsidian Black", badge:"Hypercar", zeroToSixty:"3.0", rpm:"8000", hp:"700", image_url:"", status:"available" };
export default function AdminCarsPage(){
  const router = useRouter();
  const { user, ready } = useSession();
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState<any>(EMPTY);
  const [editing, setEditing] = useState<string|null>(null);
  const [err, setErr] = useState<string|null>(null);
  const [busy, setBusy] = useState(false);
  useEffect(()=>{
    if(!ready) return;
    if(!user || user.role !== "admin"){ router.replace("/login"); return; }
    refresh();
  }, [ready, user, router]);
  async function refresh(){ setCars(await loadCars()); }
  function reset(){ setForm(EMPTY); setEditing(null); setErr(null); }
  function edit(c:Car){ setEditing(c.slug); setForm({ ...c }); }
  async function save(e: React.FormEvent){
    e.preventDefault(); setErr(null);
    const slug = editing || (form.slug||"").trim().toLowerCase().replace(/\s+/g,"-");
    if(!slug){ setErr("Slug is required"); return; }
    if(!form.model?.trim()){ setErr("Model name is required"); return; }
    setBusy(true);
    try {
      const payload = { ...form, slug, year:Number(form.year)||2025, price:Number(form.price)||0, msrp:Number(form.msrp||form.price)||0 };
      await saveCar(payload, !!editing, "admin");
      reset(); await refresh();
    } catch(e:any){ setErr(e.message || "Failed"); }
    finally { setBusy(false); }
  }
  async function rem(slug:string){
    if(!confirm(`Delete ${slug}?`)) return;
    try { await deleteCarApi(slug, "admin"); await refresh(); }
    catch(e:any){ setErr(e.message || "Failed"); }
  }
  if(!ready || !user || user.role !== "admin") return <section className="max-w-7xl mx-auto px-5 py-10"><p className="text-muted">Checking access...</p></section>;
  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span>
        <Link href="/admin" className="hover:text-ink transition">Admin</Link><span>/</span>
        <span className="text-ink">Cars</span>
      </nav>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Manage cars</h1>
        </div>
        <Link href="/admin" className="btn btn-ghost btn-sm">Back to dashboard</Link>
      </div>
      {err && <p className="mb-4 text-sm text-red-600">{err}</p>}
      <form onSubmit={save} className="card p-6 mb-10 grid gap-3 md:grid-cols-3">
        <input className="input" placeholder="slug" value={form.slug} onChange={e=>setForm({...form, slug:e.target.value})} disabled={!!editing} />
        <input className="input" placeholder="model" value={form.model||""} onChange={e=>setForm({...form, model:e.target.value})} />
        <input className="input" placeholder="brand" value={form.brand||""} onChange={e=>setForm({...form, brand:e.target.value})} />
        <input className="input" placeholder="year" value={form.year||""} onChange={e=>setForm({...form, year:e.target.value})} />
        <input className="input" placeholder="price USD" value={form.price||""} onChange={e=>setForm({...form, price:e.target.value})} />
        <input className="input" placeholder="badge" value={form.badge||""} onChange={e=>setForm({...form, badge:e.target.value})} />
        <input className="input md:col-span-3" placeholder="image URL" value={form.image_url||""} onChange={e=>setForm({...form, image_url:e.target.value})} />
        <div className="md:col-span-3 flex gap-3">
          <button disabled={busy} className="btn btn-primary">{busy ? "Saving..." : editing ? "Update" : "Add car"}</button>
          {editing && <button type="button" onClick={reset} className="btn btn-ghost">Cancel</button>}
        </div>
      </form>
      <div className="overflow-x-auto card">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="p-4 font-normal text-xs uppercase tracking-wider">Slug</th>
              <th className="p-4 font-normal text-xs uppercase tracking-wider">Model</th>
              <th className="p-4 font-normal text-xs uppercase tracking-wider">Year</th>
              <th className="p-4 font-normal text-xs uppercase tracking-wider">Price</th>
              <th className="p-4 font-normal text-xs uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map(c=> (
              <tr key={c.slug} className="border-b border-line last:border-0">
                <td className="p-4 font-mono text-xs">{c.slug}</td>
                <td className="p-4">{c.brand} {c.model}</td>
                <td className="p-4">{c.year}</td>
                <td className="p-4">${c.price.toLocaleString()}</td>
                <td className="p-4 space-x-3">
                  <button onClick={()=>edit(c)} className="underline underline-offset-4">Edit</button>
                  <button onClick={()=>rem(c.slug)} className="text-red-600 underline underline-offset-4">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
