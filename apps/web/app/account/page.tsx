"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function AccountPage() {
  const [user, setUser] = useState<string | null>(null);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("velora_user");
    if (!u) return;
    setUser(u);
    fetch("/api/bookings/me", { headers: { "x-user-id": u } })
      .then((r) => r.ok ? r.json() : Promise.reject(new Error(`API ${r.status}`)))
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (!user) return (
    <section className="max-w-2xl mx-auto px-6 py-24">
      <h1 className="font-heading text-3xl font-semibold mb-4">Account</h1>
      <p className="text-neutral-400 mb-6">Login karo pehle.</p>
      <Link href="/login" className="bg-gold text-black font-medium px-6 py-3 rounded-lg inline-block">Login</Link>
    </section>
  );

  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h1 className="font-heading text-3xl font-semibold mb-2">My Account</h1>
      <p className="text-sm text-neutral-500 mb-8">Signed in as <span className="text-gold">{user}</span></p>
      {error && <div className="text-red-300 mb-4">{error}</div>}
      {!data && !error && <p className="text-neutral-400">Loading...</p>}
      {data && (
        <>
          <h2 className="font-heading text-xl font-semibold mt-8 mb-3">Test Drives</h2>
          {data.test_drives?.length ? (
            <ul className="space-y-2">{data.test_drives.map((t: any) => (
              <li key={t.id} className="p-3 bg-card rounded-lg text-sm">
                <span className="text-gold font-mono">{t.car_slug}</span> ? {t.showroom} ? {new Date(t.slot).toLocaleString()} ? <em>{t.status}</em>
              </li>
            ))}</ul>
          ) : <p className="text-neutral-500 text-sm">No test drives yet.</p>}
          <h2 className="font-heading text-xl font-semibold mt-8 mb-3">Reservations</h2>
          {data.reservations?.length ? (
            <ul className="space-y-2">{data.reservations.map((r: any) => (
              <li key={r.id} className="p-3 bg-card rounded-lg text-sm">
                <span className="text-gold font-mono">{r.reference}</span> ? {r.car_slug} ? ${Number(r.token_amount).toLocaleString()} ? <em>{r.status}</em>
              </li>
            ))}</ul>
          ) : <p className="text-neutral-500 text-sm">No reservations yet.</p>}
        </>
      )}
    </section>
  );
}
