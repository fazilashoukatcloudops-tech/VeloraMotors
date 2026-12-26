"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getMyBookings } from "@/lib/booking";

export default function AccountPage() {
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("velora_user");
    if (!u) { setUser(null); return; }
    setUser(u);
    getMyBookings(u)
      .then(setData)
      .catch((e) => setError(e.message));
  }, []);

  if (user === undefined) return <section className="max-w-4xl mx-auto px-6 py-16"><p className="text-muted">Loading...</p></section>;

  if (user === null) return (
    <section className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Account</h1>
      <p className="text-muted mt-3">Please log in first.</p>
      <Link href="/login" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Log in</Link>
    </section>
  );

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">My account</h1>
      <p className="text-sm text-muted mt-2 mb-10">Signed in as <span className="text-ink font-medium">{user}</span></p>

      {error && <p className="text-red-600 mb-4">{error}</p>}
      {!data && !error && <p className="text-muted">Loading...</p>}

      {data && (
        <>
          <h2 className="font-heading text-2xl font-semibold mb-4">Test drives</h2>
          {data.test_drives?.length ? (
            <div className="space-y-3 mb-12">
              {data.test_drives.map((t: any) => (
                <div key={t.id} className="bg-surface border border-line/70 rounded-2xl p-5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{t.car_slug}</p>
                    <p className="text-muted">{t.showroom} ? {new Date(t.slot).toLocaleString()}</p>
                  </div>
                  <span className="capitalize px-3 py-1 rounded-full bg-bg border border-line">{t.status}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-muted text-sm mb-12">No test drives yet.</p>}

          <h2 className="font-heading text-2xl font-semibold mb-4">Reservations</h2>
          {data.reservations?.length ? (
            <div className="space-y-3">
              {data.reservations.map((r: any) => (
                <div key={r.id} className="bg-surface border border-line/70 rounded-2xl p-5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{r.car_slug}</p>
                    <p className="text-muted font-mono text-xs">{r.reference} ? ${Number(r.token_amount).toLocaleString()}</p>
                  </div>
                  <span className="capitalize px-3 py-1 rounded-full bg-bg border border-line">{r.status}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-muted text-sm">No reservations yet.</p>}
        </>
      )}
    </section>
  );
}
