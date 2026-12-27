"use client";
import { useState } from "react";
import Link from "next/link";
export default function Page(){
  const [s, setS] = useState(false);
  return (
    <section className="max-w-2xl mx-auto px-5 py-16">
      <nav className="flex items-center gap-2 text-xs text-muted mb-8">
        <Link href="/" className="hover:text-ink transition">Home</Link><span>/</span><span className="text-ink">Contact</span>
      </nav>
      <p className="eyebrow">Get in touch</p>
      <h1 className="text-4xl md:text-5xl font-bold tracking-[-0.03em] mt-2 mb-3">Contact us</h1>
      <p className="text-muted mb-8">Our team typically responds within one business day.</p>
      {s ? (
        <div className="card p-8">
          <p className="font-medium">Thanks &mdash; we&rsquo;ve received your message.</p>
          <p className="text-muted text-sm mt-2">A member of our team will be in touch shortly.</p>
          <button onClick={()=>setS(false)} className="btn btn-ghost mt-5">Send another</button>
        </div>
      ) : (
        <form onSubmit={e=>{e.preventDefault(); setS(true);}} className="card p-8 space-y-4">
          <div>
            <label className="block text-xs text-muted uppercase tracking-wider mb-2">Name</label>
            <input required placeholder="Your full name" className="input" />
          </div>
          <div>
            <label className="block text-xs text-muted uppercase tracking-wider mb-2">Email</label>
            <input required type="email" placeholder="you@example.com" className="input" />
          </div>
          <div>
            <label className="block text-xs text-muted uppercase tracking-wider mb-2">Message</label>
            <textarea required rows={5} placeholder="How can we help?" className="input" />
          </div>
          <button className="btn btn-primary">Send message</button>
        </form>
      )}
    </section>
  );
}
