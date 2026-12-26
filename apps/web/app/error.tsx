"use client";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24 text-center">
      <h1 className="font-heading text-3xl font-semibold">Something went wrong</h1>
      <p className="text-neutral-400 mt-2 text-sm">{error.message}</p>
      <div className="mt-8 flex gap-3 justify-center">
        <button onClick={reset} className="bg-gold text-black font-medium px-6 py-3 rounded-lg">Try again</button>
        <Link href="/" className="border border-neutral-700 px-6 py-3 rounded-lg hover:border-gold transition">Home</Link>
      </div>
    </section>
  );
}
