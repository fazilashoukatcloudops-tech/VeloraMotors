"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";
import { fetchCars } from "@/lib/catalogClient";
import { adminGetBookings } from "@/lib/booking";

export default function AdminDashboard() {
  const { ready, isAdmin } = useAdmin();
  const [stats, setStats] = useState<any>(null);
  const [mocked, setMocked] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    (async () => {
      try {
        const r = await fetch("/api/admin/stats", { headers: { "x-user-role": "admin" } });
        if (r.ok) { setStats(await r.json()); return; }
      } catch {}
      const cars = await fetchCars();
      const b = await adminGetBookings();
      setMocked(true);
      setStats({
        cars: { total: cars.length, available: cars.filter((c) => c.status === "available").length },
        test_drives: { total: b.test_drives.length, pending: b.test_drives.filter((t: any) => t.status === "pending").length },
        reservations: { total: b.reservations.length, active: b.reservations.filter((r: any) => r.status === "reserved").length },
      });
    })();
  }, [isAdmin]);

  if (!ready) return <section className="max-w-7xl mx-auto px-6 py-12"><p className="text-muted">Checking access...</p></section>;
  if (!isAdmin) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Admin</h1>
      <p className="text-muted mt-1">Cars, bookings, and reservations at a glance.</p>
      {mocked && <p className="mt-4 text-sm bg-surface border border-line rounded-2xl px-4 py-3 text-muted">API is offline ? showing demo data. Start the services for live data.</p>}
      {!stats && <p className="text-muted mt-8">Loading...</p>}
      {stats && (
        <>
          <div className="grid gap-4 md:grid-cols-3 mt-8">
            <Stat label="Cars" value={stats.cars.total} sub={`${stats.cars.available} available`} />
            <Stat label="Test drives" value={stats.test_drives.total} sub={`${stats.test_drives.pending} pending`} />
            <Stat label="Reservations" value={stats.reservations.total} sub={`${stats.reservations.active} active`} />
          </div>
          <div className="mt-8 flex gap-3 flex-wrap">
            <Link href="/admin/cars" className="bg-ink text-white px-6 py-3 rounded-full font-medium">Manage cars</Link>
            <Link href="/admin/bookings" className="bg-surface border border-line px-6 py-3 rounded-full hover:border-ink/40">Manage bookings</Link>
          </div>
        </>
      )}
    </section>
  );
}

function Stat({ label, value, sub }: { label: string; value: number; sub: string }) {
  return (
    <div className="bg-surface border border-line/70 rounded-3xl p-6 shadow-card">
      <p className="text-sm text-muted">{label}</p>
      <p className="font-heading text-4xl font-semibold mt-1">{value}</p>
      <p className="text-xs text-muted mt-2">{sub}</p>
    </div>
  );
}
