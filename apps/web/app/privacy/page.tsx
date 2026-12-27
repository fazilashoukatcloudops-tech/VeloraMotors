import Link from "next/link";
export default function Page(){
  return (
    <section className="max-w-3xl mx-auto px-5 py-16">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Privacy</span>
      </nav>
      <p className="eyebrow">Legal</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2 mb-8">Privacy policy</h1>
      <div className="space-y-4 text-muted leading-relaxed">
        <p>We respect your privacy. This policy explains what we collect and how we use it.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">What we collect</h2>
        <p>Account details you provide (name, email), booking history, and reservation records. Payment details are handled by our payment processor and never stored on our servers.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">How we use it</h2>
        <p>To confirm bookings, arrange deliveries, and contact you about your orders. We do not sell your data to third parties.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Your rights</h2>
        <p>You can request access, correction, or deletion of your personal data at any time by contacting us.</p>
        <h2 className="text-xl font-semibold text-ink mt-8">Cookies</h2>
        <p>We use browser storage to remember your saved cars and session. No third-party tracking is used.</p>
      </div>
    </section>
  );
}
