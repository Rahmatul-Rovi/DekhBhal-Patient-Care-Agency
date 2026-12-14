import { MapPin } from "lucide-react";
import { services, dhakaAreas } from "@/lib/services";

function Row({ children, slow = false }: { children: React.ReactNode; slow?: boolean }) {
  return (
    <div className="marquee">
      <div className={`marquee-track ${slow ? "slow" : ""}`}>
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