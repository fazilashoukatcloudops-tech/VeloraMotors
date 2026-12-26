"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { fetchCars } from "@/lib/catalogClient";
import { submitTestDrive } from "@/lib/booking";
import type { Car } from "@/lib/demoCars";

const SHOWROOMS = ["Lahore", "Karachi", "Islamabad"];

export default function TestDrivePage() {
  const [user, setUser] = useState<string | null | undefined>(undefined);
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState({ car_slug: "", showroom: "Lahore", slot: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    setUser(localStorage.getItem("velora_user"));
    const pre = new URLSearchParams(window.location.search).get("car");
    fetchCars().then((list) => {
      setCars(list);
      if (pre && list.some((c) => c.slug === pre)) setForm((f) => ({ ...f, car_slug: pre }));
    });
  }, []);

  if (user === undefined) return <section className="max-w-2xl mx-auto px-6 py-16"><p className="text-muted">Loading...</p></section>;

  if (user === null) return (
    <section className="max-w-2xl mx-auto px-6 py-20 text-center">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Test drive</h1>
      <p className="text-muted mt-3">Please log in to book a test drive.</p>
      <Link href="/login" className="inline-block mt-6 bg-ink text-white px-6 py-3 rounded-full font-medium">Log in</Link>
    </section>
  );

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.car_slug || !form.slot) { setStatus("error"); setMessage("Please choose a car and a slot."); return; }
    setStatus("loading"); setMessage("");
    try {
      const { item, mocked } = await submitTestDrive(user as string, {
        car_slug: form.car_slug,
        showroom: form.showroom,
        slot: new Date(form.slot).toISOString(),
      });
      setStatus("ok");
      setMessage(`Booking #${item.id} is pending.` + (mocked ? " (Demo mode: saved locally.)" : ""));
      setForm({ car_slug: "", showroom: "Lahore", slot: "" });
    } catch (e: any) {
      setStatus("error");
      const map: Record<string, string> = {
        slot_taken: "That slot is already booked. Pick another.",
        unauthenticated: "Please log in again.",
        missing_fields: "Please fill all fields.",
      };
      setMessage(map[e.message] || e.message || "Something went wrong");
    }
  }

  const input = "w-full bg-surface border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40";

  return (
    <section className="max-w-2xl mx-auto px-6 py-14">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Book a test drive</h1>
      <p className="text-sm text-muted mt-2 mb-8">Signed in as <span className="text-ink font-medium">{user}</span></p>

      <form onSubmit={submit} className="bg-surface border border-line/70 rounded-3xl p-8 space-y-5 shadow-card">
        <div>
          <label className="block text-sm text-muted mb-2">Car</label>
          <select value={form.car_slug} onChange={(e) => setForm({ ...form, car_slug: e.target.value })} className={input}>
            <option value="">Select a model</option>
            {cars.map((c) => (<option key={c.slug} value={c.slug}>{c.model} ? {c.year}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-muted mb-2">Showroom</label>
          <select value={form.showroom} onChange={(e) => setForm({ ...form, showroom: e.target.value })} className={input}>
            {SHOWROOMS.map((s) => (<option key={s} value={s}>{s}</option>))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-muted mb-2">Date &amp; time</label>
          <input type="datetime-local" value={form.slot} onChange={(e) => setForm({ ...form, slot: e.target.value })} className={input} />
        </div>
        <button disabled={status === "loading"} className="w-full bg-ink text-white rounded-full py-3.5 font-medium hover:bg-ink/85 transition disabled:opacity-50">
          {status === "loading" ? "Submitting..." : "Book test drive"}
        </button>
        {message && <p className={status === "error" ? "text-red-600 text-sm" : "text-emerald-700 text-sm"}>{message}</p>}
      </form>

      {status === "ok" && (
        <Link href="/account" className="inline-block mt-5 text-sm underline underline-offset-4">See my bookings ?</Link>
      )}
    </section>
  );
}
