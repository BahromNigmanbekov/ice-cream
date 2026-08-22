"use client";

import { useState } from "react";
import Blob from "./Blob";

/**
 * A vertical grid of cells. Every image sits in an identical square box, so a
 * tall cup and a wide one occupy exactly the same space. Hovering (or tapping)
 * floods the cell with the flavour colour and brings its description down.
 */
export default function ProductGrid({ items }) {
  const [active, setActive] = useState(null);

  if (!items.length) {
    return (
      <p className="py-32 text-center opacity-60">
        Bu turkumda hozircha mahsulot yo&apos;q.
      </p>
    );
  }

  return (
    <div role="list" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((p, i) => {
        const on = active === i;
        return (
          <article
            key={p.id}
            role="listitem"
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
            onClick={() => setActive(on ? null : i)}
            className="relative cursor-pointer overflow-hidden border-b border-r border-line sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(3n)]:border-r-0"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 transition-opacity duration-500 ease-smooth"
              style={{ backgroundColor: p.accent, opacity: on ? 1 : 0 }}
            />

            <div className="relative z-10 flex h-full flex-col px-7 pb-10 pt-8">
              {/* Reserved space so no cell shifts when the text appears. */}
              <div className="h-24 shrink-0 md:h-28">
                <p
                  className={`text-sm leading-relaxed transition-all duration-500 ease-smooth ${
                    on ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                  }`}
                >
                  {p.description}
                </p>
              </div>

              <div className="relative mx-auto aspect-square w-full max-w-[22rem]">
                <Blob
                  index={i}
                  className={`absolute inset-0 h-full w-full transition-all duration-700 ease-smooth ${
                    on ? "scale-100 opacity-100" : "scale-75 opacity-0"
                  }`}
                />
                <img
                  src={p.image}
                  alt={`${p.name} muzqaymoq`}
                  width={1000}
                  height={1000}
                  loading={i < 3 ? "eager" : "lazy"}
                  className={`relative h-full w-full object-contain transition-transform duration-700 ease-smooth ${
                    on ? "scale-[1.06]" : "scale-100"
                  }`}
                />
              </div>

              <h2 className="display display-tight mt-8 text-center text-[clamp(1.7rem,2.6vw,2.9rem)]">
                {p.name}
              </h2>
            </div>
          </article>
        );
      })}
    </div>
  );
}
