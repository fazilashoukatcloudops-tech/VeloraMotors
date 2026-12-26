"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [userId, setUserId] = useState("");
  return (
    <section className="max-w-md mx-auto px-6 py-24">
      <h1 className="font-heading text-3xl font-semibold mb-6">Login</h1>
      <p className="text-sm text-neutral-400 mb-6">Demo login ? Cognito baad mein. Abhi koi bhi user ID daalo.</p>
      <form onSubmit={(e) => { e.preventDefault(); if (!userId) return; localStorage.setItem("velora_user", userId); router.push("/account"); }} className="space-y-4">
        <input value={userId} onChange={(e) => setUserId(e.target.value)} placeholder="user-123" className="w-full bg-card border border-neutral-800 rounded-lg px-4 py-3" />
        <button className="w-full bg-gold text-black font-medium px-6 py-3 rounded-lg">Continue</button>
      </form>
    </section>
  );
}
