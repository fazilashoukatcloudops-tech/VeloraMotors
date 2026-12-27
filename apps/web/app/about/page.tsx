import Link from "next/link";
export default function Page(){
  return (
    <section className="max-w-3xl mx-auto px-5 py-16">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">About</span>
      </nav>
      <p className="eyebrow">Our story</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2">About Velora</h1>
      <p className="text-muted leading-relaxed mt-6 text-lg">
        Velora is a private showroom for the world&rsquo;s most coveted automobiles. From Bugatti hypercars to Rolls-Royce flagships, we curate a collection that reflects a singular obsession: craftsmanship at its peak.
      </p>
      <p className="text-muted leading-relaxed mt-4">
        Our 3D showroom brings every detail to your screen &mdash; tilt, hover, and explore each model before booking a private viewing at one of our locations in Lahore, Karachi, or Islamabad.
      </p>
      <div className="grid gap-4 md:grid-cols-3 mt-12">
        <div className="card p-6">
          <p className="eyebrow">01</p>
          <h3 className="text-lg font-semibold tracking-tight mt-2">Curated</h3>
          <p className="text-sm text-muted mt-2">Only thirty-six marques make the collection. Each one, exceptional.</p>
        </div>
        <div className="card p-6">
          <p className="eyebrow">02</p>
          <h3 className="text-lg font-semibold tracking-tight mt-2">Immersive</h3>
          <p className="text-sm text-muted mt-2">Inspect every angle in the 3D viewer before you visit.</p>
        </div>
        <div className="card p-6">
          <p className="eyebrow">03</p>
          <h3 className="text-lg font-semibold tracking-tight mt-2">Effortless</h3>
          <p className="text-sm text-muted mt-2">Reserve online in under a minute. We handle the rest.</p>
        </div>
      </div>
    </section>
  );
}
