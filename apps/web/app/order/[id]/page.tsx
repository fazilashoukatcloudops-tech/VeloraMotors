"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function OrderPage({ params }: { params: { id: string } }) {
  const [order, setOrder] = useState<any>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("velora_last_order");
      if (raw) {
        const o = JSON.parse(raw);
        if (String(o.id) === String(params.id)) setOrder(o);
      }
    } catch {}
    setLoaded(true);
  }, [params.id]);

  if (!loaded) return <section className="max-w-2xl mx-auto px-6 py-16"><p className="text-muted">Loading...</p></section>;

  if (!order) return (
    <section className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Order not found</h1>
      <p className="text-muted mt-3">This order is not in local history.</p>
      <Link href="/account" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Go to account</Link>
    </section>
  );

  return (
    <section className="max-w-2xl mx-auto px-6 py-14">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-[0.3em] text-muted">Reservation confirmed</p>
        <h1 className="font-heading text-5xl font-semibold tracking-tight mt-2">Thank you!</h1>
      </div>
      <div className="bg-surface border border-line/70 rounded-3xl p-7 space-y-4 text-sm shadow-card">
        <Row k="Reference" v={<span className="font-mono">{order.reference}</span>} />
        <Row k="Car" v={order.car_slug} />
        <Row k="Token" v={`$${Number(order.token_amount).toLocaleString()}`} />
        <Row k="Status" v={<span className="capitalize">{order.status}</span>} />
        <Row k="Booked" v={new Date(order.created_at).toLocaleString()} />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/account" className="bg-ink text-white px-6 py-3 rounded-full font-medium">My account</Link>
        <Link href="/inventory" className="border border-line px-6 py-3 rounded-full hover:border-ink/40">Back to models</Link>
      </div>
    </section>
  );
}

function Row({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between border-b border-line pb-4 last:border-0 last:pb-0">
      <span className="text-muted">{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}
