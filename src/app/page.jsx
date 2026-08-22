import Link from "next/link";
import Hero from "@/components/Hero";
import BestChoices from "@/components/BestChoices";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import Counter from "@/components/Counter";
import { Section, SectionTitle, Eyebrow } from "@/components/Section";
import { values, stores } from "@/content/site";
import { products } from "@/content/products";
import { ArrowUpRight } from "@/components/Icons";

export default function HomePage() {
  return (
    <>
      <Hero />

      <div className="border-y border-line bg-ink py-4 text-paper">
        <Marquee
          text="TABIIY MASALLIQ"
          className="display display-tight text-[clamp(1.1rem,2.4vw,2rem)]"
        />
      </div>

      <Reveal as="section" className="py-24 md:py-32 edge">
        <Eyebrow>Nima uchun biz</Eyebrow>
        <SectionTitle>Sabr bilan tayyorlanadi</SectionTitle>
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {values.map((v, i) => (
            <div key={v.title} className="fade-up border-t border-line pt-6">
              <span className="display display-tight text-sm opacity-40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="display display-tight mt-3 text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-70">{v.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <BestChoices />

      <Reveal as="section" className="py-24 md:py-32 edge">
        <div className="grid items-end gap-12 md:grid-cols-2">
          <div>
            <Eyebrow>Raqamlarda</Eyebrow>
            <SectionTitle>
              <Counter to={stores.length} /> ta do'kon
            </SectionTitle>
            <p className="fade-up mt-6 max-w-md text-sm leading-relaxed opacity-70">
              Toshkent va Samarqandda ochiqmiz. Har bir do'kon ortida o'z
              ustaxonasi bor — muzqaymoq sotiladigan joyda tayyorlanadi.
            </p>
            <Link
              href="/manzillar"
              className="fade-up mt-8 inline-flex items-center gap-2 border-[1.5px] border-ink px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-smooth hover:bg-ink hover:text-paper"
            >
              Manzillarni ko'rish
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="fade-up grid grid-cols-2 gap-4">
            <div className="rounded-sm bg-accent p-8">
              <p className="display display-tight text-[clamp(2.4rem,6vw,4.5rem)]">
                <Counter to={products.length} />
              </p>
              <p className="mt-2 text-sm opacity-70">doimiy ta'm</p>
            </div>
            <div className="rounded-sm border border-line p-8">
              <p className="display display-tight text-[clamp(2.4rem,6vw,4.5rem)]">
                <Counter to={100} suffix="%" />
              </p>
              <p className="mt-2 text-sm opacity-70">tabiiy masalliq</p>
            </div>
          </div>
        </div>
      </Reveal>

      <section className="overflow-hidden border-t border-line py-16">
        <Marquee
          text="DOLCE FREDDO"
          className="display display-wide text-[clamp(3rem,10vw,9rem)] opacity-10"
          speed={40}
        />
      </section>
    </>
  );
}
