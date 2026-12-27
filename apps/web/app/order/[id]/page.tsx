"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
export default function OrderPage({ params }: { params: { id: string } }){
  const [order, setOrder] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);
  useEffect(()=>{
    try { const raw = localStorage.getItem("v_last"); if(raw){ const o = JSON.parse(raw); if(String(o.id)===String(params.id)) setOrder(o); } } catch {}
    setLoaded(true);
  }, [params.id]);
  if(!loaded) return <section className="max-w-2xl mx-auto px-5 py-16"><p className="text-neutral-500">Loading...</p></section>;
  if(!order) return (
    <section className="max-w-2xl mx-auto px-5 py-20 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Order not found</h1>
      <Link href="/account" className="btn btn-primary mt-6">Go to account</Link>
    </section>
  );
  return (
    <section className="max-w-2xl mx-auto px-5 py-14">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-neutral-500">Reservation confirmed</p>
        <h1 className="text-5xl font-bold tracking-tight mt-2">Thank you!</h1>
      </div>
      <div className="card p-7 space-y-4 text-sm">
        <Row k="Reference" v={<span className="font-mono">{order.reference}</span>} />
        <Row k="Car" v={order.car_slug} />
        <Row k="Token" v={`$${Number(order.token_amount).toLocaleString()}`} />
        <Row k="Status" v={<span className="capitalize">{order.status}</span>} />
        <Row k="Booked" v={new Date(order.created_at).toLocaleString()} />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/account" className="btn btn-primary">My account</Link>
        <Link href="/inventory" className="btn btn-ghost">Back to models</Link>
      </div>
    </section>
  );
}
function Row({ k, v }: { k:string; v:any }){
  return (
    <div className="flex items-center justify-between border-b border-neutral-200 pb-3 last:border-0 last:pb-0">
      <span className="text-neutral-500">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}
