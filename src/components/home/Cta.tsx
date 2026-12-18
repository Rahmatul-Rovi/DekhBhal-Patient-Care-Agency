
import {
  Phone,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Heart,
} from "lucide-react";

import PremiumButton from "@/components/shared/PremiumButton";

export default function Cta() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-white via-emerald-50/50 to-teal-50/60 px-5 py-20 sm:py-24">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-200/30 blur-[110px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-teal-200/30 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">

        {/* Main CTA Card */}
        <div className="group relative overflow-hidden rounded-[2rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50 to-teal-50 px-6 py-14 text-center shadow-[0_25px_70px_-30px_rgba(5,150,105,0.25)] transition-all duration-500 hover:shadow-[0_30px_80px_-25px_rgba(5,150,105,0.3)] sm:rounded-[2.5rem] sm:px-12 sm:py-16 md:px-16">

          {/* Decorative Glows */}
          <div className="pointer-events-none absolute -right-28 -top-32 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl transition-transform duration-1000 group-hover:scale-125" />
          <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-teal-200/30 blur-3xl" />

          {/* Decorative Rings */}
          <div className="pointer-events-none absolute -right-12 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-emerald-200/40 lg:block" />
          <div className="pointer-events-none absolute -right-4 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full border border-teal-200/50 lg:block" />
          <div className="pointer-events-none absolute -right-20 top-1/2 hidden h-96 w-96 -translate-y-1/2 rounded-full border border-emerald-200/30 lg:block" />

          {/* Floating Decorative Icons */}
          <div className="pointer-events-none absolute right-12 top-12 hidden h-12 w-12 items-center justify-center rounded-2xl border border-emerald-100 bg-white/80 text-emerald-600 shadow-sm backdrop-blur-md lg:flex">
            <Heart className="h-6 w-6" />
          </div>

          <div className="pointer-events-none absolute bottom-12 left-12 hidden h-12 w-12 items-center justify-center rounded-2xl border border-emerald-100 bg-white/80 text-emerald-600 shadow-sm backdrop-blur-md lg:flex">
            <ShieldCheck className="h-6 w-6" />
          </div>

          {/* Content */}
          <div className="relative z-10 mx-auto max-w-3xl">

            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/90 px-5 py-2 text-xs font-bold tracking-wide text-emerald-700 shadow-sm sm:text-sm">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span>আপনার পরিবারের যত্নে আমরা আছি</span>
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            </div>

            {/* Heading */}
            <h2 className="mt-7 text-3xl font-extrabold leading-snug tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
              আপনার প্রিয়জনের যত্নে
              <span className="mt-2 block bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
                আজই পাশে পান আমাদের
              </span>
            </h2>

            {/* Description */}
            <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base md:text-lg">
              আপনার পরিবারের প্রিয় মানুষটির যত্ন ও সহযোগিতার দায়িত্ব
              আমাদের দিন। সহজেই সেবা বুক করুন, আর নিশ্চিন্তে থাকুন।
            </p>

            {/* Trust Highlights */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-semibold text-gray-600 sm:text-sm">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-600" />
                যাচাইকৃত সেবাকর্মী
              </span>

              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-emerald-600" />
                আন্তরিক সেবা
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

              <PremiumButton href="/book" variant="white">
                <span className="inline-flex items-center gap-2">
                  সেবা বুক করুন
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </PremiumButton>

              <a
                href="tel:01897601257"
                className="group inline-flex items-center justify-center gap-3 rounded-full border border-emerald-200 bg-white px-7 py-3.5 text-sm font-bold text-emerald-700 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-lg hover:shadow-emerald-100/70 active:translate-y-0 sm:text-base"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 transition-all duration-300 group-hover:rotate-12 group-hover:bg-emerald-200">
                  <Phone className="h-4 w-4 text-emerald-700" />
                </span>
                কল করে কথা বলুন
              </a>
            </div>

            {/* Bottom Message */}
            <div className="mt-10 border-t border-emerald-200/70 pt-6">
              <p className="text-xs font-semibold tracking-wide text-emerald-700 sm:text-sm">
                যত্ন, বিশ্বাস ও আন্তরিকতা — আপনার পরিবারের পাশে Dekhbhal
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
