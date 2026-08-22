"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGsap, prefersReduced } from "@/hooks/useAnim";
import { Scoop } from "./Icons";

/** Splits an element into per-character spans, keeping words unbroken. */
function splitChars(el) {
  if (!el) return [];
  if (el.dataset.split === "done") {
    return Array.from(el.querySelectorAll("[data-char]"));
  }
  const words = el.textContent.trim().split(/\s+/);
  el.textContent = "";
  const chars = [];

  words.forEach((word, wi) => {
    const wordEl = document.createElement("span");
    wordEl.style.display = "inline-block";
    wordEl.style.whiteSpace = "nowrap";

    Array.from(word).forEach((ch) => {
      const mask = document.createElement("span");
      mask.style.display = "inline-block";
      mask.style.overflow = "hidden";
      mask.style.verticalAlign = "bottom";
      const inner = document.createElement("span");
      inner.setAttribute("data-char", "");
      inner.style.display = "inline-block";
      inner.textContent = ch;
      mask.appendChild(inner);
      wordEl.appendChild(mask);
      chars.push(inner);
    });

    el.appendChild(wordEl);
    if (wi < words.length - 1) el.appendChild(document.createTextNode(" "));
  });

  el.dataset.split = "done";
  return chars;
}

export default function Hero() {
  const textCol = useRef(null);
  const imageCol = useRef(null);
  const headline = useRef(null);

  const scope = useGsap(() => {
    const lines = gsap.utils.toArray("[data-hero-line]");

    if (prefersReduced()) {
      gsap.set(lines, { opacity: 1 });
      gsap.set(imageCol.current, { clipPath: "inset(0 0% 0 0)", opacity: 1 });
      return;
    }

    const wide = window.innerWidth >= 1024;
    // Before the photo lands the text sits centred; this is how far it moves.
    const shift = wide ? scope.current.offsetWidth / 4 : 0;

    gsap.set(textCol.current, { x: shift });
    gsap.set(imageCol.current, { clipPath: "inset(0 0 0 100%)", opacity: 0 });

    const tl = gsap.timeline({ delay: 0.15 });

    lines.forEach((line, i) => {
      const chars = splitChars(line);
      gsap.set(line, { opacity: 1 });
      tl.from(
        chars,
        { yPercent: 110, duration: 0.5, ease: "power3.out", stagger: 0.022 },
        i * 0.15
      );
    });

    tl.from(
      "[data-hero-badge]",
      { scale: 0.3, opacity: 0, rotate: -30, duration: 0.7, ease: "back.out(2)" },
      "-=0.4"
    );

    tl.to(textCol.current, { x: 0, duration: 1.05, ease: "power4.inOut" }, "+=0.1");
    tl.to(
      imageCol.current,
      { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.05, ease: "power4.inOut" },
      "<"
    );
    tl.from(
      imageCol.current.querySelector("img"),
      { scale: 1.22, duration: 1.4, ease: "power3.out" },
      "<"
    );
    tl.from("[data-hero-sub]", { y: 24, opacity: 0, duration: 0.7 }, "-=0.5");

    // On scroll the halves peel apart and tilt away.
    const out = gsap.timeline({
      scrollTrigger: {
        trigger: scope.current,
        start: "top top",
        end: "bottom top",
        scrub: 0.7,
      },
    });
    out.to(headline.current, { xPercent: -12, yPercent: -30, rotate: -6, ease: "none" }, 0);
    out.to(imageCol.current, { xPercent: 10, yPercent: -18, rotate: 4, ease: "none" }, 0);
  }, []);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden pt-[57px]"
      aria-label="Bosh sahifa"
    >
      <div className="grid lg:h-[calc(100svh-57px)] lg:grid-cols-2">
        <div
          ref={textCol}
          className="flex flex-col justify-center py-14 edge lg:py-0 lg:pr-12"
        >
          <h1
            ref={headline}
            className="display display-tight text-[clamp(2.9rem,5.5vw,6.6rem)]"
          >
            <span data-hero-line className="block opacity-0">
              Har bir qoshiq
            </span>
            <span className="block whitespace-nowrap">
              <span data-hero-line className="inline-block align-middle opacity-0">
                kichik
              </span>
              <span
                data-hero-badge
                className="mx-[0.14em] inline-flex h-[0.72em] w-[0.72em] items-center justify-center rounded-full bg-accent align-middle text-ink shadow-lg"
                aria-hidden="true"
              >
                <Scoop size={30} />
              </span>
              <span data-hero-line className="inline-block align-middle opacity-0">
                bir
              </span>
            </span>
            <span data-hero-line className="block opacity-0">
              sayohat
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-10 max-w-md text-base leading-relaxed opacity-75"
          >
            Tabiiy masalliqlardan, har kuni yangidan tayyorlanadi. Bo&apos;yoq
            yo&apos;q, konservant yo&apos;q — faqat meva, sut va sabr.
          </p>
        </div>

        <div ref={imageCol} className="relative h-[56svh] overflow-hidden lg:h-full">
          <img
            src="/images/hero-tray.webp"
            alt="Turli ta'mdagi muzqaymoq kosalari"
            fetchPriority="high"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
