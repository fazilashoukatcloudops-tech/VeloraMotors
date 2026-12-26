import Link from "next/link";
import Image from "next/image";
import { getCars } from "@/lib/catalog";
import HeroShowcase from "@/components/HeroShowcase";

export const dynamic = "force-dynamic";

const WHY = [
  { n: "01", t: "Curated inventory", d: "Every car is hand-picked and inspected before it reaches the showroom." },
  { n: "02", t: "Immersive 3D", d: "Inspect the exterior from every angle before you ever visit us." },
  { n: "03", t: "Simple reservations", d: "Reserve online with a token amount ? refundable until delivery." },
];

const TESTIMONIALS = [
  { q: "The 3D viewer sold me before the test drive did.", n: "Ayesha K." },
  { q: "Booked a test drive in thirty seconds. Smooth.", n: "Daniyal R." },
  { q: "Feels like a real luxury showroom, online.", n: "Sana M." },
];

const FAQS = [
  { q: "Is Velora a real dealership?", a: "No ? this is a portfolio demo. No real sales or payments happen." },
  { q: "How does the 3D viewer work?", a: "Models load with React Three Fiber; you can rotate and zoom freely." },
  { q: "Can I cancel a reservation?", a: "Yes, from My Account or the admin panel." },
  { q: "How do test drives work?", a: "Pick a car, showroom, and slot. Our team confirms by email." },
];

export default async function Home() {
  const cars = await getCars();
  const hero = cars.slice(0, 3);
  const featured = cars.slice(0, 6);
  return (
    <>
      <section className="max-w-7xl mx-auto px-6">
        <HeroShowcase cars={hero} />
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight">Featured collection</h2>
          <Link href="/inventory" className="text-sm text-muted hover:text-ink">View all models ?</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((car) => (
            <Link key={car.slug} href={`/cars/${car.slug}`} className="group bg-surface rounded-3xl border border-line/70 p-3 shadow-card hover:shadow-soft transition">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-bg">
                <Image src={car.image_url} alt={`${car.brand} ${car.model}`} fill sizes="(max-width:640px) 100vw, 33vw" className="object-cover group-hover:scale-[1.03] transition duration-500" />
                <span className="absolute top-3 left-3 bg-surface/90 backdrop-blur text-xs px-3 py-1 rounded-full border border-line">{car.badge}</span>
              </div>
              <div className="p-4 pb-3 flex items-end justify-between">
                <div>
                  <p className="font-heading text-xl font-semibold">{car.model}</p>
                  <p className="text-sm text-muted">{car.year} ? {car.fuel}</p>
                </div>
                <p className="font-heading text-lg font-semibold">${car.price.toLocaleString()}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-surface border-y border-line/70">
        <div className="max-w-7xl mx-auto px-6 py-16 grid gap-8 md:grid-cols-3">
          {WHY.map((w) => (
            <div key={w.n}>
              <p className="text-sm text-muted">{w.n}</p>
              <h3 className="font-heading text-2xl font-semibold mt-2">{w.t}</h3>
              <p className="text-muted mt-2 leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-14">
        <p className="text-center text-xs uppercase tracking-[0.3em] text-muted mb-6">Marques in our showroom</p>
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 font-heading text-xl text-ink/35">
          <span>VELORA</span><span>AURELIA</span><span>NORDEN</span><span>LUMEN</span><span>STRATOS</span><span>VANTA</span>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight mb-8">What owners say</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.n} className="bg-surface rounded-3xl border border-line/70 p-6">
              <blockquote className="text-lg leading-relaxed">?{t.q}?</blockquote>
              <figcaption className="text-sm text-muted mt-4">? {t.n}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-2">
          <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight">Frequently asked questions</h2>
          <div className="space-y-3">
            {FAQS.map((f) => (
              <details key={f.q} className="bg-surface rounded-2xl border border-line/70 p-5">
                <summary className="cursor-pointer font-medium">{f.q}</summary>
                <p className="text-muted mt-2 text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-24">
        <div className="bg-ink text-white rounded-[2rem] px-8 py-14 md:px-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight">Ready to drive it home?</h2>
            <p className="text-white/70 mt-2">Book a test drive or reserve online ? takes less than a minute.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/test-drive" className="bg-white text-ink px-6 py-3 rounded-full font-medium hover:bg-white/90 transition">Book test drive</Link>
            <Link href="/inventory" className="border border-white/30 px-6 py-3 rounded-full hover:border-white transition">Browse models</Link>
          </div>
        </div>
      </section>
    </>
  );
}
