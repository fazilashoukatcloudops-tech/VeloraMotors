import Link from "next/link";
import { notFound } from "next/navigation";
import { getCar } from "@/lib/catalog";
import CarViewer from "@/components/CarViewer";
import CarActions from "@/components/CarActions";

export const dynamic = "force-dynamic";

export default async function CarDetailPage({ params }: { params: { slug: string } }) {
  const car = await getCar(params.slug);
  if (!car) notFound();

  return (
    <section className="max-w-7xl mx-auto px-6 py-10">
      <Link href="/inventory" className="text-sm text-muted hover:text-ink transition">? All models</Link>

      <div className="grid lg:grid-cols-12 gap-10 mt-6 items-start">
        <div className="lg:col-span-3 order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 border border-line bg-surface rounded-full px-4 py-1.5 text-xs text-ink/70">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> {car.badge}
          </span>
          <h1 className="font-heading text-4xl xl:text-5xl font-semibold tracking-tight mt-4 leading-[1.05]">{car.model}</h1>
          <p className="font-heading text-2xl text-ink/50 mt-1">{car.year}</p>
          <div className="mt-8">
            <p className="font-heading text-3xl font-semibold">${car.price.toLocaleString()}</p>
            <p className="text-sm text-muted mt-1">Starting MSRP ${car.msrp.toLocaleString()}</p>
          </div>
        </div>

        <div className="lg:col-span-6 order-1 lg:order-2">
          <CarViewer url={car.model_url} image={car.image_url} alt={`${car.brand} ${car.model}`} />
          <CarActions slug={car.slug} />
          <div className="mt-6 flex flex-wrap gap-3">
            {car.status === "available" ? (
              <>
                <Link href={`/test-drive?car=${car.slug}`} className="bg-ink text-white px-6 py-3 rounded-full font-medium hover:bg-ink/85 transition">Book test drive</Link>
                <Link href={`/reserve/${car.slug}`} className="border border-line bg-surface px-6 py-3 rounded-full hover:border-ink/40 transition">Reserve</Link>
              </>
            ) : (
              <span className="px-6 py-3 rounded-full bg-surface border border-line text-muted capitalize">{car.status}</span>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 order-3">
          <div className="bg-surface rounded-3xl border border-line/70 p-6 space-y-5 shadow-card">
            <SpecRow label="Seconds (0-60)" value={car.zeroToSixty} />
            <SpecRow label="RPM" value={car.rpm} />
            <SpecRow label="HP" value={car.hp} />
            <SpecRow label="Fuel" value={car.fuel} />
            <SpecRow label="Color" value={car.color} />
            <SpecRow label="Status" value={car.status} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SpecRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-baseline justify-between border-b border-line pb-4 last:border-0 last:pb-0">
      <span className="text-sm text-muted">{label}</span>
      <span className="font-heading text-lg font-semibold capitalize">{value}</span>
    </div>
  );
}
