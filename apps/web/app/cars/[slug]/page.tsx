import Link from "next/link";
import { notFound } from "next/navigation";
import { loadCar } from "@/lib/api";
import CarViewer from "@/components/CarViewer";
import CarActions from "@/components/CarActions";
export const dynamic = "force-dynamic";
export default async function CarPage({ params }: { params: { slug: string } }){
  const car = await loadCar(params.slug);
  if(!car) notFound();
  return (
    <section className="max-w-7xl mx-auto px-5 py-8">
      <Link href="/inventory" className="text-sm text-neutral-500 hover:text-black">Back to models</Link>
      <div className="grid lg:grid-cols-12 gap-10 mt-6 items-start">
        <div className="lg:col-span-3 order-2 lg:order-1 fade-up">
          <span className="inline-flex items-center gap-2 border border-neutral-300 rounded-full px-3 py-1 text-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-black"></span> {car.badge}
          </span>
          <h1 className="text-4xl xl:text-5xl font-bold tracking-tight mt-4 leading-[1.05]">{car.model}</h1>
          <p className="text-2xl text-neutral-400 mt-1">{car.year}</p>
          <div className="mt-8">
            <p className="text-3xl font-semibold">${car.price.toLocaleString()}</p>
            <p className="text-sm text-neutral-500 mt-1">MSRP ${car.msrp.toLocaleString()}</p>
          </div>
        </div>
        <div className="lg:col-span-6 order-1 lg:order-2">
          <CarViewer image={car.image_url} alt={`${car.brand} ${car.model}`} />
          <CarActions slug={car.slug} />
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href={`/test-drive?car=${car.slug}`} className="btn btn-primary">Book test drive</Link>
            <Link href={`/reserve/${car.slug}`} className="btn btn-ghost">Reserve</Link>
          </div>
        </div>
        <div className="lg:col-span-3 order-3">
          <div className="card p-6 space-y-4">
            <Spec label="Seconds (0-60)" v={car.zeroToSixty} />
            <Spec label="RPM" v={car.rpm} />
            <Spec label="HP" v={car.hp} />
            <Spec label="Fuel" v={car.fuel} />
            <Spec label="Color" v={car.color} />
          </div>
        </div>
      </div>
    </section>
  );
}
function Spec({ label, v }: { label:string; v:string }){
  return (
    <div className="flex items-baseline justify-between border-b border-neutral-200 pb-3 last:border-0 last:pb-0">
      <span className="text-sm text-neutral-500">{label}</span>
      <span className="text-lg font-semibold capitalize">{v}</span>
    </div>
  );
}
