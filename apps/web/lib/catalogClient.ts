"use client";
import { demoCars, normalizeCar, type Car } from "./demoCars";

const OVR_KEY = "velora_admin_cars";
type Overrides = { deleted: string[]; items: Car[] };

function readOvr(): Overrides {
  try {
    const raw = localStorage.getItem(OVR_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      return { deleted: d.deleted || [], items: d.items || [] };
    }
  } catch {}
  return { deleted: [], items: [] };
}
function writeOvr(o: Overrides) {
  try { localStorage.setItem(OVR_KEY, JSON.stringify(o)); } catch {}
}
function applyOverrides(list: Car[]): Car[] {
  const o = readOvr();
  const map = new Map(list.map((c) => [c.slug, c]));
  for (const s of o.deleted) map.delete(s);
  for (const it of o.items) map.set(it.slug, it);
  return Array.from(map.values());
}

export async function fetchCars(): Promise<Car[]> {
  let list: Car[] = demoCars;
  try {
    const r = await fetch("/api/cars");
    if (r.ok) {
      const d = await r.json();
      if (Array.isArray(d) && d.length) list = d.map(normalizeCar);
    }
  } catch {}
  return applyOverrides(list);
}

export async function fetchCar(slug: string): Promise<Car | null> {
  const list = await fetchCars();
  const found = list.find((c) => c.slug === slug);
  if (found) return found;
  try {
    const r = await fetch(`/api/cars/${slug}`);
    if (r.ok) {
      const d = await r.json();
      if (d && d.slug) return normalizeCar(d);
    }
  } catch {}
  return null;
}

export async function saveCar(car: Car, editing: boolean): Promise<{ mocked: boolean }> {
  try {
    const url = editing ? `/api/admin/cars/${car.slug}` : "/api/admin/cars";
    const r = await fetch(url, {
      method: editing ? "PUT" : "POST",
      headers: { "Content-Type": "application/json", "x-user-role": "admin" },
      body: JSON.stringify(car),
    });
    if (r.ok) return { mocked: false };
  } catch {}
  const o = readOvr();
  o.deleted = o.deleted.filter((s) => s !== car.slug);
  o.items = [...o.items.filter((c) => c.slug !== car.slug), car];
  writeOvr(o);
  return { mocked: true };
}

export async function deleteCar(slug: string): Promise<{ mocked: boolean }> {
  try {
    const r = await fetch(`/api/admin/cars/${slug}`, {
      method: "DELETE",
      headers: { "x-user-role": "admin" },
    });
    if (r.ok) return { mocked: false };
  } catch {}
  const o = readOvr();
  o.items = o.items.filter((c) => c.slug !== slug);
  if (!o.deleted.includes(slug)) o.deleted.push(slug);
  writeOvr(o);
  return { mocked: true };
}
