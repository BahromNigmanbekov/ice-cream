import { site } from "@/content/site";

export const metadata = { title: "Huquqiy ma'lumot" };

export default function LegalPage() {
  return (
    <div className="pt-28 pb-24 edge">
      <h1 className="display display-tight text-[clamp(2.2rem,7vw,5rem)]">
        Huquqiy ma&apos;lumot
      </h1>

      <div className="mt-12 max-w-2xl space-y-10 text-sm leading-relaxed">
        <section>
          <h2 className="display display-tight mb-3 text-xl">Tashkilot</h2>
          <p className="opacity-75">
            &laquo;Dolce Freddo&raquo; MChJ
            <br />
            Toshkent shahri, O&apos;zbekiston
            <br />
            Elektron pochta: {site.email}
            <br />
            Telefon: {site.phone}
          </p>
        </section>

        <section>
          <h2 className="display display-tight mb-3 text-xl">Mualliflik huquqi</h2>
          <p className="opacity-75">
            Ushbu saytdagi barcha matn, rasm va dizayn elementlari
            &laquo;Dolce Freddo&raquo; MChJ ga tegishli. Ruxsatsiz ko&apos;chirish
            va tarqatish taqiqlanadi.
          </p>
        </section>

        <section>
          <h2 className="display display-tight mb-3 text-xl">Shaxsiy ma&apos;lumotlar</h2>
          <p className="opacity-75">
            Aloqa va franchayzing formalari orqali yuborilgan ma&apos;lumotlar
            faqat sizning murojaatingizga javob berish uchun ishlatiladi.
            Uchinchi shaxslarga berilmaydi. Ma&apos;lumotlaringizni
            o&apos;chirishni istasangiz, {site.email} manziliga yozing.
          </p>
        </section>

        <section>
          <h2 className="display display-tight mb-3 text-xl">Cookie fayllar</h2>
          <p className="opacity-75">
            Sayt kuzatuv cookie fayllaridan foydalanmaydi. Faqat sahifa
            to&apos;g&apos;ri ishlashi uchun zarur texnik ma&apos;lumotlar
            saqlanadi.
          </p>
        </section>
      </div>
    </div>
  );
}
