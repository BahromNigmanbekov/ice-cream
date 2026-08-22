"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/** A panel that wipes up when a new route mounts. */
export default function PageTransition() {
  const panel = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!panel.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.set(panel.current, { display: "block", clipPath: "inset(0 0 0% 0)" });
    gsap.to(panel.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.65,
      ease: "power4.inOut",
      onComplete: () => gsap.set(panel.current, { display: "none" }),
    });
  }, [pathname]);

  return (
    <div
      ref={panel}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[70] hidden bg-ink"
    />
  );
}
