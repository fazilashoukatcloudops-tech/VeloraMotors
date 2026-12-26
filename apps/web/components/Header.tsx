import Link from "next/link";
import AdminLink from "./AdminLink";

export default function Header() {
  return (
    <header className="border-b border-neutral-800 bg-bg/80 backdrop-blur sticky top-0 z-40">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 h-16">
        <Link href="/" className="font-heading text-xl font-semibold text-gold tracking-tight">VeloraMotors</Link>
        <nav className="flex gap-5 text-sm text-neutral-300 items-center">
          <Link href="/inventory" className="hover:text-gold transition">Inventory</Link>
          <Link href="/compare" className="hover:text-gold transition">Compare</Link>
          <Link href="/wishlist" className="hover:text-gold transition">Wishlist</Link>
          <Link href="/test-drive" className="hover:text-gold transition">Test Drive</Link>
          <Link href="/account" className="hover:text-gold transition">Account</Link>
          <AdminLink />
        </nav>
      </div>
    </header>
  );
}
