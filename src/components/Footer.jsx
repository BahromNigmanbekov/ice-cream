import Link from "next/link";
import { nav, site, stores } from "@/content/site";
import Marquee from "./Marquee";
import { ArrowUpRight } from "./Icons";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <Link
        href="/franchayzing"
        className="block border-b border-line py-8 transition-colors duration-500 ease-smooth hover:bg-ink hover:text-paper"
        aria-label="Franchayzing sahifasiga o'tish"
      >
        <Marquee
          text="FRANCHAYZING SHERIGI BO'LING"
          className="display display-wide text-[clamp(2.6rem,7vw,6rem)]"
          separator="—"
        />
      </Link>

      <div className="grid gap-12 py-16 edge md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="display display-tight text-3xl">{site.name}</p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed opacity-70">
            {site.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <a href={site.instagram} className="inline-flex items-center gap-1 hover:opacity-60">
              Instagram <ArrowUpRight size={15} />
            </a>
            <a href={site.telegram} className="inline-flex items-center gap-1 hover:opacity-60">
              Telegram <ArrowUpRight size={15} />
            </a>
            <a href={site.facebook} className="inline-flex items-center gap-1 hover:opacity-60">
              Facebook <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <nav aria-label="Sahifalar">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-50">
            Sahifalar
          </p>
          <ul className="space-y-2 text-sm">
            {nav.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="hover:opacity-60">
                  {i.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/huquqiy" className="hover:opacity-60">
                Huquqiy ma'lumot
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-50">
            Do'konlar
          </p>
          <ul className="space-y-2 text-sm">
            {stores.map((s) => (
              <li key={s.id} className="opacity-80">
                {s.name}
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1 text-sm">
            <a href={`mailto:${site.email}`} className="block hover:opacity-60">
              {site.email}
            </a>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="block hover:opacity-60"
            >
              {site.phone}
            </a>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2 border-t border-line py-6 text-xs opacity-60 edge sm:flex-row sm:items-center sm:justify-between">
        <span>
          © {new Date().getFullYear()} {site.name}. Barcha huquqlar himoyalangan.
        </span>
        <span>Toshkent, O'zbekiston</span>
      </div>
    </footer>
  );
}
