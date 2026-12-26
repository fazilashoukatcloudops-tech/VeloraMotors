"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <section className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-4">Contact</h1>
      <p className="text-neutral-400 mb-8">Questions? Drop us a line. (Demo only ? nothing is actually sent.)</p>
      {sent ? (
        <div className="p-6 bg-card border border-gold rounded-lg">
          <p className="text-gold">Thanks! We will get back to you soon.</p>
          <button onClick={() => setSent(false)} className="text-sm text-neutral-400 mt-3 underline">Send another</button>
        </div>
      ) : (
        <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
          <input required placeholder="Your name" className="w-full bg-card border border-neutral-800 rounded-lg px-4 py-3" />
          <input required type="email" placeholder="Email" className="w-full bg-card border border-neutral-800 rounded-lg px-4 py-3" />
          <textarea required rows={4} placeholder="Message" className="w-full bg-card border border-neutral-800 rounded-lg px-4 py-3" />
          <button className="bg-gold text-black font-medium px-6 py-3 rounded-lg">Send message</button>
        </form>
      )}
    </section>
  );
}
