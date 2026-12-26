"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { fetchCar } from "@/lib/catalogClient";
import type { Car } from "@/lib/demoCars";

export default function WishlistPage() {
  const [cars, setCars] = useState<Car[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    (async () => {
      const slugs: string[] = JSON.parse(localStorage.getItem("velora_wishlist") || "[]");
      const list = (await Promise.all(slugs.map((s) => fetchCar(s)))).filter(Boolean) as Car[];
      setCars(list);
      setLoaded(true);
    })();
  }, []);

  function remove(slug: string) {
    const slugs: string[] = JSON.parse(localStorage.getItem("velora_wishlist") || "[]");
    localStorage.setItem("velora_wishlist", JSON.stringify(slugs.filter((s) => s !== slug)));
    setCars((prev) => prev.filter((c) => c.slug !== slug));
  }

  if (!loaded) return <section className="max-w-7xl mx-auto px-6 py-12"><p className="text-muted">Loading...</p></section>;

  if (!cars.length) return (
    <section className="max-w-7xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Saved</h1>
      <p className="text-muted mt-3">Nothing saved yet. Tap ?? Save? on any model.</p>
      <Link href="/inventory" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Browse models</Link>
    </section>
  );

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-8">Saved <span className="text-ink/40 text-2xl">({cars.length})</span></h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car) => (
          <div key={car.slug} className="bg-surface rounded-3xl border border-line/70 p-3 shadow-card">
            <Link href={`/cars/${car.slug}`} className="block relative aspect-[16/10] rounded-2xl overflow-hidden bg-bg">
              <Image src={car.image_url} alt={`${car.brand} ${car.model}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover" />
            </Link>
            <div className="p-4 pb-3">
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-heading text-xl font-semibold">{car.model}</p>
                  <p className="text-sm text-muted">{car.year} ? {car.fuel}</p>
                </div>
                <p className="font-heading text-lg font-semibold">${car.price.toLocaleString()}</p>
              </div>
              <button onClick={() => remove(car.slug)} className="mt-3 text-sm text-red-600 underline underline-offset-4">Remove</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
