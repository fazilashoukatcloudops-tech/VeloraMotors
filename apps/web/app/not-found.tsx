import Link from "next/link";
export default function NF(){
  return (
    <section className="max-w-2xl mx-auto px-5 py-24 text-center">
      <p className="text-8xl font-bold text-neutral-200">404</p>
      <h1 className="text-3xl font-bold tracking-tight mt-4">Page not found</h1>
      <Link href="/" className="btn btn-primary mt-8">Back to home</Link>
    </section>
  );
}
