"use client";
import { useEffect, useState } from "react";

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
      setInCompare(false); setCompareCount(next.length);
      return;
    }
    if (c.length >= 3) { alert("Max 3 cars for compare."); return; }
    const next = [...c, slug];
    localStorage.setItem("velora_compare", JSON.stringify(next));
    setInCompare(true); setCompareCount(next.length);
  }

  return (
    <div className="mt-6 flex flex-wrap items-center gap-3">
      <button onClick={toggleWishlist} className={`px-4 py-2 rounded-lg border text-sm transition ${inWishlist ? "border-gold text-gold" : "border-neutral-700 hover:border-gold"}`}>
        {inWishlist ? "? Saved" : "? Save to wishlist"}
      </button>
      <button onClick={toggleCompare} className={`px-4 py-2 rounded-lg border text-sm transition ${inCompare ? "border-gold text-gold" : "border-neutral-700 hover:border-gold"}`}>
        {inCompare ? "? In compare" : "? Add to compare"}
      </button>
      {compareCount > 0 && (
        <span className="text-xs text-neutral-500">({compareCount}/3 selected)</span>
      )}
    </div>
  );
}
