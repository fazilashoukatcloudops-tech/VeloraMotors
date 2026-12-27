"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useSession } from "@/lib/auth";
import { loadCars, postTestDrive } from "@/lib/api";
import type { Car } from "@/lib/data";
const SHOWROOMS = ["Lahore","Karachi","Islamabad"];
export default function TestDrivePage(){
  const { user, ready } = useSession();
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState({ car_slug:"", showroom:"Lahore", slot:"" });
  const [status, setStatus] = useState<"idle"|"loading"|"ok"|"error">("idle");
  const [msg, setMsg] = useState("");
  useEffect(()=>{
    const pre = new URLSearchParams(window.location.search).get("car");
    loadCars().then(l => { setCars(l); if(pre && l.some(c=>c.slug===pre)) setForm(f=>({...f, car_slug:pre})); });
  }, []);
  if(!ready) return <section className="max-w-2xl mx-auto px-5 py-16"><p className="text-muted">Loading...</p></section>;
  if(!user) return (
    <section className="max-w-2xl mx-auto px-5 py-20 text-center">
      <nav className="flex items-center justify-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Test drive</span>
      </nav>
      <p className="eyebrow">Private viewing</p>
      <h1 className="text-4xl font-bold tracking-[-0.03em] mt-2">Book a test drive</h1>
      <p className="text-muted mt-3">Sign in to schedule your private viewing.</p>
      <div className="mt-6 flex gap-3 justify-center">
        <Link href="/login" className="btn btn-primary">Sign in</Link>
        <Link href="/signup" className="btn btn-ghost">Create account</Link>
      </div>
    </section>
  );
  async function submit(e: React.FormEvent){
    e.preventDefault();
    if(!form.car_slug || !form.slot){ setStatus("error"); setMsg("Choose a car and a time slot."); return; }
    setStatus("loading"); setMsg("");
    try {
      const item = await postTestDrive(user.email, { car_slug: form.car_slug, showroom: form.showroom, slot: new Date(form.slot).toISOString() });
      setStatus("ok"); setMsg(`Booking #${item.id} confirmed. Our team will contact you shortly.`);
      setForm({ car_slug:"", showroom:"Lahore", slot:"" });
    } catch(e:any){ setStatus("error"); setMsg(e.message || "Failed"); }
  }
  return (
    <section className="max-w-2xl mx-auto px-5 py-14">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Test drive</span>
      </nav>
      <p className="eyebrow">Private viewing</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Book a test drive</h1>
      <p className="text-sm text-muted mt-2 mb-8">Signed in as <span className="text-ink font-medium">{user.name}</span></p>
      <form onSubmit={submit} className="card p-8 space-y-5">
        <div>
          <label className="block text-xs text-muted uppercase tracking-wider mb-2">Car</label>
          <select value={form.car_slug} onChange={e=>setForm({...form, car_slug:e.target.value})} className="input">
            <option value="">Select model</option>
            {cars.map(c=> <option key={c.slug} value={c.slug}>{c.brand} {c.model} &middot; {c.year}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-muted uppercase tracking-wider mb-2">Showroom</label>
          <select value={form.showroom} onChange={e=>setForm({...form, showroom:e.target.value})} className="input">
            {SHOWROOMS.map(s=> <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs text-muted uppercase tracking-wider mb-2">Date &amp; time</label>
          <input type="datetime-local" value={form.slot} onChange={e=>setForm({...form, slot:e.target.value})} className="input" />
        </div>
        <button disabled={status==="loading"} className="btn btn-primary w-full disabled:opacity-50">{status==="loading" ? "Submitting..." : "Book test drive"}</button>
        {msg && <p className={status==="error" ? "text-red-600 text-sm" : "text-green-700 text-sm"}>{msg}</p>}
      </form>
      {status==="ok" && <Link href="/account" className="inline-block mt-5 text-sm underline underline-offset-4">View my bookings &rarr;</Link>}
    </section>
  );
}
