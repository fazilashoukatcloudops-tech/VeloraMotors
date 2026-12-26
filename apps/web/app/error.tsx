"use client";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24 text-center">
      <h1 className="font-heading text-3xl font-semibold tracking-tight">Something went wrong</h1>
      <p className="text-muted mt-2 text-sm">{error.message}</p>
      <div className="mt-8 flex gap-3 justify-center">
        <button onClick={reset} className="bg-ink text-white px-6 py-3 rounded-full font-medium">Try again</button>
        <Link href="/" className="border border-line px-6 py-3 rounded-full hover:border-ink/40">Home</Link>
      </div>
    </section>
  );
}
