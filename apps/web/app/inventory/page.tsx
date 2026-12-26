import Link from "next/link";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function InventoryPage() {
  const base = process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001";
  let cars: any[] = [];
  let error: string | null = null;
  try {
    const res = await fetch(`${base}/api/cars`, { cache: "no-store" });
    if (!res.ok) throw new Error(`Catalog API ${res.status}`);
    cars = await res.json();
  } catch (e: any) { error = e.message; }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-8">Inventory</h1>
      {error && (<div className="rounded-lg border border-red-800 bg-red-950/40 p-4 text-red-300 text-sm mb-6">{error}</div>)}
      {!error && cars.length === 0 && (<p className="text-neutral-400">No cars available yet.</p>)}
      <div className="grid gap-6 md:grid-cols-3">
        {cars.map((car) => (
          <Link key={car.id} href={`/cars/${car.slug}`} className="group block rounded-xl overflow-hidden bg-card border border-neutral-800 hover:border-gold transition">
            <div className="aspect-video bg-neutral-900 overflow-hidden relative">
              {car.image_url ? (
                <Image src={car.image_url} alt={`${car.brand} ${car.model}`} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition" />
              ) : (<div className="h-full w-full flex items-center justify-center text-neutral-600 text-sm">No image</div>)}
            </div>
            <div className="p-4">
              <p className="text-xs text-neutral-500">{car.year}</p>
              <h3 className="font-heading text-lg font-medium">{car.brand} {car.model}</h3>
              <p className="text-gold mt-1">${Number(car.price).toLocaleString()}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
