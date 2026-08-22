"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReduced } from "@/hooks/useAnim";

/**
 * Endless horizontal band. Base speed is constant; scrolling adds velocity and
 * flips direction, so the band reacts to the reader instead of ignoring them.
 */
export default function Marquee({
  text,
  className = "",
  separator = "•",
  speed = 60,
  repeat = 6,
}) {
  const track = useRef(null);
  const wrap = useRef(null);

  useEffect(() => {
    if (!track.current || prefersReduced()) return;

    const half = track.current.scrollWidth / 2;
    let offset = 0;
    let velocity = 0;
    let direction = -1;
    let lastY = window.scrollY;
    let raf = 0;
    let last = performance.now();

    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      direction = delta >= 0 ? -1 : 1;
      velocity = Math.min(Math.abs(delta) * 12, 900);
    };

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      velocity *= 0.92;
      offset += direction * (speed + velocity) * dt;
      if (offset <= -half) offset += half;
      if (offset >= 0) offset -= half;
      gsap.set(track.current, { x: offset });
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [speed]);

  const items = Array.from({ length: repeat * 2 });

  return (
    <div ref={wrap} className="overflow-hidden">
      <div ref={track} className={`marquee-track ${className}`}>
        {items.map((_, i) => (
          <span key={i} className="flex shrink-0 items-center">
            {text}
            <span aria-hidden="true" className="mx-6 opacity-40">
              {separator}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
