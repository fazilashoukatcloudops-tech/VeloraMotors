"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { loadCar } from "@/lib/api";
import { getStore, setStore, K } from "@/lib/store";
import type { Car } from "@/lib/data";
export default function ComparePage(){
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(()=>{ (async ()=>{
    const slugs:string[] = getStore(K.cmp, []);
    const list = (await Promise.all(slugs.slice(0,3).map(s=>loadCar(s)))).filter(Boolean) as Car[];
    setCars(list); setLoaded(true);
  })(); }, []);
  function remove(slug:string){
    const cur:string[] = getStore(K.cmp, []);
    setStore(K.cmp, cur.filter(s => s !== slug));
    setCars(p => p.filter(c => c.slug !== slug));
  }
  function clearAll(){
    if(!confirm("Remove all cars from compare?")) return;
    setStore(K.cmp, []);
    setCars([]);
  }
  if(!loaded) return <section className="max-w-7xl mx-auto px-5 py-10"><p className="text-muted">Loading...</p></section>;
  const rows:[string,(c:Car)=>string][] = [
    ["Year", c=>String(c.year)],["Price", c=>`$${c.price.toLocaleString()}`],["Fuel", c=>c.fuel],
    ["0-60", c=>c.zeroToSixty],["HP", c=>c.hp],["RPM", c=>c.rpm],["Color", c=>c.color],
  ];
  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Compare</span>
      </nav>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <p className="eyebrow">Side by side</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Compare</h1>
          <p className="text-muted mt-1">{cars.length} of 3 selected</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          {cars.length > 0 && <button onClick={clearAll} className="btn btn-ghost btn-sm">Clear all</button>}
          <Link href="/" className="btn btn-ghost btn-sm">&larr; Home</Link>
          <Link href="/inventory" className="btn btn-ghost btn-sm">Browse models</Link>
        </div>
      </div>
      {!cars.length ? (
        <div className="card p-12 text-center">
          <p className="text-muted">No cars selected for comparison yet.</p>
          <div className="mt-6 flex gap-3 justify-center flex-wrap">
            <Link href="/inventory" className="btn btn-primary">Browse models</Link>
            <Link href="/" className="btn btn-ghost">Back to home</Link>
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto card">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-line">
                <th className="p-5 text-left text-muted font-normal text-xs uppercase tracking-wider">Spec</th>
                {cars.map(c => (
                  <th key={c.slug} className="p-5 text-left align-top">
                    <div className="relative inline-block">
                      <button
                        onClick={() => remove(c.slug)}
                        className="absolute -top-2 -right-2 z-10 w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center hover:border-ink hover:bg-ink hover:text-white transition text-base leading-none shadow-sm"
                        aria-label={`Remove ${c.model}`}
                        title="Remove from compare"
                      >
                        &times;
                      </button>
                      <div className="relative h-20 w-32 rounded-xl overflow-hidden bg-black">
                        <img src={c.image_url} alt={c.model} className="absolute inset-0 w-full h-full object-cover mono" />
                      </div>
                    </div>
                    <p className="text-lg font-semibold tracking-tight mt-3">{c.model}</p>
                    <p className="text-xs text-muted font-normal">{c.brand} &middot; {c.year}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([l, fn]) => (
                <tr key={l} className="border-b border-line last:border-0">
                  <td className="p-5 text-muted text-xs uppercase tracking-wider">{l}</td>
                  {cars.map(c => <td key={c.slug} className="p-5 capitalize">{fn(c)}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
