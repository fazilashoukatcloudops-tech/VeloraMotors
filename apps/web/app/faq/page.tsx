import Link from "next/link";
const F = [
  { q:"How do test drives work?", a:"Pick a car, choose a showroom and time slot, and our team confirms by email within an hour." },
  { q:"What does a reservation include?", a:"A fully refundable deposit secures the car for you. Delivery is arranged within two to four weeks." },
  { q:"Do you ship internationally?", a:"Yes, we ship to most countries. Contact our team for a shipping quote on your model." },
  { q:"Can I trade in my current car?", a:"Trade-ins are accepted. Our team will value your vehicle during the purchase process." },
  { q:"Is financing available?", a:"Yes, we work with leading lenders. Financing is available on most models." },
  { q:"Can I cancel a reservation?", a:"Reservations can be cancelled up to 7 days before delivery for a full refund." },
];
export default function Page(){
  return (
    <section className="max-w-3xl mx-auto px-5 py-16">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">FAQ</span>
      </nav>
      <p className="eyebrow">Help</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2 mb-8">Frequently asked questions</h1>
      <div className="space-y-3">
        {F.map(f=> (
          <details key={f.q} className="card p-5">
            <summary className="cursor-pointer font-medium">{f.q}</summary>
            <p className="text-sm text-muted mt-3 leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
