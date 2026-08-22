import Reveal from "@/components/Reveal";
import Marquee from "@/components/Marquee";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Franchayzing" };

const benefits = [
  {
    title: "Sinovdan o'tgan model",
    text: "To'rt do'kon, besh yil tajriba. Nima ishlashini va nima ishlamasligini allaqachon bilamiz.",
  },
  {
    title: "To'liq o'qitish",
    text: "Ikki hafta ustaxonada amaliyot. Retsept, jihoz, xodim tanlash — hammasi qo'llanmada.",
  },
  {
    title: "Doimiy marketing",
    text: "Ijtimoiy tarmoq, mavsumiy aksiya va bosma materiallar markazdan tayyorlanadi.",
  },
  {
    title: "Yetkazib berish",
    text: "Masalliq va qadoq bir joydan keladi. Narx barcha sheriklar uchun bir xil.",
  },
];

const steps = [
  "Ariza qoldirasiz",
  "Suhbat va joyni ko'rish",
  "Shartnoma imzolanadi",
  "O'qitish va ochilish",
];

const fields = [
  { name: "ism", label: "Ism va familiya", type: "text", required: true },
  { name: "shahar", label: "Qaysi shaharda ochmoqchisiz", type: "text", required: true },
  { name: "telefon", label: "Telefon", type: "tel", required: true },
  { name: "email", label: "Elektron pochta", type: "email", required: true },
  { name: "tajriba", label: "Tajribangiz haqida qisqacha", type: "textarea" },
];

export default function FranchisePage() {
  return (
    <div className="pt-28">
      <Reveal as="section" className="edge pb-16">
        <p className="fade-up mb-5 text-[11px] font-semibold uppercase tracking-[0.16em] opacity-50">
          Hamkorlik
        </p>
        <h1 className="display display-tight fade-up text-[clamp(2.6rem,8vw,6rem)]">
          Franchayzing
        </h1>
        <p className="fade-up mt-6 max-w-lg text-sm leading-relaxed opacity-70">
          O&apos;z shahringizda Dolce Freddo ochmoqchimisiz? Quyida shartlar va
          ariza formasi.
        </p>
      </Reveal>

      <div className="border-y border-line bg-ink py-4 text-paper">
        <Marquee
          text="SHERIK BO'LING"
          className="display display-tight text-[clamp(1.1rem,2.4vw,2rem)]"
        />
      </div>

      <Reveal as="section" className="edge py-24">
        <div className="grid gap-10 md:grid-cols-2">
          {benefits.map((b, i) => (
            <div key={b.title} className="fade-up border-t border-line pt-6">
              <span className="display display-tight text-sm opacity-40">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h2 className="display display-tight mt-3 text-2xl">{b.title}</h2>
              <p className="mt-3 text-sm leading-relaxed opacity-70">{b.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="border-t border-line edge py-24">
        <h2 className="display display-wide fade-up text-[clamp(2rem,6vw,4.5rem)]">
          Qanday boshlanadi
        </h2>
        <ol className="mt-12 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s} className="fade-up border-t border-line pt-5">
              <span className="display display-tight text-3xl opacity-30">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-2 text-sm">{s}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" className="border-t border-line edge py-24">
        <h2 className="display display-tight fade-up text-[clamp(1.8rem,5vw,3.4rem)]">
          Ariza qoldiring
        </h2>
        <div className="fade-up mt-10 max-w-xl">
          <ContactForm fields={fields} submitLabel="Arizani yuborish" />
        </div>
      </Reveal>
    </div>
  );
}
