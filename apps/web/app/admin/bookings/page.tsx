"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useAdmin } from "@/lib/useAdmin";
import { adminGetBookings, adminAction } from "@/lib/booking";

export default function AdminBookingsPage() {
  const { ready, isAdmin } = useAdmin();
  const [data, setData] = useState<any>(null);
  const [mocked, setMocked] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    try {
      const res = await adminGetBookings();
      setData({ test_drives: res.test_drives, reservations: res.reservations });
      setMocked(res.mocked);
    } catch (e: any) { setError(e.message); }
  }
  useEffect(() => { if (isAdmin) load(); }, [isAdmin]);

  async function act(kind: "test-drive" | "reservation", id: number, action: "approve" | "reject" | "cancel") {
    try { await adminAction(kind, id, action); await load(); }
    catch (e: any) { setError(e.message); }
  }

  if (!ready) return <section className="max-w-7xl mx-auto px-6 py-12"><p className="text-muted">Checking access...</p></section>;
  if (!isAdmin) return null;

  return (
    <section className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">Manage bookings</h1>
        <Link href="/admin" className="text-sm text-muted hover:text-ink">? Dashboard</Link>
      </div>
      {mocked && <p className="mb-4 text-sm bg-surface border border-line rounded-2xl px-4 py-3 text-muted">API is offline ? showing demo bookings stored in this browser.</p>}
      {error && <p className="mb-4 text-sm text-red-600">{error}</p>}
      {!data && !error && <p className="text-muted">Loading...</p>}
      {data && (
        <>
          <h2 className="font-heading text-2xl font-semibold mb-3">Test drives</h2>
          {data.test_drives.length === 0 ? <p className="text-muted text-sm mb-10">No test drives yet.</p> : (
            <div className="overflow-x-auto bg-surface border border-line/70 rounded-3xl mb-12">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th className="p-4 font-normal">#</th>
                    <th className="p-4 font-normal">User</th>
                    <th className="p-4 font-normal">Car</th>
                    <th className="p-4 font-normal">Showroom</th>
                    <th className="p-4 font-normal">Slot</th>
                    <th className="p-4 font-normal">Status</th>
                    <th className="p-4 font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.test_drives.map((t: any) => (
                    <tr key={t.id} className="border-b border-line last:border-0">
                      <td className="p-4">{t.id}</td>
                      <td className="p-4 font-mono text-xs">{t.user_id}</td>
                      <td className="p-4">{t.car_slug}</td>
                      <td className="p-4">{t.showroom}</td>
                      <td className="p-4">{new Date(t.slot).toLocaleString()}</td>
                      <td className="p-4 capitalize">{t.status}</td>
                      <td className="p-4 space-x-3">
                        {t.status === "pending" && (
                          <>
                            <button onClick={() => act("test-drive", t.id, "approve")} className="text-emerald-700 underline underline-offset-4">Approve</button>
                            <button onClick={() => act("test-drive", t.id, "reject")} className="text-red-600 underline underline-offset-4">Reject</button>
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
          {data.reservations.length === 0 ? <p className="text-muted text-sm">No reservations yet.</p> : (
            <div className="overflow-x-auto bg-surface border border-line/70 rounded-3xl">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th className="p-4 font-normal">#</th>
                    <th className="p-4 font-normal">Reference</th>
                    <th className="p-4 font-normal">User</th>
                    <th className="p-4 font-normal">Car</th>
                    <th className="p-4 font-normal">Token</th>
                    <th className="p-4 font-normal">Status</th>
                    <th className="p-4 font-normal">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reservations.map((r: any) => (
                    <tr key={r.id} className="border-b border-line last:border-0">
                      <td className="p-4">{r.id}</td>
                      <td className="p-4 font-mono text-xs">{r.reference}</td>
                      <td className="p-4 font-mono text-xs">{r.user_id}</td>
                      <td className="p-4">{r.car_slug}</td>
                      <td className="p-4">${Number(r.token_amount).toLocaleString()}</td>
                      <td className="p-4 capitalize">{r.status}</td>
                      <td className="p-4 space-x-3">
                        {r.status === "reserved" && (
                          <button onClick={() => act("reservation", r.id, "cancel")} className="text-red-600 underline underline-offset-4">Cancel</button>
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
