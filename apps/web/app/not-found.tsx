import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24 text-center">
      <p className="text-7xl font-heading font-semibold text-gold">404</p>
      <h1 className="font-heading text-3xl font-semibold mt-4">Page not found</h1>
      <p className="text-neutral-400 mt-2">The page you are looking for does not exist.</p>
      <Link href="/" className="inline-block mt-8 bg-gold text-black font-medium px-6 py-3 rounded-lg">Back to Home</Link>
    </section>
  );
}
