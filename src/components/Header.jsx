"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { nav, site } from "@/content/site";
import { getLenis } from "./SmoothScroll";
import { Close, ArrowUpRight } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const overlay = useRef(null);
  const panel = useRef(null);
  const pathname = usePathname();

  // Hide on scroll down, bring back on scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 140 && y > lastY.current);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const close = useCallback(() => setOpen(false), []);

  // Overlay animation, scroll lock and focus trap.
  useEffect(() => {
    const lenis = getLenis();
    if (!overlay.current) return;

    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      gsap.set(overlay.current, { display: "flex" });
      gsap.fromTo(
        overlay.current,
        { clipPath: "inset(0 0 100% 0)" },
        { clipPath: "inset(0 0 0% 0)", duration: 0.7, ease: "power4.inOut" }
      );
      gsap.fromTo(
        panel.current?.querySelectorAll("[data-menu-item]") ?? [],
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.06, delay: 0.22, ease: "power3.out" }
      );
      const first = panel.current?.querySelector("a, button");
      window.setTimeout(() => first?.focus(), 400);
    } else {
      lenis?.start();
      document.body.style.overflow = "";
      gsap.to(overlay.current, {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.5,
        ease: "power4.inOut",
        onComplete: () => gsap.set(overlay.current, { display: "none" }),
      });
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      const nodes = panel.current?.querySelectorAll("a, button");
      if (!nodes?.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Asosiy qismga o'tish
      </a>

      <header
        className={`fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-line bg-paper/95 py-4 backdrop-blur edge transition-transform duration-500 ease-smooth ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        <Link href="/" className="display display-tight text-lg tracking-[0.14em]">
          {site.name}
        </Link>

        <div className="flex items-center gap-2">
          <span className="hidden select-none border border-line px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-50 sm:block">
            UZ
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-overlay"
            className="border-[1.5px] border-ink px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-smooth hover:bg-ink hover:text-paper"
          >
            Menyu
          </button>
        </div>
      </header>

      <div
        id="menu-overlay"
        ref={overlay}
        aria-hidden={!open}
        className="fixed inset-0 z-[60] hidden flex-col bg-ink text-paper"
        style={{ display: "none" }}
      >
        <div className="flex items-center justify-between border-b border-white/15 py-4 edge">
          <span className="display display-tight text-lg tracking-[0.14em]">
            {site.name}
          </span>
          <button
            type="button"
            onClick={close}
            aria-label="Menyuni yopish"
            className="border-[1.5px] border-paper p-2.5 transition-colors duration-300 hover:bg-paper hover:text-ink"
          >
            <Close />
          </button>
        </div>

        <nav
          ref={panel}
          className="flex flex-1 flex-col justify-center gap-1 edge"
          aria-label="Asosiy menyu"
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-menu-item
              className="display display-tight group flex items-baseline gap-4 py-1 text-[clamp(2.4rem,8vw,6rem)] transition-opacity duration-300 hover:opacity-60"
            >
              {item.label}
              <ArrowUpRight
                size={26}
                className="translate-y-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
            </Link>
          ))}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 py-5 text-sm edge">
          <a href={`mailto:${site.email}`} className="hover:opacity-70">
            {site.email}
          </a>
          <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="hover:opacity-70">
            {site.phone}
          </a>
        </div>
      </div>
    </>
  );
}
