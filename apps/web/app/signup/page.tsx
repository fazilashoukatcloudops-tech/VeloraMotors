"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="max-w-md mx-auto px-6 py-20">
      <div className="bg-surface border border-line/70 rounded-3xl p-8 shadow-card">
        <h1 className="font-heading text-3xl font-semibold tracking-tight">Create account</h1>
        <p className="text-sm text-muted mt-1 mb-6">Demo signup ? remember your user ID.</p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!userId.trim()) return;
            localStorage.setItem("velora_user", userId.trim());
            localStorage.setItem("velora_role", "customer");
            router.push("/account");
          }}
          className="space-y-4"
        >
          <input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="user-123" className="w-full bg-bg border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email (optional)" className="w-full bg-bg border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Password (optional)" className="w-full bg-bg border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40" />
          <button className="w-full bg-ink text-white rounded-full py-3 font-medium hover:bg-ink/85 transition">Continue</button>
        </form>
        <p className="text-sm text-muted mt-6 text-center">
          Already have an account? <Link href="/login" className="text-ink underline underline-offset-4">Log in</Link>
        </p>
      </div>
    </section>
  );
}
