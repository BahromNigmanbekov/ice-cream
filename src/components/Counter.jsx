"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGsap, prefersReduced } from "@/hooks/useAnim";

/** Counts up from zero once the number scrolls into view. */
export default function Counter({ to, suffix = "", className = "" }) {
  const el = useRef(null);

  const scope = useGsap(() => {
    if (prefersReduced()) {
      el.current.textContent = `${to}${suffix}`;
      return;
    }
    const obj = { v: 0 };
    gsap.to(obj, {
      v: to,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: scope.current, start: "top 80%" },
      onUpdate: () => {
        el.current.textContent = `${Math.round(obj.v)}${suffix}`;
      },
    });
  }, [to, suffix]);

  return (
    <span ref={scope} className={className}>
      <span ref={el}>0{suffix}</span>
    </span>
  );
}
