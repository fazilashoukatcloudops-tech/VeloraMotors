"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { Car } from "@/lib/demoCars";

export default function HeroShowcase({ cars }: { cars: Car[] }) {
  const [idx, setIdx] = useState(0);
  const car = cars[idx] || cars[0];
  if (!car) return null;
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-stretch pt-10 pb-16">
      <div className="lg:col-span-3 flex flex-col justify-between order-2 lg:order-1">
        <div>
          <span className="inline-flex items-center gap-2 border border-line bg-surface rounded-full px-4 py-1.5 text-xs text-ink/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {car.badge}
          </span>
          <h1 className="font-heading text-5xl xl:text-6xl font-semibold tracking-tight mt-5 leading-[1.02]">{car.model}</h1>
          <p className="font-heading text-3xl text-ink/50 mt-1">{car.year}</p>
        </div>
        <div className="mt-10 lg:mt-0">
          <p className="font-heading text-4xl font-semibold">${car.price.toLocaleString()}</p>
          <p className="text-sm text-muted mt-1">Starting MSRP ${car.msrp.toLocaleString()}</p>
          <Link href={`/cars/${car.slug}`} className="mt-6 inline-flex items-center gap-3 bg-ink text-white pl-6 pr-2 py-2 rounded-full font-medium hover:bg-ink/85 transition">
            Explore More
            <span className="h-9 w-9 rounded-full bg-white/15 grid place-items-center">?</span>
          </Link>
        </div>
      </div>

      <div className="lg:col-span-6 order-1 lg:order-2">
        <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-surface border border-line/60 shadow-soft">
          <Image src={car.image_url} alt={`${car.brand} ${car.model}`} fill priority sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="flex items-center justify-center mt-4">
          <span className="inline-flex items-center gap-3 border border-line bg-surface rounded-full px-5 py-2 text-sm text-ink/70 shadow-card">
            <span>?</span> 360? <span>?</span>
          </span>
        </div>
        <div className="flex items-center justify-center gap-3 mt-5">
          {cars.map((c, i) => (
            <button key={c.slug} onClick={() => setIdx(i)} className={`relative h-16 w-24 rounded-xl overflow-hidden border transition ${i === idx ? "border-ink shadow-card" : "border-line opacity-70 hover:opacity-100"}`}>
              <Image src={c.image_url} alt={c.model} fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      </div>

      <div className="lg:col-span-3 flex flex-col justify-center order-3">
        <div className="space-y-5 max-w-xs ml-auto w-full">
          <Spec label="Seconds (0-60)" value={car.zeroToSixty} />
          <Spec label="RPM" value={car.rpm} />
          <Spec label="HP" value={car.hp} />
        </div>
      </div>
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between border-b border-line pb-4">
      <span className="font-heading text-2xl font-semibold">{value}</span>
      <span className="text-sm text-muted">{label}</span>
    </div>
  );
}
