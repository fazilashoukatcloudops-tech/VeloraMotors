"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const input = "w-full bg-surface border border-line rounded-2xl px-5 py-3 outline-none focus:border-ink/40";
  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl md:text-5xl font-semibold tracking-tight">Contact</h1>
      <p className="text-muted mt-3 mb-8">Questions? Drop us a line. Demo only ? nothing is actually sent.</p>
      {sent ? (
        <div className="bg-surface border border-line/70 rounded-3xl p-8">
          <p className="font-medium">Thanks! We will get back to you soon.</p>
          <button onClick={() => setSent(false)} className="text-sm text-muted mt-3 underline underline-offset-4">Send another</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="bg-surface border border-line/70 rounded-3xl p-8 space-y-4">
          <input required placeholder="Your name" className={input} />
          <input required type="email" placeholder="Email" className={input} />
          <textarea required rows={4} placeholder="Message" className={input} />
          <button className="bg-ink text-white px-6 py-3 rounded-full font-medium hover:bg-ink/85 transition">Send message</button>
        </form>
      )}
    </section>
  );
}
