"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { loadCar, postReservation } from "@/lib/api";
import type { Car } from "@/lib/data";
export default function ReservePage({ params }: { params: { slug: string } }){
  const router = useRouter();
  const { user, ready } = useSession();
  const [car, setCar] = useState<Car|null>(null);
  const [loaded, setLoaded] = useState(false);
  const [token, setToken] = useState("5000");
  const [status, setStatus] = useState<"idle"|"loading"|"error">("idle");
  const [err, setErr] = useState("");
  useEffect(()=>{ loadCar(params.slug).then(c => { setCar(c); setLoaded(true); }); }, [params.slug]);
  if(!ready || !loaded) return <section className="max-w-2xl mx-auto px-5 py-16"><p className="text-muted">Loading...</p></section>;
  if(!user) return (
    <section className="max-w-2xl mx-auto px-5 py-20 text-center">
      <nav className="flex items-center justify-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Reserve</span>
      </nav>
      <p className="eyebrow">Reserve</p>
      <h1 className="text-4xl font-bold tracking-[-0.03em] mt-2">Sign in to reserve</h1>
      <p className="text-muted mt-3">Create an account or sign in to secure your car.</p>
      <div className="mt-6 flex gap-3 justify-center">
        <Link href="/login" className="btn btn-primary">Sign in</Link>
        <Link href="/signup" className="btn btn-ghost">Create account</Link>
      </div>
    </section>
  );
  if(!car) return <section className="max-w-2xl mx-auto px-5 py-20 text-center"><p className="eyebrow">404</p><h1 className="text-4xl font-bold mt-2">Car not found</h1><Link href="/inventory" className="btn btn-primary mt-6">Browse models</Link></section>;
  async function submit(e: React.FormEvent){
    e.preventDefault(); setStatus("loading"); setErr("");
    try {
      const item = await postReservation(user.email, { car_slug: car!.slug, token_amount: Number(token) });
      localStorage.setItem("v_last", JSON.stringify(item));
      window.dispatchEvent(new Event("v-change"));
      router.push(`/order/${item.id}`);
    } catch(e:any){ setStatus("error"); setErr(e.message || "Failed"); }
  }
  return (
    <section className="max-w-2xl mx-auto px-5 py-14">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span>
        <Link href={`/cars/${car.slug}`} className="hover:text-ink transition">{car.model}</Link><span>/</span>
        <span className="text-ink">Reserve</span>
      </nav>
      <p className="eyebrow">Reserve</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Secure your {car.model}</h1>
      <p className="text-sm text-muted mt-2 mb-8">Signed in as <span className="text-ink font-medium">{user.name}</span></p>
      <div className="card p-7 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <p className="text-xs text-muted">{car.year} &middot; {car.fuel} &middot; {car.badge}</p>
            <h2 className="text-2xl font-semibold tracking-tight mt-1">{car.brand} {car.model}</h2>
          </div>
          <p className="text-2xl font-semibold tracking-tight">${car.price.toLocaleString()}</p>
        </div>
      </div>
      <form onSubmit={submit} className="card p-7 space-y-5">
        <div>
          <label className="block text-xs text-muted uppercase tracking-wider mb-2">Reservation deposit</label>
          <input type="number" min="100" value={token} onChange={e=>setToken(e.target.value)} className="input" />
          <p className="text-xs text-muted mt-2">Fully refundable up to 7 days before delivery.</p>
        </div>
        <button disabled={status==="loading"} className="btn btn-primary w-full disabled:opacity-50">{status==="loading" ? "Processing..." : `Pay $${Number(token||0).toLocaleString()} & reserve`}</button>
        {err && <p className="text-red-600 text-sm">{err}</p>}
      </form>
    </section>
  );
}
