import Reveal from "@/components/Reveal";
import ContactForm from "@/components/ContactForm";
import { site, stores } from "@/content/site";

export const metadata = { title: "Aloqa" };

const fields = [
  { name: "ism", label: "Ismingiz", type: "text", required: true },
  { name: "email", label: "Elektron pochta", type: "email", required: true },
  { name: "telefon", label: "Telefon", type: "tel" },
  { name: "xabar", label: "Xabaringiz", type: "textarea", required: true },
];

export default function ContactPage() {
  return (
    <div className="pt-28">
      <Reveal as="section" className="edge pb-16">
        <p className="fade-up mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
          Aloqa
        </p>
        <h1 className="display display-tight fade-up text-[clamp(2.6rem,8vw,6rem)]">
          Yozing
        </h1>
      </Reveal>

      <Reveal as="section" className="border-t border-line edge py-16">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr]">
          <div className="fade-up">
            <ContactForm fields={fields} />
          </div>

          <aside className="fade-up space-y-8 text-sm">
            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-50">
                To&apos;g&apos;ridan-to&apos;g&apos;ri
              </p>
              <a href={"mailto:" + site.email} className="block hover:opacity-60">
                {site.email}
              </a>
              <a
                href={"tel:" + site.phone.replace(/\s/g, "")}
                className="block hover:opacity-60"
              >
                {site.phone}
              </a>
            </div>

            <div>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] opacity-50">
                Do&apos;konlar
              </p>
              <ul className="space-y-3 opacity-75">
                {stores.map((s) => (
                  <li key={s.id}>
                    <span className="font-medium">{s.name}</span>
                    <br />
                    {s.address}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Reveal>
    </div>
  );
}
