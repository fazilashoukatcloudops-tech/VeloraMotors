import Link from "next/link";
export default function Page(){
  return (
    <section className="max-w-3xl mx-auto px-5 py-16">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Terms</span>
      </nav>
      <p className="eyebrow">Legal</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2 mb-8">Terms of service</h1>
      <div className="space-y-4 text-muted leading-relaxed">
        <p>By using Velora&rsquo;s services, you agree to these terms.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Bookings and reservations</h2>
        <p>Reservations require a refundable deposit. Your car is held from the moment the deposit is received. Cancellations made at least 7 days before delivery are fully refundable.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Pricing</h2>
        <p>All prices shown are in USD and exclude local taxes and registration fees. Final pricing will be confirmed in your purchase agreement.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Delivery</h2>
        <p>Delivery is arranged to your registered address. We work with bonded carriers for international deliveries.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Content</h2>
        <p>Images and specifications are provided for informational purposes. Minor differences from actual vehicles may exist.</p>
      </div>
    </section>
  );
}
