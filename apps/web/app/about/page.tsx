export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">About Velora</h1>
      <p className="text-muted leading-relaxed mt-6">
        Velora is a luxury car showroom experience built as a portfolio-grade DevOps project.
        Browse curated cars in 3D, compare specs side by side, book a test drive, and reserve a car ?
        all backed by a production-style cloud architecture.
      </p>
      <p className="text-muted leading-relaxed mt-4">
        This is a demo. No real cars are sold, no real payments are charged, and every reservation
        uses mock data for demonstration.
      </p>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <div className="p-6 bg-surface border border-line/70 rounded-3xl">
          <h3 className="font-heading text-lg font-semibold">Curated</h3>
          <p className="text-sm text-muted mt-1">Hand-picked cars with full spec sheets.</p>
        </div>
        <div className="p-6 bg-surface border border-line/70 rounded-3xl">
          <h3 className="font-heading text-lg font-semibold">Immersive</h3>
          <p className="text-sm text-muted mt-1">Rotate, zoom, and inspect every model in 3D.</p>
        </div>
        <div className="p-6 bg-surface border border-line/70 rounded-3xl">
          <h3 className="font-heading text-lg font-semibold">Transparent</h3>
          <p className="text-sm text-muted mt-1">Clear bookings with real-time status.</p>
        </div>
      </div>
    </section>
  );
}
