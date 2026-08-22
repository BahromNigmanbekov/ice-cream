import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <div className="grid min-h-[80svh] place-items-center edge">
      <div className="text-center">
        <p className="display display-wide text-[clamp(5rem,22vw,16rem)] leading-none">
          404
        </p>
        <p className="mt-4 text-sm opacity-70">
          Bunday sahifa yo&apos;q. Balki erib ketgandir.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 border-[1.5px] border-ink px-7 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ease-smooth hover:bg-ink hover:text-paper"
        >
          Bosh sahifaga qaytish
          <ArrowUpRight size={17} />
        </Link>
      </div>
    </div>
  );
}
