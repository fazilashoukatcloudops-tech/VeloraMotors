"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "@/lib/auth";
import { adminBookings, adminAction } from "@/lib/api";
export default function AdminBookingsPage(){
  const router = useRouter();
  const { user, ready } = useSession();
  const [data, setData] = useState<any>(null);
  useEffect(()=>{
    if(!ready) return;
    if(!user || user.role !== "admin"){ router.replace("/login"); return; }
    refresh();
  }, [ready, user, router]);
  async function refresh(){ setData(await adminBookings("admin")); }
  async function act(kind:string, id:any, action:string){
    try { await adminAction(kind, id, action, "admin"); await refresh(); } catch {}
  }
  if(!ready || !user || user.role !== "admin") return <section className="max-w-7xl mx-auto px-5 py-10"><p className="text-muted">Checking access...</p></section>;
  return (
    <section className="max-w-7xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span>
        <Link href="/admin" className="hover:text-ink transition">Admin</Link><span>/</span>
        <span className="text-ink">Bookings</span>
      </nav>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-8">
        <div>
          <p className="eyebrow">Admin</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">Manage bookings</h1>
        </div>
        <Link href="/admin" className="btn btn-ghost btn-sm">Back to dashboard</Link>
      </div>
      {!data && <p className="text-muted">Loading...</p>}
      {data && (
        <>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Test drives</h2>
          {data.test_drives.length === 0 ? <p className="text-muted text-sm mb-12">No test drives yet.</p> : (
            <div className="overflow-x-auto card mb-12">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">#</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">User</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Car</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Showroom</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Slot</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Status</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.test_drives.map((t:any)=>(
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
                            <button onClick={()=>act("test-drive", t.id, "approve")} className="text-green-700 underline underline-offset-4">Approve</button>
                            <button onClick={()=>act("test-drive", t.id, "reject")} className="text-red-600 underline underline-offset-4">Reject</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Reservations</h2>
          {data.reservations.length === 0 ? <p className="text-muted text-sm">No reservations yet.</p> : (
            <div className="overflow-x-auto card">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="border-b border-line text-left text-muted">
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">#</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Ref</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">User</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Car</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Token</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Status</th>
                    <th className="p-4 font-normal text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {data.reservations.map((r:any)=>(
                    <tr key={r.id} className="border-b border-line last:border-0">
                      <td className="p-4">{r.id}</td>
                      <td className="p-4 font-mono text-xs">{r.reference}</td>
                      <td className="p-4 font-mono text-xs">{r.user_id}</td>
                      <td className="p-4">{r.car_slug}</td>
                      <td className="p-4">${Number(r.token_amount).toLocaleString()}</td>
                      <td className="p-4 capitalize">{r.status}</td>
                      <td className="p-4 space-x-3">
                        {r.status === "reserved" && (
                          <button onClick={()=>act("reservation", r.id, "cancel")} className="text-red-600 underline underline-offset-4">Cancel</button>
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
