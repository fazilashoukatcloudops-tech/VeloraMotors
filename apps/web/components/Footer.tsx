import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 py-10 mt-16">
      <div className="max-w-6xl mx-auto px-6 grid gap-6 md:grid-cols-3 text-sm">
        <div>
          <p className="font-heading text-gold text-lg font-semibold">VeloraMotors</p>
          <p className="text-neutral-500 mt-2">Luxury car store ? 3D showcase, bookings, and reservations.</p>
        </div>
        <div>
          <p className="text-neutral-300 font-medium mb-2">Explore</p>
          <ul className="space-y-1 text-neutral-500">
            <li><Link href="/inventory" className="hover:text-gold">Inventory</Link></li>
            <li><Link href="/compare" className="hover:text-gold">Compare</Link></li>
            <li><Link href="/test-drive" className="hover:text-gold">Test Drive</Link></li>
            <li><Link href="/wishlist" className="hover:text-gold">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-neutral-300 font-medium mb-2">Company</p>
          <ul className="space-y-1 text-neutral-500">
            <li><Link href="/about" className="hover:text-gold">About</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link href="/privacy" className="hover:text-gold">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-gold">Terms</Link></li>
          </ul>
        </div>
      </div>
      <p className="text-center text-xs text-neutral-600 mt-8">Demo project ? no real sales. &copy; {new Date().getFullYear()} VeloraMotors.</p>
    </footer>
  );
}
