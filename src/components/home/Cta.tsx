import { Phone, Sparkles } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

export default function Cta() {
  return (
    <section className="bg-white px-5 pb-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.25rem] bg-gradient-to-br from-emerald-600 via-green-600 to-teal-700 p-10 text-center text-white shadow-2xl shadow-emerald-900/20 md:p-14">
        
        {/* Subtle Decorative Glows */}
        <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-300/15 blur-3xl" />

        {/* Top Pill Badge */}
        <div className="relative z-10 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-1.5 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur-md">
          <Sparkles className="h-3.5 w-3.5 text-emerald-200" />
          <span>২৪/৭ দ্রুত ও বিশ্বস্ত স্বাস্থ্যসেবা</span>
        </div>

        <h2 className="relative z-10 mt-5 text-3xl font-bold leading-tight text-white md:text-4xl">
          আপনার প্রিয়জনের যত্নে আজই পাশে পান আমাদের
        </h2>

        <p className="relative z-10 mx-auto mt-4 max-w-xl text-sm leading-relaxed text-emerald-50/90 md:text-base">
          এখনই সেবা বুক করুন অথবা কল করে আমাদের সাথে কথা বলুন — আমাদের কেয়ার টিম আপনার পাশে আছে।
        </p>

        <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-4">
          <PremiumButton href="/book" variant="white">
            সেবা বুক করুন
          </PremiumButton>

          <a
            href="tel:01XXXXXXXXX"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/40 bg-white/10 px-7 py-3.5 font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white hover:bg-white/20 active:translate-y-0"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover:scale-110">
              <Phone className="h-3.5 w-3.5 text-white" />
            </span>
            <span>কল করুন</span>
          </a>
        </div>
      </div>
    </section>
  );
}