const FAQ = [
  { q: "Is VeloraMotors a real store?", a: "No. It is a portfolio demo. No real cars are sold and no real payments are taken." },
  { q: "How does the 3D viewer work?", a: "Models are loaded with React Three Fiber and drei. You can rotate and zoom freely." },
  { q: "What happens when I reserve a car?", a: "The car status is set to reserved inside a database transaction and a reference is issued. Payment is mocked." },
  { q: "Can I cancel a test drive?", a: "Yes, from My Account. Admin approvals are also part of the workflow." },
  { q: "Is my data safe?", a: "Authentication will use Amazon Cognito in the deployed version. Locally, a demo user ID is stored in the browser." },
];

export default function FAQPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-8">Frequently Asked Questions</h1>
      <div className="space-y-4">
        {FAQ.map((item, i) => (
          <details key={i} className="p-4 bg-card border border-neutral-800 rounded-lg group">
            <summary className="cursor-pointer font-medium">{item.q}</summary>
            <p className="text-sm text-neutral-400 mt-2">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
