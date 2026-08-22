"use client";

import gsap from "gsap";
import { useGsap, prefersReduced } from "@/hooks/useAnim";
import { Scoop } from "./Icons";

function splitChars(el) {
  if (!el) return [];
  if (el.dataset.split === "done") {
    return Array.from(el.querySelectorAll("[data-char]"));
  }
  const text = el.textContent.trim();
  el.textContent = "";
  const chars = [];
  Array.from(text).forEach((ch) => {
    const mask = document.createElement("span");
    mask.style.display = "inline-block";
    mask.style.overflow = "hidden";
    mask.style.verticalAlign = "bottom";
    const inner = document.createElement("span");
    inner.setAttribute("data-char", "");
    inner.style.display = "inline-block";
    inner.textContent = ch === " " ? "\u00a0" : ch;
    mask.appendChild(inner);
    el.appendChild(mask);
    chars.push(inner);
  });
  el.dataset.split = "done";
  return chars;
}

export default function ProductsHero() {
  const scope = useGsap(() => {
    const title = scope.current.querySelector("[data-ph-title]");
    const arc = scope.current.querySelector("[data-ph-arc]");
    const badges = scope.current.querySelectorAll("[data-ph-badge]");

    if (prefersReduced()) {
      gsap.set([title, arc, ...badges], { opacity: 1, y: 0 });
      return;
    }

    const tl = gsap.timeline();

    // The colour field drops in from the top edge.
    tl.from(scope.current, {
      clipPath: "inset(0 0 100% 0)",
      duration: 0.85,
      ease: "power4.inOut",
    });

    const chars = splitChars(title);
    gsap.set(title, { opacity: 1 });
    tl.from(
      chars,
      { yPercent: 112, duration: 0.55, ease: "power3.out", stagger: 0.03 },
      "-=0.4"
    );

    tl.from(
      badges,
      { scale: 0.2, opacity: 0, duration: 0.65, ease: "back.out(2.2)", stagger: 0.1 },
      "-=0.35"
    );

    tl.from(arc, { yPercent: 55, duration: 0.9, ease: "power3.out" }, "-=0.55");

    gsap.to(badges, {
      y: -13,
      duration: 2.4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      stagger: 0.6,
    });
  }, []);

  return (
    <section
      ref={scope}
      className="relative overflow-hidden bg-[#bfe4fb] pt-[57px]"
      aria-label="Mahsulotlar"
    >
      <div className="relative h-[78svh] md:h-[calc(100svh-57px)]">
        <div className="relative flex h-[68%] items-center justify-center">
          <h1
            data-ph-title
            className="display display-wide px-4 text-center text-[clamp(2.4rem,8vw,7.8rem)] leading-none opacity-0"
          >
            Mahsulotlar
          </h1>

          <span
            data-ph-badge
            className="absolute left-[14%] top-[62%] grid h-16 w-16 place-items-center rounded-full bg-lemon text-ink shadow-lg md:h-[4.5rem] md:w-[4.5rem]"
            aria-hidden="true"
          >
            <Scoop size={36} />
          </span>
          <span
            data-ph-badge
            className="absolute right-[16%] top-[16%] grid h-14 w-14 place-items-center rounded-full bg-paper text-ink shadow-lg md:h-16 md:w-16"
            aria-hidden="true"
          >
            <Scoop size={30} />
          </span>
        </div>

        {/* The paper arc the grid sits on, with the word bent along its curve.
            Path and text live in one SVG so they can never drift apart. */}
        <div data-ph-arc className="pointer-events-none absolute inset-x-0 bottom-0">
          <svg viewBox="0 0 1200 330" className="block h-auto w-full" aria-hidden="true">
            <path d="M0 140C300 26 900 26 1200 140V330H0Z" fill="var(--paper)" />
            <path id="dfArc" d="M130 224C430 108 770 108 1070 224" fill="none" />
            <text className="display display-tight" fill="var(--ink)" fontSize="86">
              <textPath href="#dfArc" startOffset="50%" textAnchor="middle">
                Muzqaymoq
              </textPath>
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
