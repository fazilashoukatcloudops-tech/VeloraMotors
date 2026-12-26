"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";

export default function AdminBookingsPage() {
  const { ready, isAdmin } = useAdmin();
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const r = await fetch("/api/admin/bookings", { headers: { "x-user-role": "admin" } });
      if (!r.ok) throw new Error(`API ${r.status}`);
      setData(await r.json());
    } catch (e: any) { setError(e.message); }
  }

  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  async function act(path: string) {
    try {
      const r = await fetch(path, { method: "POST", headers: { "x-user-role": "admin" } });
      if (!r.ok) throw new Error(`API ${r.status}`);
      await load();
    } catch (e: any) { setError(e.message); }
  }

  if (!ready) return <section className="max-w-6xl mx-auto px-6 py-16"><p className="text-neutral-400">Checking access...</p></section>;
  if (!isAdmin) return null;

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-4xl font-semibold">Manage Bookings</h1>
        <Link href="/admin" className="text-sm text-neutral-400 hover:text-gold">? Dashboard</Link>
      </div>
      {error && <div className="text-red-400 mb-4 text-sm">{error}</div>}
      {!data && !error && <p className="text-neutral-400">Loading...</p>}
      {data && (
        <>
          <h2 className="font-heading text-2xl font-semibold mb-3">Test Drives</h2>
          {data.test_drives.length === 0 ? <p className="text-neutral-500 text-sm mb-10">None.</p> : (
            <div className="overflow-x-auto mb-12">
              <table className="w-full text-sm border border-neutral-800">
                <thead>
                  <tr className="bg-card">
                    <th className="p-3 text-left">#</th>
                    <th className="p-3 text-left">User</th>
                    <th className="p-3 text-left">Car</th>
                    <th className="p-3 text-left">Showroom</th>
                    <th className="p-3 text-left">Slot</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.test_drives.map((t: any) => (
                    <tr key={t.id} className="border-t border-neutral-800">
                      <td className="p-3">{t.id}</td>
                      <td className="p-3 font-mono text-xs">{t.user_id}</td>
                      <td className="p-3">{t.car_slug}</td>
                      <td className="p-3">{t.showroom}</td>
                      <td className="p-3">{new Date(t.slot).toLocaleString()}</td>
                      <td className="p-3 capitalize">{t.status}</td>
                      <td className="p-3 space-x-2">
                        {t.status === "pending" && (
                          <>
                            <button onClick={() => act(`/api/admin/test-drives/${t.id}/approve`)} className="text-green-400 hover:underline">Approve</button>
                            <button onClick={() => act(`/api/admin/test-drives/${t.id}/reject`)} className="text-red-400 hover:underline">Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <h2 className="font-heading text-2xl font-semibold mb-3">Reservations</h2>
          {data.reservations.length === 0 ? <p className="text-neutral-500 text-sm">None.</p> : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border border-neutral-800">
                <thead>
                  <tr className="bg-card">
                    <th className="p-3 text-left">#</th>
                    <th className="p-3 text-left">Reference</th>
                    <th className="p-3 text-left">User</th>
                    <th className="p-3 text-left">Car</th>
                    <th className="p-3 text-left">Token</th>
                    <th className="p-3 text-left">Status</th>
                    <th className="p-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reservations.map((r: any) => (
                    <tr key={r.id} className="border-t border-neutral-800">
                      <td className="p-3">{r.id}</td>
                      <td className="p-3 font-mono text-xs">{r.reference}</td>
                      <td className="p-3 font-mono text-xs">{r.user_id}</td>
                      <td className="p-3">{r.car_slug}</td>
                      <td className="p-3">${Number(r.token_amount).toLocaleString()}</td>
                      <td className="p-3 capitalize">{r.status}</td>
                      <td className="p-3 space-x-2">
                        {r.status === "reserved" && (
                          <button onClick={() => act(`/api/admin/reservations/${r.id}/cancel`)} className="text-red-400 hover:underline">Cancel</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
