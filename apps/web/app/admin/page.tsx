"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";

export default function AdminDashboard() {
  const { ready, isAdmin } = useAdmin();
  const [stats, setStats] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isAdmin) return;
    fetch("/api/admin/stats", { headers: { "x-user-role": "admin" } })
      .then((r) => r.ok ? r.json() : Promise.reject(new Error(`API ${r.status}`)))
      .then(setStats)
      .catch((e) => setError(e.message));
  }, [isAdmin]);

  if (!ready) return <section className="max-w-6xl mx-auto px-6 py-16"><p className="text-neutral-400">Checking access...</p></section>;
  if (!isAdmin) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-2">Admin Dashboard</h1>
      <p className="text-sm text-neutral-500 mb-8">Overview of cars, bookings, and reservations.</p>
      {error && <div className="text-red-400 mb-4">{error}</div>}
      {!stats && !error && <p className="text-neutral-400">Loading...</p>}
      {stats && (
        <>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="p-6 bg-card border border-neutral-800 rounded-lg">
              <p className="text-sm text-neutral-500">Cars</p>
              <p className="text-3xl font-heading font-semibold text-gold">{stats.cars.total}</p>
              <p className="text-xs text-neutral-500 mt-1">{stats.cars.available} available</p>
            </div>
            <div className="p-6 bg-card border border-neutral-800 rounded-lg">
              <p className="text-sm text-neutral-500">Test Drives</p>
              <p className="text-3xl font-heading font-semibold text-gold">{stats.test_drives.total}</p>
              <p className="text-xs text-neutral-500 mt-1">{stats.test_drives.pending} pending</p>
            </div>
            <div className="p-6 bg-card border border-neutral-800 rounded-lg">
              <p className="text-sm text-neutral-500">Reservations</p>
              <p className="text-3xl font-heading font-semibold text-gold">{stats.reservations.total}</p>
              <p className="text-xs text-neutral-500 mt-1">{stats.reservations.active} active</p>
            </div>
          </div>
          <div className="mt-8 flex gap-4">
            <Link href="/admin/cars" className="bg-gold text-black font-medium px-6 py-3 rounded-lg">Manage Cars</Link>
            <Link href="/admin/bookings" className="border border-neutral-700 px-6 py-3 rounded-lg hover:border-gold">Manage Bookings</Link>
          </div>
        </>
      )}
    </section>
  );
}
