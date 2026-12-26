"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchCars } from "@/lib/catalogClient";
import type { Car } from "@/lib/demoCars";

const FUELS = ["All", "Electric", "Hybrid", "Petrol"];

export default function InventoryPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [fuel, setFuel] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");

  useEffect(() => {
    fetchCars().then((list) => { setCars(list); setLoaded(true); });
  }, []);

  const filtered = useMemo(() => {
    let list = cars.filter((c) => (fuel === "All" || c.fuel === fuel) && `${c.brand} ${c.model}`.toLowerCase().includes(q.toLowerCase()));
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [cars, fuel, q, sort]);

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Models</h1>
          <p className="text-muted mt-2">{loaded ? `${filtered.length} cars available` : "Loading..."}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search model..." className="bg-surface border border-line rounded-full px-5 py-2.5 text-sm outline-none focus:border-ink/40" />
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="bg-surface border border-line rounded-full px-5 py-2.5 text-sm outline-none">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </div>
      </div>

      <div className="flex gap-2 mb-10 flex-wrap">
        {FUELS.map((f) => (
          <button key={f} onClick={() => setFuel(f)} className={`px-4 py-2 rounded-full text-sm border transition ${fuel === f ? "bg-ink text-white border-ink" : "bg-surface border-line text-ink/70 hover:border-ink/40"}`}>{f}</button>
        ))}
      </div>

      {!loaded && <p className="text-muted">Loading models...</p>}
      {loaded && filtered.length === 0 && (
        <div className="bg-surface border border-line rounded-3xl p-10 text-center">
          <p className="text-muted">No cars match your filters.</p>
          <button onClick={() => { setFuel("All"); setQ(""); }} className="mt-4 text-sm underline underline-offset-4">Reset filters</button>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((car) => (
          <Link key={car.slug} href={`/cars/${car.slug}`} className="group bg-surface rounded-3xl border border-line/70 p-3 shadow-card hover:shadow-soft transition">
            <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-bg">
              <Image src={car.image_url} alt={`${car.brand} ${car.model}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover group-hover:scale-[1.03] transition duration-500" />
              <span className="absolute top-3 left-3 bg-surface/90 backdrop-blur text-xs px-3 py-1 rounded-full border border-line">{car.badge}</span>
              {car.status !== "available" && (
                <span className="absolute top-3 right-3 bg-ink text-white text-xs px-3 py-1 rounded-full capitalize">{car.status}</span>
              )}
            </div>
            <div className="p-4 pb-3 flex items-end justify-between">
              <div>
                <p className="font-heading text-xl font-semibold">{car.model}</p>
                <p className="text-sm text-muted">{car.year} ? {car.fuel}</p>
              </div>
              <p className="font-heading text-lg font-semibold">${car.price.toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
