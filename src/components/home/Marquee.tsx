import { MapPin, Sparkles } from "lucide-react";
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
    <div className="marquee group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div
        className={`marquee-track flex w-max group-hover:[animation-play-state:paused] ${
          slow ? "slow" : ""
        } ${reverse ? "reverse" : ""}`}
      >
        {/* একই জিনিস দুইবার, যাতে লুপ মসৃণ হয় */}
        <div className="flex shrink-0 items-center gap-4 pr-4">{children}</div>
        <div className="flex shrink-0 items-center gap-4 pr-4" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function Marquee() {
  const areas = dhakaAreas.filter((a) => !a.startsWith("অন্যান্য"));

  return (
    <section className="relative overflow-hidden border-y border-emerald-100/80 bg-gradient-to-b from-emerald-50/40 via-white to-emerald-50/30 py-16">
      {/* হেডার অংশ */}
      <div className="mx-auto max-w-4xl px-5 text-center">
        <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 bg-emerald-50 px-3.5 py-1 text-xs font-semibold text-emerald-700 shadow-2xs">
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          <span>সেবা ও কভারেজ এলাকা</span>
        </div>

        <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl md:text-4xl">
          আমরা যেসব <span className="text-emerald-600">সেবা দিই</span> ও যেসব{" "}
          <span className="text-emerald-600">এলাকায় আছি</span>
        </h2>

        <div className="mx-auto mt-4 flex items-center justify-center gap-1.5">
          <span className="h-1.5 w-12 rounded-full bg-gradient-to-r from-emerald-400 to-green-600" />
          <span className="h-1.5 w-3 rounded-full bg-emerald-300" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
        </div>
      </div>

      {/* মার্কি স্লাইডার অংশ */}
      <div className="mt-10 space-y-5">
        {/* সেবা: ডান থেকে বামে */}
        <Row>
          {services.map((s) => (
            <div
              key={s.key}
              className="group/card inline-flex cursor-pointer items-center gap-3.5 whitespace-nowrap rounded-2xl border border-emerald-100/90 bg-white/90 px-5 py-3.5 shadow-sm shadow-emerald-900/5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-500/10"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow-sm shadow-emerald-500/30 transition-transform duration-300 group-hover/card:scale-105">
                <s.icon className="h-5 w-5" />
              </span>
              <span className="text-base font-bold text-slate-800 sm:text-lg">
                {s.title}
              </span>
            </div>
          ))}
        </Row>

        {/* ঢাকার এলাকা: বাম থেকে ডানে */}
        <Row slow reverse>
          {areas.map((a) => (
            <div
              key={a}
              className="inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap rounded-full border border-emerald-200/70 bg-emerald-50/70 px-5 py-2.5 text-sm font-semibold text-emerald-900 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:bg-emerald-100/80 hover:shadow-sm sm:text-base"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600">
                <MapPin className="h-3.5 w-3.5" />
              </span>
              <span>{a}</span>
            </div>
          ))}
        </Row>
      </div>
    </section>
  );
}