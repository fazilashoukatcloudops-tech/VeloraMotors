import Link from "next/link";
import { loadCars } from "@/lib/api";
import Hero from "@/components/Hero";
import CarCard from "@/components/CarCard";
export const dynamic = "force-dynamic";
const WHY = [
  { n:"01", t:"Curated inventory", d:"Thirty-six of the most coveted hypercars, supercars, and grand tourers on the road today." },
  { n:"02", t:"Immersive viewer", d:"Tilt, hover, and study every angle before you ever step into our showroom." },
  { n:"03", t:"Effortless ownership", d:"Reserve in under a minute. We handle everything from delivery to registration." },
];
const T = [
  { q:"The viewer sold me before the test drive did.", n:"Ayesha K., Karachi" },
  { q:"Booked a Chiron Pur Sport in thirty seconds. Delivered in three weeks.", n:"Daniyal R., Dubai" },
  { q:"Feels like a private collection, online.", n:"Sana M., London" },
];
export default async function Home(){
  const cars = await loadCars();
  const hero = cars.slice(0, 3);
  const featured = cars.slice(3, 9);
  return (
    <>
      <section className="max-w-7xl mx-auto px-5"><Hero cars={hero} /></section>
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <p className="eyebrow">Featured</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mt-2">Iconic marques</h2>
          </div>
          <Link href="/inventory" className="text-sm text-muted hover:text-ink transition nav-link">All 36 models</Link>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map(c => <CarCard key={c.slug} car={c} />)}
        </div>
      </section>
      <section className="border-y border-line bg-white">
        <div className="max-w-7xl mx-auto px-5 py-20 grid gap-10 md:grid-cols-3">
          {WHY.map(w => (
            <div key={w.n} className="fade-up">
              <p className="eyebrow">{w.n}</p>
              <h3 className="text-2xl font-semibold tracking-tight mt-3">{w.t}</h3>
              <p className="text-muted mt-3 leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 py-16 text-center">
        <p className="eyebrow mb-8">Marques in our showroom</p>
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-lg text-muted/60 font-medium tracking-wide">
          <span>BUGATTI</span><span>LAMBORGHINI</span><span>ROLLS-ROYCE</span><span>FERRARI</span><span>MCLAREN</span><span>PORSCHE</span><span>KOENIGSEGG</span><span>BENTLEY</span><span>ASTON MARTIN</span>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 py-20">
        <div className="max-w-xl mb-10">
          <p className="eyebrow">Owners</p>
          <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] mt-2">What owners say</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {T.map(t => (
            <figure key={t.n} className="card p-7">
              <blockquote className="text-lg leading-relaxed">&ldquo;{t.q}&rdquo;</blockquote>
              <figcaption className="text-sm text-muted mt-5">&mdash; {t.n}</figcaption>
            </figure>
          ))}
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-5 pb-24">
        <div className="bg-ink text-white rounded-[2.5rem] px-8 py-16 md:px-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-lg">
            <p className="text-xs uppercase tracking-[0.3em] text-white/60 mb-3">Private viewing</p>
            <h2 className="text-3xl md:text-4xl font-bold tracking-[-0.03em] leading-[1.1]">Ready to experience it in person?</h2>
            <p className="text-white/70 mt-3">Book a private test drive at your nearest showroom.</p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link href="/test-drive" className="btn bg-white text-ink hover:bg-white/90">Book test drive</Link>
            <Link href="/inventory" className="btn border border-white/30 text-white hover:border-white">Browse models</Link>
          </div>
        </div>
      </section>
    </>
  );
}
