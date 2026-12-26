import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 bg-surface mt-10">
      <div className="max-w-7xl mx-auto px-6 py-12 grid gap-8 md:grid-cols-4 text-sm">
        <div>
          <p className="font-heading text-lg font-semibold tracking-[0.25em] uppercase">Velora</p>
          <p className="text-muted mt-2 leading-relaxed">Luxury cars, a 3D showroom, and a reservation flow ? built as a DevOps portfolio project.</p>
        </div>
        <div>
          <p className="font-medium mb-3">Explore</p>
          <ul className="space-y-2 text-muted">
            <li><Link href="/inventory" className="hover:text-ink">Models</Link></li>
            <li><Link href="/compare" className="hover:text-ink">Compare</Link></li>
            <li><Link href="/wishlist" className="hover:text-ink">Saved</Link></li>
            <li><Link href="/test-drive" className="hover:text-ink">Test drive</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Company</p>
          <ul className="space-y-2 text-muted">
            <li><Link href="/about" className="hover:text-ink">About</Link></li>
            <li><Link href="/contact" className="hover:text-ink">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-ink">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium mb-3">Legal</p>
          <ul className="space-y-2 text-muted">
            <li><Link href="/privacy" className="hover:text-ink">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-ink">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line/70 py-5 text-center text-xs text-muted">
        Demo project ? no real sales. ? {new Date().getFullYear()} Velora.
      </div>
    </footer>
  );
}
