
import {
  Stethoscope,
  FlaskConical,
  Hospital,
  BedDouble,
  House,
  Ambulance,
  ArrowUpRight,
  HeartPulse,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: Stethoscope,
    title: "ডাক্তার ভিজিটে সহায়তা",
    desc: "রোগীকে বাসা থেকে ডাক্তারের চেম্বারে নেওয়া, সিরিয়াল ধরা, ডাক্তারের কথা বুঝে পরিবারকে জানানো।",
    number: "01",
  },
  {
    icon: FlaskConical,
    title: "টেস্ট ও রিপোর্ট সহায়তা",
    desc: "রক্ত, এক্স-রে, আলট্রাসনো সহ সব টেস্ট করানো এবং রিপোর্ট সংগ্রহ করে পৌঁছে দেওয়া।",
    number: "02",
  },
  {
    icon: Hospital,
    title: "হাসপাতাল ভর্তি সহায়তা",
    desc: "ভর্তির ফর্ম, কাগজপত্র, কেবিন বা বেডের ব্যবস্থায় সম্পূর্ণ সহযোগিতা।",
    number: "03",
  },
  {
    icon: BedDouble,
    title: "হাসপাতালে অ্যাটেনড্যান্ট",
    desc: "ভর্তি রোগীর পাশে দিনে বা রাতে সার্বক্ষণিক থেকে সেবা, খাবার ও ওষুধের দেখভাল।",
    number: "04",
  },
  {
    icon: House,
    title: "বাসায় কেয়ার সেবা",
    desc: "বয়স্ক বা অসুস্থ রোগীর বাসায় নিয়মিত যত্ন, সঙ্গ ও দৈনন্দিন কাজে সহায়তা।",
    number: "05",
  },
  {
    icon: Ambulance,
    title: "যাতায়াত সহায়তা",
    desc: "হাসপাতালে আসা-যাওয়া, হুইলচেয়ার ও নিরাপদ পরিবহনের ব্যবস্থায় সাহায্য।",
    number: "06",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/30 to-white py-20 sm:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-green-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-900/5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100">
              <HeartPulse className="h-4 w-4 text-emerald-600" />
            </span>

            <span className="text-sm font-bold text-emerald-700">
              আমাদের সেবা
            </span>

            <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          </div>

          <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            রোগীর প্রয়োজনে{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 bg-clip-text text-transparent">
              যা যা লাগে
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            ডাক্তারের কাছে যাওয়া থেকে হাসপাতালে থাকা পর্যন্ত,
            রোগীর প্রতিটি প্রয়োজন ও যত্নে আমরা আছি আপনার পাশে।
            নির্ভরযোগ্য সেবা, আন্তরিকতা ও ভালোবাসায়।
          </p>

          {/* Decorative Divider */}
          <div className="mt-7 flex items-center justify-center gap-2">
            <span className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-green-600" />
            <span className="h-1 w-5 rounded-full bg-emerald-300" />
            <span className="h-1 w-2 rounded-full bg-emerald-200" />
          </div>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.number}
              className="group relative overflow-hidden rounded-3xl border border-emerald-100/80 bg-white p-6 shadow-[0_4px_24px_rgba(16,185,129,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-[0_20px_50px_rgba(16,185,129,0.12)] sm:p-7"
            >
              {/* Top Accent */}
              <div className="absolute left-0 top-0 h-1 w-0 bg-gradient-to-r from-emerald-400 to-green-600 transition-all duration-500 group-hover:w-full" />

              {/* Card Number */}
              <div className="absolute right-6 top-6 text-4xl font-black text-emerald-50 transition-all duration-300 group-hover:text-emerald-200/80">
                {s.number}
              </div>

              {/* Icon */}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-green-100 text-emerald-600 transition-all duration-500 group-hover:rotate-3 group-hover:scale-110 group-hover:from-emerald-200 group-hover:to-green-300 group-hover:text-emerald-800 group-hover:shadow-lg group-hover:shadow-emerald-500/15">
                <s.icon className="h-7 w-7 transition-transform duration-300 group-hover:scale-110" />
              </div>

              {/* Content */}
              <h3 className="relative mt-6 text-lg font-extrabold leading-snug text-slate-800 transition-colors duration-300 group-hover:text-emerald-800 sm:text-xl">
                {s.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500 transition-colors duration-300 group-hover:text-slate-600 sm:text-[15px]">
                {s.desc}
              </p>

              {/* Bottom Indicator */}
              <div className="mt-6 flex items-center justify-between border-t border-emerald-100/70 pt-5 transition-colors duration-300 group-hover:border-emerald-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-500" />

                  <span className="text-xs font-semibold text-slate-500 transition-colors duration-300 group-hover:text-emerald-700">
                    আন্তরিক ও নির্ভরযোগ্য সেবা
                  </span>
                </div>

                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-emerald-500 group-hover:text-white group-hover:shadow-md group-hover:shadow-emerald-500/20">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-5 py-4 shadow-sm transition-all duration-300 hover:border-emerald-300 hover:bg-emerald-50/70 hover:shadow-md sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white">
              <HeartPulse className="h-5 w-5" />
            </div>

            <div>
              <p className="text-sm font-bold text-slate-800">
                আপনার প্রিয়জনের যত্নে আমরা আছি
              </p>

              <p className="mt-1 text-xs text-slate-500">
                সেবা সম্পর্কে জানতে আমাদের সাথে যোগাযোগ করুন।
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
