"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Header() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [user, setUser] = useState<string | null>(null);
  useEffect(() => {
    setIsAdmin(localStorage.getItem("velora_role") === "admin");
    setUser(localStorage.getItem("velora_user"));
  }, []);
  return (
    <header className="sticky top-0 z-40 bg-bg/85 backdrop-blur border-b border-line/70">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
        <nav className="hidden md:flex items-center gap-7 text-sm text-ink/80">
          <Link href="/inventory" className="hover:text-ink transition">Models</Link>
          <Link href="/compare" className="hover:text-ink transition">Compare</Link>
          <Link href="/wishlist" className="hover:text-ink transition">Saved</Link>
        </nav>
        <Link href="/" className="font-heading text-lg font-semibold tracking-[0.25em] uppercase">Velora</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/account" className="hidden sm:inline text-ink/70 hover:text-ink transition">{user ? user : "Account"}</Link>
          {isAdmin && <Link href="/admin" className="hidden sm:inline text-ink/70 hover:text-ink">Admin</Link>}
          <Link href="/test-drive" className="bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/85 transition">Test Drive</Link>
        </div>
      </div>
    </header>
  );
}
