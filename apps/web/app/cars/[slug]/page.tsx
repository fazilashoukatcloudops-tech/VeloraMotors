import Link from "next/link";
import CarViewer from "@/components/CarViewer";
import CarActions from "@/components/CarActions";

export const dynamic = "force-dynamic";

export default async function CarDetailPage({ params }: { params: { slug: string } }) {
  const base = process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001";
  const res = await fetch(`${base}/api/cars/${params.slug}`, { cache: "no-store" });
  if (!res.ok) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="font-heading text-3xl font-semibold">Car not found</h1>
        <Link href="/inventory" className="text-gold mt-4 inline-block">? Back to inventory</Link>
      </section>
    );
  }
  const car = await res.json();
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <Link href="/inventory" className="text-sm text-neutral-400 hover:text-gold">? Back to inventory</Link>
      <div className="mt-6 grid md:grid-cols-2 gap-8 items-start">
        <CarViewer url={car.model_url} />
        <div>
          <p className="text-xs text-neutral-500">{car.year}</p>
          <h1 className="font-heading text-4xl font-semibold mt-1">{car.brand} {car.model}</h1>
          <p className="text-gold text-2xl mt-4">${Number(car.price).toLocaleString()}</p>
          <dl className="mt-8 grid grid-cols-2 gap-3 text-sm">
            <div><dt className="text-neutral-500">Fuel</dt><dd>{car.fuel || "?"}</dd></div>
            <div><dt className="text-neutral-500">Color</dt><dd>{car.color || "?"}</dd></div>
            <div><dt className="text-neutral-500">Status</dt><dd className="capitalize">{car.status}</dd></div>
            <div><dt className="text-neutral-500">Slug</dt><dd className="font-mono text-xs">{car.slug}</dd></div>
          </dl>
          <CarActions slug={car.slug} />
          <div className="mt-8 flex gap-4">
            <Link href="/test-drive" className="bg-gold text-black font-medium px-6 py-3 rounded-lg hover:opacity-90 transition">Book Test Drive</Link>
            <Link href={`/reserve/${car.slug}`} className="border border-neutral-700 px-6 py-3 rounded-lg hover:border-gold transition">Reserve</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
