export default function PrivacyPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-6">Privacy Policy</h1>
      <p className="text-neutral-400 mb-4">This is a demo project. No production user data is collected, stored, or sold.</p>
      <ul className="list-disc list-inside text-neutral-300 space-y-2">
        <li>Bookings and reservations use mock data only.</li>
        <li>No payment instruments are processed.</li>
        <li>Client-side demo state is stored in browser localStorage.</li>
        <li>Any real deployment will use Amazon Cognito for authentication.</li>
      </ul>
    </section>
  );
}
