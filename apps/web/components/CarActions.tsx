"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getStore, setStore, K } from "@/lib/store";
export default function CarActions({ slug }: { slug:string }){
  const [wish, setWish] = useState(false);
  const [cmp, setCmp] = useState(false);
  const [cmpCount, setCmpCount] = useState(0);
  useEffect(()=>{
    const w:string[] = getStore(K.wish, []);
    const c:string[] = getStore(K.cmp, []);
    setWish(w.includes(slug)); setCmp(c.includes(slug)); setCmpCount(c.length);
  }, [slug]);
  function tw(){ const w:string[] = getStore(K.wish, []); const n = w.includes(slug) ? w.filter(s=>s!==slug) : [...w, slug]; setStore(K.wish, n); setWish(n.includes(slug)); }
  function tc(){ const c:string[] = getStore(K.cmp, []);
    if(c.includes(slug)){ const n = c.filter(s=>s!==slug); setStore(K.cmp, n); setCmp(false); setCmpCount(n.length); return; }
    if(c.length >= 3){ alert("Max 3 cars for compare."); return; }
    const n = [...c, slug]; setStore(K.cmp, n); setCmp(true); setCmpCount(n.length);
  }
  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button onClick={tw} className={`btn ${wish ? "btn-primary" : "btn-ghost"} !py-2 text-sm`}>{wish ? "Saved" : "Save"}</button>
      <button onClick={tc} className={`btn ${cmp ? "btn-primary" : "btn-ghost"} !py-2 text-sm`}>{cmp ? "In compare" : "+ Compare"}</button>
      {cmpCount > 0 && <Link href="/compare" className="text-sm text-neutral-500 underline underline-offset-4 hover:text-black">View compare ({cmpCount}/3)</Link>}
    </div>
  );
}
