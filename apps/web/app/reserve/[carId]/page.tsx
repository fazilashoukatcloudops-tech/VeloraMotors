"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { fetchCar } from "@/lib/catalogClient";
import { submitReservation } from "@/lib/booking";
import type { Car } from "@/lib/demoCars";

const friendly = (m: string) =>
  (({ car_not_found: "Car not found.", car_not_available: "This car is no longer available.", unauthenticated: "Please log in again.", missing_fields: "Enter a token amount." } as Record<string, string>)[m] || m);

export default function ReservePage({ params }: { params: { carId: string } }) {
  const router = useRouter();
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [car, setCar] = useState<Car | null>(null);
  const [carLoaded, setCarLoaded] = useState(false);
  const [token, setToken] = useState("5000");
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    setUser(localStorage.getItem("velora_user"));
    fetchCar(params.carId).then((c) => { setCar(c); setCarLoaded(true); });
  }, [params.carId]);

  if (user === undefined || !carLoaded) return <section className="max-w-2xl mx-auto px-6 py-16"><p className="text-muted">Loading...</p></section>;

  if (user === null) return (
    <section className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Reserve</h1>
      <p className="text-muted mt-3">Please log in to reserve a car.</p>
      <Link href="/login" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Log in</Link>
    </section>
  );

  if (!car) return (
    <section className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Car not found</h1>
      <Link href="/inventory" className="inline-block mt-6 underline underline-offset-4">Back to models</Link>
    </section>
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading"); setError("");
    try {
      const { item } = await submitReservation(user as string, car!.slug, Number(token));
      try { localStorage.setItem("velora_last_order", JSON.stringify(item)); } catch {}
      router.push(`/order/${item.id}`);
    } catch (e: any) {
      setStatus("error");
      setError(friendly(e.message || "Something went wrong"));
    }
  }

  const input = "w-full bg-surface border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40";

  return (
    <section className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Reserve</h1>
      <p className="text-sm text-muted mt-2 mb-8">Signed in as <span className="text-ink font-medium">{user}</span></p>

      <div className="bg-surface border border-line/70 rounded-3xl p-7 mb-6 shadow-card">
        <p className="text-xs text-muted">{car.year} ? {car.fuel}</p>
        <h2 className="font-heading text-3xl font-semibold mt-1">{car.brand} {car.model}</h2>
        <p className="font-heading text-2xl mt-3">${car.price.toLocaleString()}</p>
        <p className="text-sm text-muted mt-2">Status: <span className="capitalize">{car.status}</span></p>
      </div>

      <form onSubmit={submit} className="bg-surface border border-line/70 rounded-3xl p-7 space-y-5 shadow-card">
        <div>
          <label className="block text-sm text-muted mb-2">Token amount (mock payment)</label>
          <input type="number" min="100" value={token} onChange={(e) => setToken(e.target.value)} className={input} />
        </div>
        <p className="text-xs text-muted">Demo only ? no real charge. Reservation is locked via a DB transaction when the API is live.</p>
        <button
          disabled={status === "loading" || car.status !== "available"}
          className="w-full bg-ink text-white rounded-full py-3.5 font-medium hover:bg-ink/85 transition disabled:opacity-50"
        >
          {status === "loading" ? "Processing..." : `Pay $${Number(token || 0).toLocaleString()} & reserve`}
        </button>
        {error && <p className="text-red-600 text-sm">{error}</p>}
        {car.status !== "available" && <p className="text-amber-600 text-sm">This car is already {car.status}.</p>}
      </form>
    </section>
  );
}
