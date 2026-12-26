export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-6">About VeloraMotors</h1>
      <p className="text-neutral-300 leading-relaxed">
        VeloraMotors is a luxury car showroom experience built as a portfolio-grade DevOps project.
        Browse curated cars in 3D, compare specs side by side, book a test drive, and reserve a car ?
        all backed by a production-style cloud architecture.
      </p>
      <p className="text-neutral-400 leading-relaxed mt-4">
        This is a demo. No real cars are sold, no real payments are charged, and every reservation uses
        mock data for demonstration.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="p-5 bg-card border border-neutral-800 rounded-lg">
          <h3 className="font-heading text-lg font-medium text-gold">Curated</h3>
          <p className="text-sm text-neutral-400 mt-1">Hand-picked luxury cars with full spec sheets.</p>
        </div>
        <div className="p-5 bg-card border border-neutral-800 rounded-lg">
          <h3 className="font-heading text-lg font-medium text-gold">Immersive</h3>
          <p className="text-sm text-neutral-400 mt-1">Rotate, zoom, and inspect every model in 3D.</p>
        </div>
        <div className="p-5 bg-card border border-neutral-800 rounded-lg">
          <h3 className="font-heading text-lg font-medium text-gold">Trusted</h3>
          <p className="text-sm text-neutral-400 mt-1">Transparent bookings with real-time status.</p>
        </div>
      </div>
    </section>
  );
}
