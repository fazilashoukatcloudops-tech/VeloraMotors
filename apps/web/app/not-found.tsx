import Link from "next/link";

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-6 py-24 text-center">
      <p className="text-8xl font-heading font-semibold text-ink/15">404</p>
      <h1 className="font-heading text-3xl font-semibold tracking-tight mt-4">Page not found</h1>
      <p className="text-muted mt-2">The page you are looking for does not exist.</p>
      <Link href="/" className="inline-block mt-8 bg-ink text-white px-6 py-3 rounded-full font-medium">Back to home</Link>
    </section>
  );
}
