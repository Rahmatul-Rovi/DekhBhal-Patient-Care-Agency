
import {
  ClipboardList,
  UserCheck,
  HeartPulse,
  BellRing,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "সেবা বুক করুন",
    desc: "ওয়েবসাইটে রোগীর তথ্য, কী সেবা লাগবে, কোথায় ও কখন লাগবে তা জানান।",
  },
  {
    icon: UserCheck,
    title: "সেবাকর্মী নির্ধারণ",
    desc: "আমরা আপনার প্রয়োজন অনুযায়ী যাচাইকৃত ও অভিজ্ঞ একজন সেবাকর্মী ঠিক করি।",
  },
  {
    icon: HeartPulse,
    title: "যত্ন ও সেবা শুরু",
    desc: "সেবাকর্মী রোগীর কাছে পৌঁছে ডাক্তার, টেস্ট বা হাসপাতালের সব কাজ করেন।",
  },
  {
    icon: BellRing,
    title: "আপডেট পান",
    desc: "প্রতিটি ধাপের খবর, ছবি ও রিপোর্ট আপনি যেখানেই থাকুন সেখানেই পাবেন।",
  },
];

const bengaliNumbers = ["১", "২", "৩", "৪"];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-emerald-50/30 py-20 sm:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-green-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-900/5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100">
              <Sparkles className="h-4 w-4 text-emerald-600" />
            </span>

            <span className="text-sm font-bold text-emerald-700">
              সহজ প্রক্রিয়া
            </span>
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            মাত্র ৪ ধাপে{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 bg-clip-text text-transparent">
              সেবা গ্রহণ
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            আপনার প্রিয়জনের যত্ন নেওয়া এখন আরও সহজ।
            বুকিং থেকে শুরু করে সেবা সম্পন্ন হওয়া পর্যন্ত
            প্রতিটি ধাপে আমরা থাকছি আপনার পাশে।
          </p>

          {/* Decorative Divider */}
          <div className="mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-green-600" />
            <span className="h-1 w-5 rounded-full bg-emerald-300" />
            <span className="h-1 w-2 rounded-full bg-emerald-200" />
          </div>
        </div>

        {/* Steps Grid */}
        <div className="relative mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {/* Connecting Line */}
          <div className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-10 hidden h-0.5 bg-gradient-to-r from-emerald-200 via-green-300 to-emerald-200 lg:block" />

          {steps.map((s, i) => (
            <div
              key={s.title}
              className="group relative rounded-3xl border border-emerald-100/80 bg-white p-7 text-center shadow-[0_4px_24px_rgba(16,185,129,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_45px_rgba(16,185,129,0.12)]"
            >
              {/* Step Number */}
              <div className="absolute -top-4 left-1/2 z-10 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-gradient-to-br from-emerald-500 to-green-600 text-sm font-extrabold text-white shadow-md shadow-emerald-500/20 transition-all duration-300 group-hover:scale-110 group-hover:from-emerald-400 group-hover:to-teal-500">
                {bengaliNumbers[i]}
              </div>

              {/* Background Number */}
              <span className="absolute right-5 top-5 text-4xl font-black text-emerald-50 transition-colors duration-300 group-hover:text-emerald-100/80">
                0{i + 1}
              </span>

              {/* Icon */}
              <div className="relative mx-auto mt-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-600 transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:from-emerald-200 group-hover:to-green-300 group-hover:text-emerald-800 group-hover:shadow-lg group-hover:shadow-emerald-500/15">
                <s.icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Title */}
              <h3 className="relative mt-6 text-lg font-extrabold text-slate-800 transition-colors duration-300 group-hover:text-emerald-800">
                {s.title}
              </h3>

              {/* Description */}
              <p className="mt-3 text-sm leading-7 text-slate-500 transition-colors duration-300 group-hover:text-slate-600">
                {s.desc}
              </p>

              {/* Bottom Indicator */}
              <div className="mt-6 flex items-center justify-center gap-2 border-t border-emerald-50 pt-5 transition-colors duration-300 group-hover:border-emerald-200">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />

                <span className="text-xs font-semibold text-emerald-700">
                  সহজ ও নির্ভরযোগ্য
                </span>

                <ArrowUpRight className="h-3.5 w-3.5 text-emerald-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-14 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/90 px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-md sm:px-7">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white">
              <HeartPulse className="h-5 w-5" />
            </div>

            <div className="text-left">
              <p className="text-sm font-bold text-slate-800">
                আপনার যত্ন, আমাদের অঙ্গীকার
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500">
                প্রতিটি ধাপে আন্তরিকতা ও নির্ভরযোগ্য সেবা।
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
