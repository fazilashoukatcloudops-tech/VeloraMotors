"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Car } from "@/lib/data";
export default function Hero({ cars }: { cars: Car[] }){
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(true);
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const car = cars[i] || cars[0];
  useEffect(()=>{ if(!auto || cars.length<2) return; const t=setInterval(()=>setI(p=>(p+1)%cars.length),6500); return ()=>clearInterval(t); }, [auto, cars.length]);
  if(!car) return null;
  function move(e: React.MouseEvent){
    const w = wrap.current, t = tilt.current; if(!w||!t) return;
    const r = w.getBoundingClientRect();
    const x = (e.clientX-r.left)/r.width-0.5;
    const y = (e.clientY-r.top)/r.height-0.5;
    t.style.transform = `rotateY(${x*18}deg) rotateX(${-y*10}deg) scale(1.03)`;
  }
  function leave(){ if(tilt.current) tilt.current.style.transform=""; }
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-10 lg:py-20">
      <div className="lg:col-span-3 order-2 lg:order-1 flex flex-col justify-between">
        <div className="fade-up">
          <span className="inline-flex items-center gap-2 border border-line rounded-full px-3 py-1.5 text-xs bg-white">
            <span className="w-1.5 h-1.5 rounded-full bg-ink"></span>{car.badge}
          </span>
          <h1 className="text-5xl xl:text-6xl font-bold tracking-[-0.03em] mt-5 leading-[0.98]">{car.model}</h1>
          <p className="text-3xl text-muted/70 mt-2 font-light">{car.year}</p>
        </div>
        <div className="mt-10 lg:mt-0 fade-up-1">
          <p className="text-4xl font-semibold tracking-tight">${car.price.toLocaleString()}</p>
          <p className="text-sm text-muted mt-1.5">Starting MSRP ${car.msrp.toLocaleString()}</p>
          <Link href={`/cars/${car.slug}`} className="btn btn-primary mt-6">Explore More</Link>
        </div>
      </div>
      <div className="lg:col-span-6 order-1 lg:order-2">
        <div ref={wrap} onMouseMove={move} onMouseLeave={leave}
          className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden bg-black border border-line shadow-2xl"
          style={{ perspective: "1200px" }}>
          <div ref={tilt} className="tilt absolute inset-0">
            <img src={car.image_url} alt={car.model} className="absolute inset-0 w-full h-full object-cover mono" />
          </div>
          <div className="absolute top-4 right-4 text-xs text-white/80 border border-white/25 bg-black/50 backdrop-blur px-3 py-1.5 rounded-full">360&deg;</div>
        </div>
        <div className="flex items-center justify-center gap-3 mt-5">
          {cars.map((c, ix) => (
            <button key={c.slug} onClick={()=>{ setAuto(false); setI(ix); }}
              className={`relative h-16 w-24 rounded-xl overflow-hidden border transition ${ix===i ? "border-ink shadow-md" : "border-line opacity-60 hover:opacity-100"}`}>
              <img src={c.image_url} alt={c.model} className="absolute inset-0 w-full h-full object-cover mono" />
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-3 order-3 flex flex-col justify-center">
        <div className="space-y-6 max-w-xs ml-auto w-full fade-up-2">
          <Spec label="Seconds (0-60)" value={car.zeroToSixty} />
          <Spec label="RPM" value={car.rpm} />
          <Spec label="HP" value={car.hp} />
        </div>
      </div>
    </div>
  );
}
function Spec({ label, value }: { label:string; value:string }){
  return (
    <div className="flex items-baseline justify-between border-b border-line pb-4">
      <span className="text-2xl font-semibold tracking-tight">{value}</span>
      <span className="text-xs uppercase tracking-wider text-muted">{label}</span>
    </div>
  );
}
