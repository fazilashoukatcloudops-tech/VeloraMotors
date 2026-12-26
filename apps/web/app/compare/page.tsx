"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchCar } from "@/lib/catalogClient";
import type { Car } from "@/lib/demoCars";

export default function ComparePage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const slugs: string[] = JSON.parse(localStorage.getItem("velora_compare") || "[]");
      if (!slugs.length) { setLoaded(true); return; }
      const list = (await Promise.all(slugs.slice(0, 3).map((s) => fetchCar(s)))).filter(Boolean) as Car[];
      setCars(list);
      setLoaded(true);
    })();
  }, []);

  function remove(slug: string) {
    const slugs: string[] = JSON.parse(localStorage.getItem("velora_compare") || "[]");
    localStorage.setItem("velora_compare", JSON.stringify(slugs.filter((s) => s !== slug)));
    setCars((prev) => prev.filter((c) => c.slug !== slug));
  }

  if (!loaded) return <section className="max-w-7xl mx-auto px-6 py-12"><p className="text-muted">Loading...</p></section>;

  if (!cars.length) return (
    <section className="max-w-7xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Compare</h1>
      <p className="text-muted mt-3">No cars selected yet.</p>
      <Link href="/inventory" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Browse models</Link>
    </section>
  );

  const rows: Array<[string, (c: Car) => string]> = [
    ["Year", (c) => String(c.year)],
    ["Price", (c) => `$${c.price.toLocaleString()}`],
    ["Fuel", (c) => c.fuel],
    ["0-60", (c) => c.zeroToSixty],
    ["HP", (c) => c.hp],
    ["RPM", (c) => c.rpm],
    ["Color", (c) => c.color],
    ["Status", (c) => c.status],
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-8">
        Compare <span className="text-ink/40 text-2xl">({cars.length}/3)</span>
      </h1>
      <div className="overflow-x-auto bg-surface rounded-3xl border border-line/70">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-line">
              <th className="p-5 text-left text-muted font-normal">Spec</th>
              {cars.map((c) => (
                <th key={c.slug} className="p-5 text-left align-top">
                  <div className="relative h-20 w-32 rounded-xl overflow-hidden mb-3 bg-bg">
                    <Image src={c.image_url} alt={c.model} fill sizes="128px" className="object-cover" />
                  </div>
                  <p className="font-heading text-lg font-semibold">{c.model}</p>
                  <p className="text-xs text-muted font-normal">{c.year}</p>
                  <button onClick={() => remove(c.slug)} className="text-xs text-muted underline underline-offset-4 mt-2">Remove</button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(([label, fn]) => (
              <tr key={label} className="border-b border-line last:border-0">
                <td className="p-5 text-muted">{label}</td>
                {cars.map((c) => (<td key={c.slug} className="p-5 capitalize">{fn(c)}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
