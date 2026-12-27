"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { loadCars } from "@/lib/api";
import CarCard from "@/components/CarCard";
import { SearchIcon, ChevronDown, CloseIcon, BoltIcon, DropIcon, SparkIcon } from "@/components/Icons";
import type { Car } from "@/lib/data";

const FUELS: { key: string; label: string; icon?: any }[] = [
  { key: "All", label: "All cars" },
  { key: "Petrol", label: "Petrol", icon: SparkIcon },
  { key: "Electric", label: "Electric", icon: BoltIcon },
  { key: "Hybrid", label: "Hybrid", icon: DropIcon },
];

export default function InventoryPage(){
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [fuel, setFuel] = useState("All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(()=>{ loadCars().then(l => { setCars(l); setLoaded(true); }); }, []);

  // Keyboard shortcut: "/" focuses search
  useEffect(()=>{
    function onKey(e: KeyboardEvent){
      if(e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA"){
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  }, []);

  const list = useMemo(()=>{
    let x = cars.filter(c =>
      (fuel === "All" || c.fuel === fuel) &&
      `${c.brand} ${c.model} ${c.color} ${c.badge}`.toLowerCase().includes(q.trim().toLowerCase())
    );
    if(sort === "low") x = [...x].sort((a,b)=> a.price - b.price);
    if(sort === "high") x = [...x].sort((a,b)=> b.price - a.price);
    return x;
  }, [cars, fuel, q, sort]);

  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Models</span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <p className="eyebrow">The collection</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Models</h1>
          <p className="text-muted mt-2">
            {loaded ? (<><span className="text-ink font-medium">{list.length}</span> of {cars.length} cars</>) : "Loading..."}
          </p>
        </div>

        {/* Search + sort */}
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 sm:w-[340px]">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <SearchIcon className="w-[18px] h-[18px]" />
            </span>
            <input
              ref={searchRef}
              value={q}
              onChange={e=>setQ(e.target.value)}
              placeholder="Search models, brands, colors?"
              className="input !pl-12 !pr-20 !py-3 !rounded-full !shadow-sm"
              aria-label="Search cars"
            />
            {q ? (
              <button
                onClick={()=>{ setQ(""); searchRef.current?.focus(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-muted hover:text-ink hover:bg-line transition"
                aria-label="Clear search"
                title="Clear"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            ) : (
              <kbd className="absolute right-4 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center justify-center text-[10px] text-muted/70 border border-line rounded-md px-1.5 py-0.5 font-mono bg-bg pointer-events-none">
                /
              </kbd>
            )}
          </div>

          <div className="relative sm:w-[190px]">
            <select
              value={sort}
              onChange={e=>setSort(e.target.value)}
              className="input !py-3 !rounded-full !pr-10 appearance-none !shadow-sm cursor-pointer"
              aria-label="Sort"
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
            </select>
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <ChevronDown className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>

      {/* Fuel filter pills */}
      <div className="flex gap-2 mb-10 flex-wrap">
        {FUELS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={()=>setFuel(key)}
            className={`btn btn-sm inline-flex items-center gap-2 ${fuel===key ? "btn-primary" : "btn-ghost"}`}
          >
            {Icon && <Icon className="w-3.5 h-3.5" />}
            {label}
          </button>
        ))}
      </div>

      {/* Results count pill */}
      {loaded && q.trim() && (
        <div className="mb-6 flex items-center gap-2 text-sm text-muted">
          <span>Results for</span>
          <span className="inline-flex items-center gap-1.5 bg-white border border-line rounded-full px-3 py-1 text-ink">
            <SearchIcon className="w-3 h-3" />
            <span className="font-medium">{q}</span>
            <button onClick={()=>setQ("")} className="hover:text-muted ml-1" aria-label="Clear">
              <CloseIcon className="w-3 h-3" />
            </button>
          </span>
          <span>&middot;</span>
          <span>{list.length} matching</span>
        </div>
      )}

      {!loaded && <p className="text-muted">Loading...</p>}

      {loaded && list.length === 0 && (
        <div className="card p-12 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-bg border border-line mb-4">
            <SearchIcon className="w-6 h-6 text-muted" />
          </div>
          <p className="text-ink font-medium">No cars match &ldquo;{q}&rdquo;</p>
          <p className="text-muted text-sm mt-1">Try a different model, brand, or clear your filters.</p>
          <div className="mt-6 flex gap-3 justify-center flex-wrap">
            <button onClick={()=>{ setQ(""); setFuel("All"); }} className="btn btn-primary">Reset filters</button>
            <Link href="/" className="btn btn-ghost">Back to home</Link>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(c => <CarCard key={c.slug} car={c} />)}
      </div>
    </section>
  );
}
