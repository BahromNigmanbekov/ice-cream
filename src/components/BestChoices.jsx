"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { products } from "@/content/products";
import { useGsap, prefersReduced } from "@/hooks/useAnim";
import { ArrowLeft, ArrowRight } from "./Icons";

const featured = products.slice(0, 5);

export default function BestChoices() {
  const [index, setIndex] = useState(0);
  const section = useRef(null);
  const bg = useRef(null);
  const heading = useRef(null);
  const disc = useRef(null);
  const imgWrap = useRef(null);
  const badge = useRef(null);
  const busy = useRef(false);

  const current = featured[index];

  const scope = useGsap(() => {
    if (prefersReduced()) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 861px)", () => {
      // One trigger owns both the pin and the headline drift. Two separate
      // triggers on the same pinned element fight each other and that is what
      // made the section stutter.
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "+=90%",
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          gsap.set(heading.current, { xPercent: -26 * self.progress });
        },
      });
      return () => st.kill();
    });

    mm.add("(max-width: 860px)", () => {
      const tw = gsap.fromTo(
        heading.current,
        { xPercent: 0 },
        {
          xPercent: -24,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.4,
          },
        }
      );
      return () => tw.kill();
    });

    gsap.from(disc.current, {
      scale: 0.75,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: { trigger: section.current, start: "top 75%" },
    });

    return () => mm.revert();
  }, []);

  const go = useCallback(
    (dir) => {
      if (busy.current) return;
      const next = (index + dir + featured.length) % featured.length;

      if (prefersReduced()) {
        setIndex(next);
        return;
      }

      busy.current = true;

      // The background starts moving on the same frame as the image leaves,
      // so the colour is already correct when the new scoop lands.
      gsap.to(bg.current, {
        backgroundColor: featured[next].accent,
        duration: 0.75,
        ease: "power2.inOut",
      });

      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
        },
      });

      tl.to(imgWrap.current, {
        xPercent: dir * -55,
        yPercent: -16,
        rotate: dir * -12,
        opacity: 0,
        duration: 0.34,
        ease: "power2.in",
      });
      tl.to(badge.current, { y: -26, opacity: 0, duration: 0.26 }, 0);

      tl.add(() => setIndex(next));

      tl.fromTo(
        imgWrap.current,
        { xPercent: dir * 55, yPercent: -16, rotate: dir * 12, opacity: 0 },
        {
          xPercent: 0,
          yPercent: 0,
          rotate: 0,
          opacity: 1,
          duration: 0.62,
          ease: "power3.out",
        }
      );
      tl.fromTo(
        badge.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" },
        "-=0.42"
      );
    },
    [index]
  );

  // Swipe on touch, arrow keys on desktop.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    let startX = null;

    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    const onStart = (e) => (startX = e.touches[0].clientX);
    const onEnd = (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      startX = null;
    };

    el.addEventListener("keydown", onKey);
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd);
    return () => {
      el.removeEventListener("keydown", onKey);
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [go]);

  const prev = featured[(index - 1 + featured.length) % featured.length];
  const next = featured[(index + 1) % featured.length];

  return (
    <section
      ref={(el) => {
        section.current = el;
        scope.current = el;
      }}
      tabIndex={-1}
      aria-roledescription="karusel"
      aria-label="Eng yaxshi tanlov"
      className="relative isolate overflow-hidden"
    >
      {/* Decoded and cached up front so a swap never waits on the network. */}
      <div className="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        {featured.map((p) => (
          <img key={p.id} src={p.image} alt="" />
        ))}
      </div>

      <div
        ref={bg}
        className="absolute inset-0 -z-10"
        style={{ backgroundColor: current.accent }}
      />

      <div className="flex min-h-[94svh] flex-col justify-between py-10">
        <h2
          ref={heading}
          className="display display-wide whitespace-nowrap text-[clamp(3rem,8.6vw,8rem)] leading-[0.8]"
        >
          Eng yaxshi tanlov
        </h2>

        <div className="relative flex flex-1 items-center justify-center">
          <img
            src={prev.image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-[4%] hidden w-[11%] opacity-60 md:block"
          />
          <img
            src={next.image}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute right-[4%] hidden w-[11%] opacity-60 md:block"
          />

          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Oldingi ta'm"
            className="absolute left-[16%] z-20 transition-transform duration-300 ease-smooth hover:-translate-x-1 md:left-[22%]"
          >
            <ArrowLeft size={44} />
          </button>

          <div className="relative">
            <div
              ref={disc}
              className="grid h-[min(62vw,30rem)] w-[min(62vw,30rem)] place-items-center rounded-full bg-paper"
            >
              <div ref={imgWrap} className="w-[62%]">
                <img
                  src={current.image}
                  alt={`${current.name} muzqaymoq`}
                  className="h-full w-full object-contain drop-shadow-xl"
                />
              </div>
            </div>

            <div
              ref={badge}
              className="absolute -left-4 -top-3 -rotate-[7deg] md:-left-12"
            >
              <span className="badge-stack">
              <span className="badge-shadow display display-tight bg-lemon px-4 py-2 text-[clamp(1.1rem,2.6vw,2rem)]">
                {current.name}
              </span>
              <span className="badge-face display display-tight border-[2.5px] border-ink bg-paper px-4 py-2 text-[clamp(1.1rem,2.6vw,2rem)]">
                {current.name}
              </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Keyingi ta'm"
            className="absolute right-[16%] z-20 transition-transform duration-300 ease-smooth hover:translate-x-1 md:right-[22%]"
          >
            <ArrowRight size={44} />
          </button>
        </div>

        <div className="flex items-end justify-between gap-6 edge">
          <p className="max-w-sm text-sm leading-relaxed opacity-80">{current.short}</p>
          <p aria-live="polite" className="display display-tight text-2xl tabular-nums">
            {String(index + 1).padStart(2, "0")}
            <span className="opacity-40"> / {String(featured.length).padStart(2, "0")}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
