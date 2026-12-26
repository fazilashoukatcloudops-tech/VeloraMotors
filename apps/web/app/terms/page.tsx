export default function TermsPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-6">Terms of service</h1>
      <p className="text-muted mb-4">By using this demo, you acknowledge:</p>
      <ul className="list-disc list-inside text-ink/80 space-y-2">
        <li>Velora is a portfolio demonstration, not a commercial car dealer.</li>
        <li>No real purchases, reservations, or payments are transacted.</li>
        <li>Content, images, and 3D models are used for demonstration only.</li>
        <li>Service availability is not guaranteed and may change at any time.</li>
      </ul>
    </section>
  );
}
