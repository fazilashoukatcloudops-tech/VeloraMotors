"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";
import { fetchCars, saveCar, deleteCar } from "@/lib/catalogClient";
import type { Car } from "@/lib/demoCars";

const EMPTY = { slug: "", brand: "Velora", model: "", year: "2025", price: "", fuel: "Electric", color: "", status: "available", badge: "Electric", image_url: "", model_url: "" };

export default function AdminCarsPage() {
  const { ready, isAdmin } = useAdmin();
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState<any>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [mocked, setMocked] = useState(false);
  const [busy, setBusy] = useState(false);

  async function load() { setCars(await fetchCars()); }
  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  function reset() { setForm(EMPTY); setEditing(null); setError(null); }
  function edit(c: Car) {
    setEditing(c.slug);
    setForm({
      slug: c.slug, brand: c.brand, model: c.model, year: String(c.year), price: String(c.price),
      fuel: c.fuel, color: c.color, status: c.status, badge: c.badge,
      image_url: c.image_url, model_url: c.model_url || "",
    });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const slug = (editing || form.slug).trim().toLowerCase().replace(/\s+/g, "-");
    if (!slug) { setError("Slug is required."); return; }
    if (!form.model.trim()) { setError("Model name is required."); return; }
    setBusy(true);
    try {
      const existing = cars.find((c) => c.slug === slug);
      const payload: Car = {
        id: existing?.id ?? Date.now(),
        slug,
        brand: form.brand.trim() || "Velora",
        model: form.model.trim(),
        year: Number(form.year) || 2025,
        price: Number(form.price) || 0,
        fuel: form.fuel.trim() || "Electric",
        color: form.color.trim() || "?",
        status: form.status || "available",
        image_url: form.image_url.trim() || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80",
        model_url: form.model_url.trim() || null,
        zeroToSixty: existing?.zeroToSixty || "?",
        rpm: existing?.rpm || "?",
        hp: existing?.hp || "?",
        msrp: Number(form.price) || 0,
        badge: form.badge.trim() || "Electric",
        created_at: existing?.created_at || new Date().toISOString(),
      };
      const res = await saveCar(payload, !!editing || !!existing);
      setMocked(res.mocked);
      reset();
      await load();
    } catch (e: any) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function remove(slug: string) {
    if (!confirm(`Delete ${slug}?`)) return;
    const res = await deleteCar(slug);
    setMocked(res.mocked);
    await load();
  }

  if (!ready) return <section className="max-w-7xl mx-auto px-6 py-12"><p className="text-muted">Checking access...</p></section>;
  if (!isAdmin) return null;

  const input = "bg-bg border border-line rounded-xl px-4 py-2.5 text-sm outline-none focus:border-ink/40";

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Manage cars</h1>
        <Link href="/admin" className="text-sm text-muted hover:text-ink">? Dashboard</Link>
      </div>
      {mocked && <p className="mb-4 text-sm bg-surface border border-line rounded-2xl px-4 py-3 text-muted">API is offline ? changes are saved locally for this browser.</p>}
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}

      <form onSubmit={save} className="grid gap-3 md:grid-cols-3 bg-surface border border-line/70 rounded-3xl p-6 mb-10 shadow-card">
        <input className={input} placeholder="slug (e.g. aurora-s1)" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} disabled={!!editing} />
        <input className={input} placeholder="model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} />
        <input className={input} placeholder="brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
        <input className={input} placeholder="year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} />
        <input className={input} placeholder="price (USD)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
        <input className={input} placeholder="fuel" value={form.fuel} onChange={(e) => setForm({ ...form, fuel: e.target.value })} />
        <input className={input} placeholder="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
        <input className={input} placeholder="badge (e.g. Electric)" value={form.badge} onChange={(e) => setForm({ ...form, badge: e.target.value })} />
        <select className={input} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
          <option value="available">available</option>
          <option value="reserved">reserved</option>
          <option value="sold">sold</option>
        </select>
        <input className={input + " md:col-span-2"} placeholder="image URL (https://...)" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} />
        <input className={input} placeholder="3D model URL (.glb, optional)" value={form.model_url} onChange={(e) => setForm({ ...form, model_url: e.target.value })} />
        <div className="md:col-span-3 flex gap-3">
          <button disabled={busy} className="bg-ink text-white px-6 py-2.5 rounded-full text-sm font-medium disabled:opacity-50">{busy ? "Saving..." : editing ? "Update car" : "Add car"}</button>
          {editing && <button type="button" onClick={reset} className="border border-line px-5 py-2.5 rounded-full text-sm">Cancel</button>}
        </div>
      </form>

      <div className="overflow-x-auto bg-surface border border-line/70 rounded-3xl">
        <table className="w-full text-sm min-w-[720px]">
          <thead>
            <tr className="border-b border-line text-left text-muted">
              <th className="p-4 font-normal">Slug</th>
              <th className="p-4 font-normal">Model</th>
              <th className="p-4 font-normal">Year</th>
              <th className="p-4 font-normal">Price</th>
              <th className="p-4 font-normal">Status</th>
              <th className="p-4 font-normal">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((c) => (
              <tr key={c.slug} className="border-b border-line last:border-0">
                <td className="p-4 font-mono text-xs">{c.slug}</td>
                <td className="p-4">{c.brand} {c.model}</td>
                <td className="p-4">{c.year}</td>
                <td className="p-4">${c.price.toLocaleString()}</td>
                <td className="p-4 capitalize">{c.status}</td>
                <td className="p-4 space-x-3">
                  <button onClick={() => edit(c)} className="underline underline-offset-4">Edit</button>
                  <button onClick={() => remove(c.slug)} className="text-red-600 underline underline-offset-4">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
