
import { MapPin, Sparkles, ArrowUpRight } from "lucide-react";
import { services, dhakaAreas } from "@/lib/services";

function Row({
  children,
  slow = false,
  reverse = false,
}: {
  children: React.ReactNode;
  slow?: boolean;
  reverse?: boolean;
}) {
  return (
    <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      <div
        className={`marquee-track flex w-max group-hover:[animation-play-state:paused] ${
          slow ? "slow" : ""
        } ${reverse ? "reverse" : ""}`}
      >
        <div className="flex shrink-0 items-center gap-5 pr-5">
          {children}
        </div>

        <div
          className="flex shrink-0 items-center gap-5 pr-5"
          aria-hidden="true"
        >
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Marquee() {
  const areas = dhakaAreas.filter(
    (area) => !area.startsWith("অন্যান্য")
  );

  return (
    <section className="relative overflow-hidden border-y border-emerald-100 bg-gradient-to-b from-white via-emerald-50/60 to-white py-16 sm:py-20">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-green-200/20 blur-3xl" />

      {/* Section Header */}
      <div className="relative mx-auto max-w-5xl px-5 text-center">

        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 shadow-sm shadow-emerald-900/5 backdrop-blur-md">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100">
            <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
          </span>

          <span className="text-xl font-bold tracking-wide text-emerald-700 sm:text-sm">
            আমাদের সেবা ও কভারেজ
          </span>

          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
        </div>

        <h2 className="text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
          আপনার পাশে{" "}
          <span className="bg-gradient-to-r from-emerald-500 via-green-600 to-teal-600 bg-clip-text text-transparent">
            প্রতিটি পদক্ষেপে
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-xl leading-7 text-slate-500 sm:text-base">
          আধুনিক ও নির্ভরযোগ্য সেবার মাধ্যমে আমরা পৌঁছে যাচ্ছি
          ঢাকার বিভিন্ন এলাকায়। আপনার প্রয়োজনেই আমাদের সেবা।
        </p>

        {/* Decorative Divider */}
        <div className="mt-7 flex items-center justify-center gap-2">
          <span className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-green-600" />
          <span className="h-1 w-5 rounded-full bg-emerald-300" />
          <span className="h-1 w-2 rounded-full bg-emerald-200" />
        </div>
      </div>

      {/* Marquee Content */}
      <div className="relative mt-12 space-y-6 sm:mt-14 sm:space-y-8">

        {/* Services Marquee */}
        <div>
          <div className="mb-4 flex items-center justify-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <p className="text-xl font-bold uppercase tracking-[0.2em] text-emerald-700">
              Our Services
            </p>
          </div>

          <Row>
            {services.map((s) => (
              <div
                key={s.key}
                className="group/card inline-flex cursor-pointer items-center gap-4 rounded-2xl border border-emerald-100 bg-white px-5 py-4 shadow-[0_4px_20px_rgba(16,185,129,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_12px_30px_rgba(16,185,129,0.13)] sm:px-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/20 transition-all duration-300 group-hover/card:rotate-3 group-hover/card:scale-110">
                  <s.icon className="h-5 w-5" />
                </span>

                <span className="text-sm font-bold text-slate-800 transition-colors duration-300 group-hover/card:text-emerald-700 sm:text-base">
                  {s.title}
                </span>

                <ArrowUpRight className="ml-1 h-4 w-4 text-emerald-400 opacity-0 transition-all duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:opacity-100" />
              </div>
            ))}
          </Row>
        </div>

        {/* Dhaka Areas Marquee */}
        <div>
          <div className="mb-4 flex items-center justify-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-emerald-600" />
            <p className="text-xl font-bold uppercase tracking-[0.2em] text-emerald-700">
              Coverage Areas
            </p>
          </div>

          <Row slow reverse>
            {areas.map((area) => (
              <div
                key={area}
                className="group/area inline-flex cursor-pointer items-center gap-3 rounded-full border border-emerald-200/70 bg-white/80 px-5 py-3 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:bg-emerald-50 hover:shadow-md hover:shadow-emerald-500/10 sm:px-6"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 transition-all duration-300 group-hover/area:bg-emerald-500 group-hover/area:text-white">
                  <MapPin className="h-4 w-4" />
                </span>

                <span className="whitespace-nowrap text-sm font-semibold text-slate-700 transition-colors duration-300 group-hover/area:text-emerald-800 sm:text-base">
                  {area}
                </span>
              </div>
            ))}
          </Row>
        </div>
      </div>

      {/* Bottom Note */}
      <div className="relative mt-10 flex justify-center px-5 sm:mt-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white/80 px-4 py-2 shadow-sm">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>

          <span className="text-xl font-medium text-slate-500 sm:text-sm">
            আপনার এলাকায় সেবা পেতে আমাদের সাথে যোগাযোগ করুন
          </span>
        </div>
      </div>
    </section>
  );
}
