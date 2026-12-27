"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { adminStats, loadCars } from "@/lib/api";
export default function AdminPage(){
  const router = useRouter();
  const { user, ready } = useSession();
  const [stats, setStats] = useState<any>(null);
  const [carCount, setCarCount] = useState(0);
  useEffect(()=>{
    if(!ready) return;
    if(!user || user.role !== "admin"){ router.replace("/login"); return; }
    adminStats("admin").then(setStats);
    loadCars().then(l => setCarCount(l.length));
  }, [ready, user, router]);
  if(!ready || !user || user.role !== "admin") return <section className="max-w-7xl mx-auto px-5 py-10"><p className="text-muted">Checking access...</p></section>;
  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Admin</span>
      </nav>
      <p className="eyebrow">Dashboard</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Admin</h1>
      <p className="text-muted mt-2">Cars, bookings, reservations.</p>
      {!stats && <p className="text-muted mt-8">Loading...</p>}
      {stats && (
        <>
          <div className="grid gap-4 md:grid-cols-3 mt-10">
            <Stat label="Cars in catalog" v={carCount} sub="Available models" />
            <Stat label="Test drives" v={stats.test_drives.total} sub={`${stats.test_drives.pending} pending`} />
            <Stat label="Reservations" v={stats.reservations.total} sub={`${stats.reservations.active} active`} />
          </div>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link href="/admin/cars" className="btn btn-primary">Manage cars</Link>
            <Link href="/admin/bookings" className="btn btn-ghost">Manage bookings</Link>
          </div>
        </>
      )}
    </section>
  );
}
function Stat({ label, v, sub }: { label:string; v:number; sub:string }){
  return (
    <div className="card p-6">
      <p className="eyebrow">{label}</p>
      <p className="text-4xl font-bold tracking-tight mt-3">{v}</p>
      <p className="text-xs text-muted mt-2">{sub}</p>
    </div>
  );
}
