"use client";
import { useEffect, useState } from "react";

export default function ComparePage() {
  const [cars, setCars] = useState<any[]>([]);
  useEffect(() => {
    const slugs: string[] = JSON.parse(localStorage.getItem("velora_compare") || "[]");
    if (!slugs.length) return;
    Promise.all(slugs.slice(0, 3).map((s) => fetch(`/api/cars/${s}`).then((r) => r.ok ? r.json() : null)))
      .then((rows) => setCars(rows.filter(Boolean)));
  }, []);

  if (!cars.length) {
    return (
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="font-heading text-4xl font-semibold mb-4">Compare</h1>
        <p className="text-neutral-400">No cars selected. Car detail page se "Add to compare" dabao.</p>
      </section>
    );
  }
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="font-heading text-4xl font-semibold mb-8">Compare ({cars.length}/3)</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border border-neutral-800">
          <thead>
            <tr className="bg-card">
              <th className="p-3 text-left text-neutral-500">Spec</th>
              {cars.map((c) => (<th key={c.slug} className="p-3 text-left font-heading">{c.brand} {c.model}</th>))}
            </tr>
          </thead>
          <tbody>
            {[["Year","year"],["Price","price"],["Fuel","fuel"],["Color","color"],["Status","status"]].map(([label, key]) => (
              <tr key={key} className="border-t border-neutral-800">
                <td className="p-3 text-neutral-500">{label}</td>
                {cars.map((c) => (
                  <td key={c.slug} className="p-3">{key === "price" ? `$${Number(c[key]).toLocaleString()}` : String(c[key] ?? "?")}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
