"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function CarActions({ slug }: { slug: string }) {
  const [inWishlist, setInWishlist] = useState(false);
  const [inCompare, setInCompare] = useState(false);
  const [compareCount, setCompareCount] = useState(0);

  useEffect(() => {
    const w: string[] = JSON.parse(localStorage.getItem("velora_wishlist") || "[]");
    const c: string[] = JSON.parse(localStorage.getItem("velora_compare") || "[]");
    setInWishlist(w.includes(slug));
    setInCompare(c.includes(slug));
    setCompareCount(c.length);
  }, [slug]);

  function toggleWishlist() {
    const w: string[] = JSON.parse(localStorage.getItem("velora_wishlist") || "[]");
    const next = w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug];
    localStorage.setItem("velora_wishlist", JSON.stringify(next));
    setInWishlist(next.includes(slug));
  }

  function toggleCompare() {
    const c: string[] = JSON.parse(localStorage.getItem("velora_compare") || "[]");
    if (c.includes(slug)) {
      const next = c.filter((s) => s !== slug);
      localStorage.setItem("velora_compare", JSON.stringify(next));
      setInCompare(false);
      setCompareCount(next.length);
      return;
    }
    if (c.length >= 3) {
      alert("You can compare up to 3 cars.");
      return;
    }
    const next = [...c, slug];
    localStorage.setItem("velora_compare", JSON.stringify(next));
    setInCompare(true);
    setCompareCount(next.length);
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <button onClick={toggleWishlist} className={`px-5 py-2.5 rounded-full border text-sm transition ${inWishlist ? "bg-ink text-white border-ink" : "bg-surface border-line hover:border-ink/40"}`}>
        {inWishlist ? "? Saved" : "? Save"}
      </button>
      <button onClick={toggleCompare} className={`px-5 py-2.5 rounded-full border text-sm transition ${inCompare ? "bg-ink text-white border-ink" : "bg-surface border-line hover:border-ink/40"}`}>
        {inCompare ? "? In compare" : "+ Compare"}
      </button>
      {compareCount > 0 && (
        <Link href="/compare" className="text-sm text-muted underline underline-offset-4 hover:text-ink">View compare ({compareCount}/3)</Link>
      )}
    </div>
  );
}
