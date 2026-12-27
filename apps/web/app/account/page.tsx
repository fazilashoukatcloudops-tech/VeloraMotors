"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, logout } from "@/lib/auth";
import { myBookings } from "@/lib/api";
export default function AccountPage(){
  const router = useRouter();
  const { user, ready } = useSession();
  const [data, setData] = useState<any>(null);
  useEffect(()=>{ if(user?.email) myBookings(user.email).then(setData); }, [user?.email]);
  if(!ready) return <section className="max-w-4xl mx-auto px-5 py-16"><p className="text-muted">Loading...</p></section>;
  if(!user) return (
    <section className="max-w-2xl mx-auto px-5 py-20 text-center">
      <nav className="flex items-center justify-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Account</span>
      </nav>
      <p className="eyebrow">Private access</p>
      <h1 className="text-4xl font-bold tracking-[-0.03em] mt-2">Sign in to continue</h1>
      <p className="text-muted mt-3">Access your bookings, reservations, and saved cars.</p>
      <div className="mt-6 flex gap-3 justify-center">
        <Link href="/login" className="btn btn-primary">Sign in</Link>
        <Link href="/signup" className="btn btn-ghost">Create account</Link>
      </div>
    </section>
  );
  function doLogout(){ logout(); router.push("/"); }
  return (
    <section className="max-w-4xl mx-auto px-5 py-10">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Account</span>
      </nav>
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="eyebrow">Your account</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">{user.name}</h1>
          <p className="text-sm text-muted mt-1">{user.email}</p>
        </div>
        <button onClick={doLogout} className="btn btn-ghost btn-sm">Log out</button>
      </div>
      {!data && <p className="text-muted">Loading...</p>}
      {data && (
        <>
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Test drives</h2>
          {data.test_drives?.length ? (
            <div className="space-y-3 mb-12">
              {data.test_drives.map((t:any) => (
                <div key={t.id} className="card p-5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{t.car_slug}</p>
                    <p className="text-muted text-xs">{t.showroom} &middot; {new Date(t.slot).toLocaleString()}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-line">{t.status}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-muted text-sm mb-12">No test drives booked yet.</p>}
          <h2 className="text-2xl font-semibold tracking-tight mb-4">Reservations</h2>
          {data.reservations?.length ? (
            <div className="space-y-3">
              {data.reservations.map((r:any) => (
                <div key={r.id} className="card p-5 flex items-center justify-between text-sm">
                  <div>
                    <p className="font-medium">{r.car_slug}</p>
                    <p className="text-muted text-xs"><span className="font-mono">{r.reference}</span> &middot; ${Number(r.token_amount).toLocaleString()}</p>
                  </div>
                  <span className="text-xs uppercase tracking-wider px-3 py-1 rounded-full border border-line">{r.status}</span>
                </div>
              ))}
            </div>
          ) : <p className="text-muted text-sm">No reservations yet.</p>}
        </>
      )}
    </section>
  );
}
