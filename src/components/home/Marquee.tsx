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