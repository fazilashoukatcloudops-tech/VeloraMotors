"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { login } from "@/lib/auth";
export default function LoginPage(){
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  function submit(e: React.FormEvent){
    e.preventDefault(); setErr(""); setBusy(true);
    const res = login(email, password); setBusy(false);
    if(!res.ok){ setErr(res.error || "Failed"); return; }
    router.push(res.user.role === "admin" ? "/admin" : "/account");
  }
  return (
    <section className="max-w-md mx-auto px-5 py-20">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Sign in</span>
      </nav>
      <div className="card p-8">
        <p className="eyebrow">Welcome back</p>
        <h1 className="text-3xl font-bold tracking-[-0.02em] mt-2">Sign in</h1>
        <p className="text-sm text-muted mt-2 mb-8">Access your saved cars, bookings, and reservations.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="input" autoComplete="email" />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Your password" className="input" autoComplete="current-password" />
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          <button disabled={busy} className="btn btn-primary w-full disabled:opacity-50">{busy ? "Signing in..." : "Sign in"}</button>
        </form>
        <p className="text-sm text-muted mt-6 text-center">New to Velora? <Link href="/signup" className="text-ink underline underline-offset-4">Create an account</Link></p>
      </div>
    </section>
  );
}
