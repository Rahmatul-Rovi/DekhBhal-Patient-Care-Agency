import { MapPin } from "lucide-react";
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
    <div className="marquee">
      <div
        className={`marquee-track ${slow ? "slow" : ""} ${reverse ? "reverse" : ""}`}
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
    <section className="border-y border-emerald-100 bg-white py-8">
      <div className="mx-auto max-w-7xl px-5 text-center">
        <p className="text-sm font-semibold tracking-wide text-emerald-600">
          আমরা যেসব সেবা দিই ও যেসব এলাকায় আছি
        </p>
      </div>

      <div className="mt-6 space-y-4">
        {/* সেবা: ডান থেকে বামে */}
        <Row>
          {services.map((s) => (
            <span
              key={s.key}
              className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-full border border-emerald-100 bg-gradient-to-r from-emerald-50 to-white px-5 py-2.5 text-[15px] font-semibold text-emerald-800 shadow-sm"
            >
              <s.icon className="h-5 w-5 text-emerald-600" />
              {s.title}
            </span>
          ))}
        </Row>

        {/* ঢাকার এলাকা: বাম থেকে ডানে */}
        <Row slow reverse>
          {areas.map((a) => (
            <span
              key={a}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-emerald-600/10 px-4 py-2 text-sm font-medium text-gray-700"
            >
              <MapPin className="h-4 w-4 text-emerald-600" />
              {a}
            </span>
          ))}
        </Row>
      </div>
    </section>
  );
}