"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { loadCar } from "@/lib/api";
import CarCard from "@/components/CarCard";
import { getStore, setStore, K } from "@/lib/store";
import type { Car } from "@/lib/data";
export default function WishlistPage(){
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);
  useEffect(()=>{ (async ()=>{
    const slugs:string[] = getStore(K.wish, []);
    const list = (await Promise.all(slugs.map(s=>loadCar(s)))).filter(Boolean) as Car[];
    setCars(list); setLoaded(true);
  })(); }, []);
  function remove(slug:string){
    const cur:string[] = getStore(K.wish, []);
    setStore(K.wish, cur.filter(s => s !== slug));
    setCars(p => p.filter(c => c.slug !== slug));
  }
  function clearAll(){
    if(!confirm("Remove all saved cars?")) return;
    setStore(K.wish, []);
    setCars([]);
  }
  if(!loaded) return <section className="max-w-7xl mx-auto px-5 py-10"><p className="text-muted">Loading...</p></section>;
  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Saved</span>
      </nav>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <p className="eyebrow">Saved cars</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Saved <span className="text-muted/40 text-2xl">({cars.length})</span></h1>
        </div>
        <div className="flex gap-2 flex-wrap">
          {cars.length > 0 && <button onClick={clearAll} className="btn btn-ghost btn-sm">Clear all</button>}
          <Link href="/" className="btn btn-ghost btn-sm">&larr; Home</Link>
          <Link href="/inventory" className="btn btn-ghost btn-sm">Browse models</Link>
        </div>
      </div>
      {!cars.length ? (
        <div className="card p-12 text-center">
          <p className="text-muted">Nothing saved yet. Tap Save on any model.</p>
          <div className="mt-6 flex gap-3 justify-center flex-wrap">
            <Link href="/inventory" className="btn btn-primary">Browse models</Link>
            <Link href="/" className="btn btn-ghost">Back to home</Link>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map(c => <CarCard key={c.slug} car={c} onRemove={() => remove(c.slug)} />)}
        </div>
      )}
    </section>
  );
}
