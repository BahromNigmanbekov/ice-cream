import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import { products } from "@/content/products";

export const metadata = { title: "Biz haqimizda" };

const chapters = [
  {
    title: "Kichik ustaxonadan boshlandi",
    text: "2019-yilda Chilonzordagi bitta kichik xonada, ikkita muzlatgich va bitta retsept bilan boshladik. Birinchi kuni 40 kosa sotildi va shu yetarli sabab bo'ldi.",
  },
  {
    title: "Retsept o'zgarmadi",
    text: "Bugun ham aynan o'sha usul: sut, meva, shakar. Quyultiruvchi ham, sun'iy aromatizator ham qo'shmaymiz. Shuning uchun muzqaymoqimiz uch kundan ortiq turmaydi — va bu bizga yoqadi.",
  },
  {
    title: "Mevani shu yerdan olamiz",
    text: "Qulupnay Toshkent viloyatidan, o'rik Samarqanddan, yong'oq Farg'onadan. Mavsum tugasa, ta'm ham menyudan chiqadi. Yanvarda qulupnay muzqaymoqi topolmaysiz.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-28">
      <Reveal as="section" className="edge pb-20">
        <p className="fade-up mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
          Biz haqimizda
        </p>
        <h1 className="display display-tight fade-up text-[clamp(2.6rem,9vw,7rem)]">
          Sabr, sut va meva
        </h1>
      </Reveal>

      <div className="border-y border-line bg-ink py-4 text-paper">
        <Marquee
          text="2019-YILDAN BERI"
          className="display display-tight text-[clamp(1.1rem,2.4vw,2rem)]"
        />
      </div>

      <Reveal as="section" className="edge py-24">
        <div className="space-y-20">
          {chapters.map((c, i) => (
            <article
              key={c.title}
              className="fade-up grid gap-6 border-t border-line pt-8 md:grid-cols-[auto_1fr_1fr] md:gap-12"
            >
              <span className="display display-tight text-sm opacity-40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="display display-tight text-[clamp(1.6rem,3.4vw,2.6rem)]">
                {c.title}
              </h2>
              <p className="text-sm leading-relaxed opacity-75">{c.text}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="border-t border-line edge py-24">
        <h2 className="display display-wide fade-up text-[clamp(2rem,6vw,4.5rem)]">
          Ustaxonadan
        </h2>
        <div className="hide-scrollbar mt-12 flex gap-6 overflow-x-auto pb-4">
          {products.map((p) => (
            <figure
              key={p.id}
              className="fade-up w-[62vw] shrink-0 sm:w-[38vw] lg:w-[22vw]"
            >
              <div
                className="grid aspect-square place-items-center rounded-sm p-6"
                style={{ backgroundColor: p.accent }}
              >
                <img
                  src={p.image}
                  alt={p.name}
                  loading="lazy"
                  className="max-h-full w-auto object-contain"
                />
              </div>
              <figcaption className="mt-3 text-sm opacity-70">{p.name}</figcaption>
            </figure>
          ))}
        </div>
      </Reveal>
    </div>
  );
}
