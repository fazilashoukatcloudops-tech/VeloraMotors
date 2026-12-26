export type Car = {
  id: number;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  fuel: string;
  color: string;
  status: string;
  image_url: string;
  model_url: string | null;
  zeroToSixty: string;
  rpm: string;
  hp: string;
  msrp: number;
  badge: string;
  created_at?: string;
};

const U = "https://images.unsplash.com/photo-";

export const demoCars: Car[] = [
  {
    id: 1, slug: "aurora-s1", brand: "Velora", model: "Aurora S1", year: 2025,
    price: 56000, msrp: 46020, fuel: "Electric", color: "Graphite", status: "available",
    badge: "Electric", zeroToSixty: "3.2", rpm: "12,000", hp: "650",
    image_url: U + "1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
  {
    id: 2, slug: "stratos-gt", brand: "Velora", model: "Stratos GT", year: 2025,
    price: 125000, msrp: 118000, fuel: "Hybrid", color: "Champagne", status: "available",
    badge: "Hybrid", zeroToSixty: "2.9", rpm: "9,500", hp: "720",
    image_url: U + "1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
  {
    id: 3, slug: "lumen-x", brand: "Velora", model: "Lumen X", year: 2024,
    price: 95000, msrp: 91000, fuel: "Electric", color: "Silver", status: "available",
    badge: "Electric", zeroToSixty: "3.8", rpm: "11,000", hp: "540",
    image_url: U + "1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
  {
    id: 4, slug: "noctis-r", brand: "Velora", model: "Noctis R", year: 2025,
    price: 148000, msrp: 142000, fuel: "Petrol", color: "Rosso", status: "available",
    badge: "Performance", zeroToSixty: "2.7", rpm: "8,800", hp: "780",
    image_url: U + "1583121274602-3e2820c69888?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
  {
    id: 5, slug: "solace-ev", brand: "Velora", model: "Solace EV", year: 2024,
    price: 62000, msrp: 59000, fuel: "Electric", color: "Pearl", status: "available",
    badge: "Electric", zeroToSixty: "4.6", rpm: "10,500", hp: "410",
    image_url: U + "1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
  {
    id: 6, slug: "vanta-coupe", brand: "Velora", model: "Vanta Coupe", year: 2025,
    price: 89000, msrp: 85000, fuel: "Hybrid", color: "Obsidian", status: "available",
    badge: "Hybrid", zeroToSixty: "3.5", rpm: "9,000", hp: "590",
    image_url: U + "1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80", model_url: null,
  },
];

export function normalizeCar(raw: any): Car {
  const demo = demoCars.find((d) => d.slug === raw?.slug);
  return {
    id: raw?.id ?? demo?.id ?? Date.now(),
    slug: raw?.slug ?? demo?.slug ?? "",
    brand: raw?.brand ?? demo?.brand ?? "Velora",
    model: raw?.model ?? demo?.model ?? "Untitled",
    year: Number(raw?.year ?? demo?.year ?? 2025),
    price: Number(raw?.price ?? demo?.price ?? 0),
    fuel: raw?.fuel ?? demo?.fuel ?? "Electric",
    color: raw?.color ?? demo?.color ?? "?",
    status: raw?.status ?? demo?.status ?? "available",
    image_url: raw?.image_url ?? demo?.image_url ?? "",
    model_url: raw?.model_url ?? demo?.model_url ?? null,
    zeroToSixty: raw?.zeroToSixty ?? demo?.zeroToSixty ?? "?",
    rpm: raw?.rpm ?? demo?.rpm ?? "?",
    hp: raw?.hp ?? demo?.hp ?? "?",
    msrp: Number(raw?.msrp ?? demo?.msrp ?? raw?.price ?? demo?.price ?? 0),
    badge: raw?.badge ?? demo?.badge ?? "Electric",
    created_at: raw?.created_at ?? demo?.created_at,
  };
}
