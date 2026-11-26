import { Phone } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

export default function Cta() {
  return (
    <section className="bg-white px-5 pb-20">
      <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-r from-emerald-400 to-green-500 p-10 text-center shadow-2xl shadow-emerald-300/50 md:p-14">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          আপনার প্রিয়জনের যত্নে আজই পাশে পান আমাদের
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-emerald-50">
          এখনই সেবা বুক করুন অথবা কল করে আমাদের সাথে কথা বলুন।
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <PremiumButton href="/book" variant="white">সেবা বুক করুন</PremiumButton>
          <a
            href="tel:01XXXXXXXXX"
            className="inline-flex items-center gap-2 rounded-full border-2 border-white/80 px-7 py-3.5 font-semibold text-white transition hover:bg-white/15"
          >
            <Phone className="h-5 w-5" /> কল করুন
          </a>
        </div>
      </div>
    </section>
  );
}