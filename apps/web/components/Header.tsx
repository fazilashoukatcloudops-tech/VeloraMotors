"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, logout } from "@/lib/auth";
import { SearchIcon } from "./Icons";
export default function Header(){
  const router = useRouter();
  const { user } = useSession();
  function doLogout(){ logout(); router.push("/"); }
  return (
    <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-md border-b border-line">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
        <nav className="hidden md:flex gap-8 text-sm text-muted">
          <Link href="/" className="nav-link hover:text-ink transition">Home</Link>
          <Link href="/inventory" className="nav-link hover:text-ink transition">Models</Link>
          <Link href="/compare" className="nav-link hover:text-ink transition">Compare</Link>
          <Link href="/wishlist" className="nav-link hover:text-ink transition">Saved</Link>
        </nav>
        <Link href="/" className="font-bold tracking-[0.35em] text-sm uppercase">VELORA</Link>
        <div className="flex items-center gap-2 text-sm">
          <Link href="/inventory" className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full border border-line hover:border-ink transition" aria-label="Search" title="Search models">
            <SearchIcon className="w-4 h-4" />
          </Link>
          {user ? (
            <>
              <Link href="/account" className="hidden sm:inline text-muted hover:text-ink transition">{user.name.split(" ")[0]}</Link>
              {user.role === "admin" && <Link href="/admin" className="hidden sm:inline text-muted hover:text-ink transition">Admin</Link>}
              <button onClick={doLogout} className="hidden sm:inline text-xs text-muted hover:text-ink transition">Log out</button>
            </>
          ) : (
            <Link href="/login" className="hidden sm:inline text-muted hover:text-ink transition">Sign in</Link>
          )}
          <Link href="/test-drive" className="btn btn-primary btn-sm">Test Drive</Link>
        </div>
      </div>
    </header>
  );
}
