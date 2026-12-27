"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signup } from "@/lib/auth";
export default function SignupPage(){
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  function submit(e: React.FormEvent){
    e.preventDefault(); setErr(""); setBusy(true);
    const res = signup(name, email, password); setBusy(false);
    if(!res.ok){ setErr(res.error || "Failed"); return; }
    router.push("/account");
  }
  return (
    <section className="max-w-md mx-auto px-5 py-20">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Create account</span>
      </nav>
      <div className="card p-8">
        <p className="eyebrow">Join Velora</p>
        <h1 className="text-3xl font-bold tracking-[-0.02em] mt-2">Create your account</h1>
        <p className="text-sm text-muted mt-2 mb-8">Save cars, book test drives, and reserve your next vehicle.</p>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="block text-xs text-muted mb-1.5">Full name</label>
            <input value={name} onChange={e=>setName(e.target.value)} placeholder="Ayesha Khan" className="input" autoComplete="name" />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">Email</label>
            <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="input" autoComplete="email" />
          </div>
          <div>
            <label className="block text-xs text-muted mb-1.5">Password</label>
            <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" className="input" autoComplete="new-password" />
          </div>
          {err && <p className="text-red-600 text-sm">{err}</p>}
          <button disabled={busy} className="btn btn-primary w-full disabled:opacity-50">{busy ? "Creating..." : "Create account"}</button>
        </form>
        <p className="text-sm text-muted mt-6 text-center">Already have an account? <Link href="/login" className="text-ink underline underline-offset-4">Sign in</Link></p>
      </div>
    </section>
  );
}
