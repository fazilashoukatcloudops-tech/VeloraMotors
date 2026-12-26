const FAQ = [
  { q: "Is Velora a real store?", a: "No. It is a portfolio demo. No real cars are sold and no real payments are taken." },
  { q: "How does the 3D viewer work?", a: "Models are loaded with React Three Fiber and drei. You can rotate and zoom freely." },
  { q: "What happens when I reserve a car?", a: "The car is marked reserved inside a database transaction and a reference is issued. Payment is mocked." },
  { q: "Can I cancel a test drive?", a: "Yes, from My Account. Admin approvals are also part of the workflow." },
  { q: "Is my data safe?", a: "Authentication uses Amazon Cognito in the deployed version. Locally, a demo user ID lives in the browser." },
];

export default function FAQPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight mb-8">Frequently asked questions</h1>
      <div className="space-y-3">
        {FAQ.map((item) => (
          <details key={item.q} className="bg-surface border border-line/70 rounded-2xl p-5">
            <summary className="cursor-pointer font-medium">{item.q}</summary>
            <p className="text-sm text-muted mt-2 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
