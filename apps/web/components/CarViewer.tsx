"use client";
import { useRef } from "react";
export default function CarViewer({ image, alt }: { image:string; alt:string }){
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  function move(e: React.MouseEvent){
    const w = wrap.current, t = tilt.current; if(!w || !t) return;
    const r = w.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    t.style.transform = `rotateY(${x * 20}deg) rotateX(${-y * 12}deg) scale(1.04)`;
  }
  function leave(){ if(tilt.current) tilt.current.style.transform = ""; }
  return (
    <div ref={wrap} onMouseMove={move} onMouseLeave={leave}
      className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-black border border-neutral-800 shadow-2xl"
      style={{ perspective: "1200px" }}>
      <div ref={tilt} className="tilt absolute inset-0" style={{ transformStyle: "preserve-3d" }}>
        <img src={image} alt={alt} className="absolute inset-0 w-full h-full object-cover mono" />
      </div>
      <div className="absolute top-3 right-3 text-xs text-white/70 border border-white/20 bg-black/60 backdrop-blur px-3 py-1 rounded-full">360</div>
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-xs text-white/70 border border-white/20 bg-black/60 backdrop-blur px-4 py-1.5 rounded-full whitespace-nowrap">Hover to tilt</div>
    </div>
  );
}
