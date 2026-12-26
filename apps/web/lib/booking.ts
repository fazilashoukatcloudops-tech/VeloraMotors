"use client";
import { fetchCar, saveCar } from "./catalogClient";

const KEY = "velora_mock_bookings";
export type BookingData = { test_drives: any[]; reservations: any[] };

function read(): BookingData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const d = JSON.parse(raw);
      return { test_drives: d.test_drives || [], reservations: d.reservations || [] };
    }
  } catch {}
  return { test_drives: [], reservations: [] };
}
function write(d: BookingData) {
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch {}
}

function isNetworkError(msg: string) {
  return /fetch|network|load failed|failed to fetch/i.test(msg);
}

export async function submitTestDrive(userId: string, payload: { car_slug: string; showroom: string; slot: string }) {
  try {
    const r = await fetch("/api/bookings/test-drives", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": userId },
      body: JSON.stringify(payload),
    });
    if (r.ok) return { item: await r.json(), mocked: false };
    const d = await r.json().catch(() => ({}));
    if (r.status === 400 || r.status === 401 || r.status === 409) {
      throw new Error(d.error || `request_failed_${r.status}`);
    }
  } catch (e: any) {
    if (e && e.message && !isNetworkError(e.message)) throw e;
  }
  const data = read();
  const item = { id: Date.now(), user_id: userId, ...payload, status: "pending", created_at: new Date().toISOString() };
  data.test_drives.unshift(item);
  write(data);
  return { item, mocked: true };
}

export async function submitReservation(userId: string, car_slug: string, token_amount: number) {
  try {
    const r = await fetch("/api/bookings/reservations", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-user-id": userId },
      body: JSON.stringify({ car_slug, token_amount }),
    });
    if (r.ok) return { item: await r.json(), mocked: false };
    const d = await r.json().catch(() => ({}));
    if (r.status === 400 || r.status === 401 || r.status === 404 || r.status === 409) {
      throw new Error(d.error || `request_failed_${r.status}`);
    }
  } catch (e: any) {
    if (e && e.message && !isNetworkError(e.message)) throw e;
  }
  const car = await fetchCar(car_slug);
  if (!car) throw new Error("car_not_found");
  if (car.status !== "available") throw new Error("car_not_available");
  await saveCar({ ...car, status: "reserved" }, true);
  const reference = "VEL-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const item = {
    id: Date.now(), user_id: userId, car_slug,
    token_amount: Number(token_amount), status: "reserved", reference,
    created_at: new Date().toISOString(),
  };
  const data = read();
  data.reservations.unshift(item);
  write(data);
  return { item, mocked: true };
}

export async function getMyBookings(userId: string) {
  try {
    const r = await fetch("/api/bookings/me", { headers: { "x-user-id": userId } });
    if (r.ok) return await r.json();
  } catch {}
  const d = read();
  return {
    test_drives: d.test_drives.filter((t) => t.user_id === userId),
    reservations: d.reservations.filter((x) => x.user_id === userId),
  };
}

export async function adminGetBookings(): Promise<{ test_drives: any[]; reservations: any[]; mocked: boolean }> {
  try {
    const r = await fetch("/api/admin/bookings", { headers: { "x-user-role": "admin" } });
    if (r.ok) {
      const d = await r.json();
      return { test_drives: d.test_drives || [], reservations: d.reservations || [], mocked: false };
    }
  } catch {}
  return { ...read(), mocked: true };
}

export async function adminAction(kind: "test-drive" | "reservation", id: number | string, action: "approve" | "reject" | "cancel"): Promise<{ mocked: boolean }> {
  const path = kind === "test-drive"
    ? `/api/admin/test-drives/${id}/${action}`
    : `/api/admin/reservations/${id}/${action}`;
  try {
    const r = await fetch(path, { method: "POST", headers: { "x-user-role": "admin" } });
    if (r.ok) return { mocked: false };
  } catch {}
  const d = read();
  if (kind === "test-drive") {
    const status = action === "approve" ? "approved" : "rejected";
    d.test_drives = d.test_drives.map((t) => (String(t.id) === String(id) ? { ...t, status } : t));
  } else {
    const status = action === "cancel" ? "cancelled" : "confirmed";
    const target = d.reservations.find((x) => String(x.id) === String(id));
    d.reservations = d.reservations.map((r) => (String(r.id) === String(id) ? { ...r, status } : r));
    if (action === "cancel" && target) {
      try {
        const car = await fetchCar(target.car_slug);
        if (car) await saveCar({ ...car, status: "available" }, true);
      } catch {}
    }
  }
  write(d);
  return { mocked: true };
}
