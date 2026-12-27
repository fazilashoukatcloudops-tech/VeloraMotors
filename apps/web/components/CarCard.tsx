import Link from "next/link";
import type { Car } from "@/lib/data";
export default function CarCard({ car, onRemove }: { car: Car; onRemove?: () => void }){
  return (
    <div className="card p-3 relative group">
      {onRemove && (
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(); }}
          className="absolute top-5 right-5 z-10 w-8 h-8 rounded-full bg-white border border-line flex items-center justify-center hover:border-ink hover:bg-ink hover:text-white transition text-base leading-none"
          aria-label="Remove"
          title="Remove"
        >
          &times;
        </button>
      )}
      <Link href={`/cars/${car.slug}`} className="block">
        <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black">
          <img src={car.image_url} alt={car.model} loading="lazy" className="absolute inset-0 w-full h-full object-cover mono transition-transform duration-700 group-hover:scale-[1.05]" />
          <span className="absolute top-3 left-3 bg-white/95 text-xs px-3 py-1 rounded-full border border-line">{car.badge}</span>
        </div>
        <div className="p-4 pb-2 flex items-end justify-between">
          <div>
            <p className="text-lg font-semibold tracking-tight">{car.model}</p>
            <p className="text-sm text-muted">{car.brand} &middot; {car.year}</p>
          </div>
          <p className="text-lg font-semibold tracking-tight">${car.price.toLocaleString()}</p>
        </div>
      </Link>
    </div>
  );
}
