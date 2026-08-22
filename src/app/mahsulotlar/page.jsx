"use client";

import { useState } from "react";
import ProductsHero from "@/components/ProductsHero";
import ProductGrid from "@/components/ProductGrid";
import { products, categories } from "@/content/products";

export default function ProductsPage() {
  const [cat, setCat] = useState("hammasi");
  const items =
    cat === "hammasi" ? products : products.filter((p) => p.category === cat);

  return (
    <>
      <ProductsHero />

      <div className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-4 border-y border-line bg-paper py-4 edge">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
          {items.length} ta ta&apos;m
        </p>
        <div className="flex gap-2" role="group" aria-label="Turkum bo'yicha saralash">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(c.id)}
              aria-pressed={cat === c.id}
              className={`border-[1.5px] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ease-smooth ${
                cat === c.id ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <ProductGrid items={items} />
    </>
  );
}
