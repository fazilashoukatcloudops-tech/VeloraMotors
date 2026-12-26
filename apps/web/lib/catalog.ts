import { demoCars, normalizeCar, type Car } from "./demoCars";

export type { Car };

const base = () => process.env.CATALOG_API_INTERNAL_URL || "http://localhost:3001";

export async function getCars(): Promise<Car[]> {
  try {
    const res = await fetch(`${base()}/api/cars`, { cache: "no-store" });
    if (!res.ok) throw new Error("bad status");
    const data = await res.json();
    if (Array.isArray(data) && data.length) return data.map(normalizeCar);
  } catch {}
  return demoCars;
}

export async function getCar(slug: string): Promise<Car | null> {
  try {
    const res = await fetch(`${base()}/api/cars/${slug}`, { cache: "no-store" });
    if (!res.ok) throw new Error("bad status");
    const data = await res.json();
    if (data && data.slug) return normalizeCar(data);
  } catch {}
  return demoCars.find((c) => c.slug === slug) ?? null;
}
