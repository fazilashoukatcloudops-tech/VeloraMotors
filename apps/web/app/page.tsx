import Link from "next/link";

export default function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-24">
      <p className="text-sm uppercase tracking-widest text-gold mb-4">Luxury Redefined</p>
      <h1 className="font-heading text-5xl md:text-7xl font-semibold leading-tight">
        Drive the <span className="text-gold">extraordinary</span>.
      </h1>
      <p className="mt-6 text-neutral-400 max-w-xl">
        Explore our curated collection of luxury cars in stunning 3D. Compare, test drive, and reserve ? all in one place.
      </p>
      <div className="mt-10 flex gap-4">
        <Link href="/inventory" className="bg-gold text-black font-medium px-6 py-3 rounded-lg hover:opacity-90 transition">Explore Inventory</Link>
        <Link href="/test-drive" className="border border-neutral-700 px-6 py-3 rounded-lg hover:border-gold transition">Book Test Drive</Link>
      </div>
    </section>
  );
}
