export default function TermsPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-6">Terms of Service</h1>
      <p className="text-neutral-400 mb-4">By using this demo, you acknowledge:</p>
      <ul className="list-disc list-inside text-neutral-300 space-y-2">
        <li>VeloraMotors is a portfolio demonstration, not a commercial car dealer.</li>
        <li>No real purchases, reservations, or payments are transacted.</li>
        <li>Content, images, and 3D models are used for demonstration only.</li>
        <li>Service availability is not guaranteed and may change at any time.</li>
      </ul>
    </section>
  );
}
