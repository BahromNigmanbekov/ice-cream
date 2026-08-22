import Reveal from "@/components/Reveal";
import { stores } from "@/content/site";
import { Pin, Clock, Phone, ArrowUpRight } from "@/components/Icons";

export const metadata = { title: "Manzillar" };

export default function LocationsPage() {
  return (
    <div className="pt-28">
      <Reveal as="section" className="edge pb-16">
        <p className="fade-up mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
          Bizni toping
        </p>
        <h1 className="display display-tight fade-up text-[clamp(2.6rem,8vw,6rem)]">
          Manzillar
        </h1>
        <p className="fade-up mt-6 max-w-lg text-sm leading-relaxed opacity-70">
          Har bir do&apos;kon o&apos;z ustaxonasiga ega. Muzqaymoq shu yerda
          tayyorlanadi va shu yerda sotiladi.
        </p>
      </Reveal>

      <Reveal as="section" className="border-t border-line">
        <ul className="divide-y divide-line">
          {stores.map((s) => (
            <li key={s.id} className="fade-up">
              <div className="grid gap-5 py-10 edge md:grid-cols-[1fr_1.2fr_auto] md:items-center">
                <h2 className="display display-tight text-[clamp(1.8rem,4vw,3rem)]">
                  {s.name}
                </h2>

                <div className="space-y-2 text-sm">
                  <p className="flex items-start gap-2 opacity-80">
                    <Pin className="mt-0.5 shrink-0" size={18} />
                    {s.address}
                  </p>
                  <p className="flex items-center gap-2 opacity-80">
                    <Clock className="shrink-0" size={18} />
                    {s.hours}
                  </p>
                  <p className="flex items-center gap-2 opacity-80">
                    <Phone className="shrink-0" size={18} />
                    <a href={"tel:" + s.phone.replace(/\s/g, "")} className="hover:opacity-60">
                      {s.phone}
                    </a>
                  </p>
                </div>

                <a
                  href={s.map}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-fit items-center gap-2 border-[1.5px] border-ink px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-smooth hover:bg-ink hover:text-paper"
                >
                  Xaritada ochish
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>

      <section className="border-t border-line edge py-16">
        <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-line bg-line/40">
          <iframe
            title="Do'konlar xaritasi"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full"
            src="https://www.openstreetmap.org/export/embed.html?bbox=69.1%2C41.2%2C69.4%2C41.4&layer=mapnik"
          />
        </div>
        <p className="mt-3 text-xs opacity-50">
          Xarita yuklanmasa ham yuqoridagi manzillar to&apos;liq ko&apos;rinadi.
        </p>
      </section>
    </div>
  );
}
