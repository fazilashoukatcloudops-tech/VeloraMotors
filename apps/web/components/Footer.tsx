import Link from "next/link";
export default function Footer(){
  return (
    <footer className="border-t border-line bg-white mt-16">
      <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-4 text-sm">
        <div>
          <p className="font-bold tracking-[0.35em] text-sm uppercase">VELORA</p>
          <p className="text-muted mt-3 leading-relaxed">The world's most sought-after automobiles, in one private showroom.</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="space-y-2.5 text-muted">
            <li><Link href="/inventory" className="hover:text-ink transition">All models</Link></li>
            <li><Link href="/compare" className="hover:text-ink transition">Compare</Link></li>
            <li><Link href="/wishlist" className="hover:text-ink transition">Saved</Link></li>
            <li><Link href="/test-drive" className="hover:text-ink transition">Test drive</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Company</p>
          <ul className="space-y-2.5 text-muted">
            <li><Link href="/about" className="hover:text-ink transition">About</Link></li>
            <li><Link href="/contact" className="hover:text-ink transition">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-ink transition">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Legal</p>
          <ul className="space-y-2.5 text-muted">
            <li><Link href="/privacy" className="hover:text-ink transition">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-ink transition">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line py-6 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} Velora Motors. All rights reserved.
      </div>
    </footer>
  );
}
