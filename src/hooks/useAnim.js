"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function prefersReduced() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Runs a GSAP setup inside a context scoped to `ref`, so every tween and
 * ScrollTrigger created inside is reverted when the component unmounts.
 */
export function useGsap(setup, deps = []) {
  const ref = useRef(null);

  useIsoLayoutEffect(() => {
    if (!ref.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(setup, ref);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
}

/** Fades children up as they enter the viewport. Targets `.fade-up`. */
export function useRevealOnScroll(options = {}) {
  const { stagger = 0.09, y = 28, start = "top 82%" } = options;

  return useGsap(() => {
    if (prefersReduced()) {
      gsap.set(".fade-up", { opacity: 1, y: 0 });
      return;
    }
    const items = gsap.utils.toArray(".fade-up");
    items.forEach((el) => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger,
          scrollTrigger: { trigger: el, start },
        }
      );
    });
  });
}

/** Splits text into words and lifts each one out of a mask. */
export function splitWords(el) {
  if (!el || el.dataset.split === "done") return [];
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  const spans = words.map((w, i) => {
    const mask = document.createElement("span");
    mask.className = "reveal-word";
    const inner = document.createElement("span");
    inner.textContent = w;
    mask.appendChild(inner);
    el.appendChild(mask);
    if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    return inner;
  });
  el.dataset.split = "done";
  return spans;
}
