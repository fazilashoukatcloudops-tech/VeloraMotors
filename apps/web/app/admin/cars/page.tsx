"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";

const EMPTY = { slug: "", brand: "", model: "", year: "", price: "", fuel: "", color: "", status: "available", image_url: "", model_url: "" };

export default function AdminCarsPage() {
  const { ready, isAdmin } = useAdmin();
  const [cars, setCars] = useState<any[]>([]);
  const [form, setForm] = useState<any>(EMPTY);
  const [editing, setEditing] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function load() {
    try {
      const r = await fetch("/api/cars");
      if (!r.ok) throw new Error(`API ${r.status}`);
      setCars(await r.json());
    } catch (e: any) { setError(e.message); }
  }

  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  function reset() { setForm(EMPTY); setEditing(null); setError(null); }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true); setError(null);
    try {
      const payload = { ...form, year: form.year ? Number(form.year) : null, price: form.price ? Number(form.price) : null };
      const url = editing ? `/api/admin/cars/${editing}` : "/api/admin/cars";
      const method = editing ? "PUT" : "POST";
      const r = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", "x-user-role": "admin" },
        body: JSON.stringify(payload),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.error || `API ${r.status}`);
      reset();
      await load();
    } catch (e: any) { setError(e.message); }
    finally { setBusy(false); }
  }

  async function remove(slug: string) {
    if (!confirm(`Delete ${slug}?`)) return;
    try {
      const r = await fetch(`/api/admin/cars/${slug}`, { method: "DELETE", headers: { "x-user-role": "admin" } });
      if (!r.ok) throw new Error(`API ${r.status}`);
      await load();
    } catch (e: any) { setError(e.message); }
  }

  function edit(car: any) {
    setEditing(car.slug);
    setForm({ ...EMPTY, ...car, year: car.year ?? "", price: car.price ?? "" });
  }

  if (!ready) return <section className="max-w-6xl mx-auto px-6 py-16"><p className="text-neutral-400">Checking access...</p></section>;
  if (!isAdmin) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-4xl font-semibold">Manage Cars</h1>
        <Link href="/admin" className="text-sm text-neutral-400 hover:text-gold">? Dashboard</Link>
      </div>
      {error && <div className="text-red-400 mb-4 text-sm">{error}</div>}
      <form onSubmit={save} className="grid gap-3 md:grid-cols-3 mb-10 p-5 bg-card border border-neutral-800 rounded-lg">
        <input placeholder="slug" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} disabled={!!editing} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm disabled:opacity-50" />
        <input placeholder="brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="model" value={form.model} onChange={(e) => setForm({ ...form, model: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="year" value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="fuel" value={form.fuel} onChange={(e) => setForm({ ...form, fuel: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm">
          <option value="available">available</option>
          <option value="reserved">reserved</option>
          <option value="sold">sold</option>
        </select>
        <input placeholder="image_url" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm" />
        <input placeholder="model_url (.glb)" value={form.model_url} onChange={(e) => setForm({ ...form, model_url: e.target.value })} className="bg-neutral-900 border border-neutral-800 rounded px-3 py-2 text-sm md:col-span-2" />
        <div className="flex gap-2 md:col-span-3">
          <button disabled={busy} className="bg-gold text-black font-medium px-6 py-2 rounded text-sm disabled:opacity-50">{busy ? "Saving..." : editing ? "Update car" : "Add car"}</button>
          {editing && <button type="button" onClick={reset} className="border border-neutral-700 px-4 py-2 rounded text-sm">Cancel</button>}
        </div>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-neutral-800">
          <thead>
            <tr className="bg-card">
              <th className="p-3 text-left">Slug</th>
              <th className="p-3 text-left">Car</th>
              <th className="p-3 text-left">Year</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((c) => (
              <tr key={c.slug} className="border-t border-neutral-800">
                <td className="p-3 font-mono text-xs">{c.slug}</td>
                <td className="p-3">{c.brand} {c.model}</td>
                <td className="p-3">{c.year || "?"}</td>
                <td className="p-3">${c.price ? Number(c.price).toLocaleString() : "?"}</td>
                <td className="p-3 capitalize">{c.status}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => edit(c)} className="text-gold hover:underline">Edit</button>
                  <button onClick={() => remove(c.slug)} className="text-red-400 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
