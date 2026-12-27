"use client";
import Link from "next/link";
export default function Err({ error, reset }: { error: Error; reset: () => void }){
  return (
    <section className="max-w-2xl mx-auto px-5 py-24 text-center">
      <h1 className="text-3xl font-bold tracking-tight">Something went wrong</h1>
      <p className="text-neutral-500 mt-2 text-sm">{error.message}</p>
      <div className="mt-8 flex gap-3 justify-center">
        <button onClick={reset} className="btn btn-primary">Try again</button>
        <Link href="/" className="btn btn-ghost">Home</Link>
      </div>
    </section>
  );
}
