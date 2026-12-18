import Link from "next/link";

type LogoProps = {
  className?: string;
  showSubtext?: boolean;
};

export default function Logo({ className = "", showSubtext = true }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="দেখভাল হোম"
      className={`group inline-flex shrink-0 items-center gap-3 select-none ${className}`}
    >
      {/* Care Emblem SVG (Heart + Two Figures + Leaf) */}
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50/80 ring-1 ring-emerald-200/70 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 120 120"
          className="h-10 w-10"
          role="img"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="dekhbhalDarkGreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1f6f3b" />
              <stop offset="100%" stopColor="#134e2a" />
            </linearGradient>
            <linearGradient id="dekhbhalLightGreen" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#58b863" />
              <stop offset="100%" stopColor="#2e8b47" />
            </linearGradient>
          </defs>

          {/* Left person head */}
          <circle cx="44" cy="25" r="10.5" fill="url(#dekhbhalDarkGreen)" />
          {/* Right person head */}
          <circle cx="74" cy="31" r="9.5" fill="url(#dekhbhalLightGreen)" />

          {/* Left outer embrace (heart/shield left half) */}
          <path
            d="M59 103 C31 87, 17 69, 19 48 C20 35, 30 30, 39 36 C45 40, 50 45, 55 48 C42 52, 33 61, 33 74 C33 82, 41 85, 52 82 L57 81 L57 103 Z"
            fill="url(#dekhbhalDarkGreen)"
          />

          {/* Right outer embrace (heart/shield right half) */}
          <path
            d="M61 103 L61 81 L68 82 C79 85, 87 82, 87 74 C87 63, 80 56, 71 53 C77 45, 86 42, 95 45 C101 47, 103 55, 98 61 C94 65, 90 63, 91 58 C92 55, 89 53, 86 55 C94 64, 96 78, 86 90 C79 97, 70 101, 61 103 Z"
            fill="url(#dekhbhalLightGreen)"
          />

          {/* Inner arms cradling the center */}
          <path
            d="M37 42 C46 47, 56 51, 68 53 C74 54, 77 59, 73 64 C69 68, 61 69, 53 69 C45 69, 41 64, 43 59 L48 61 C54 63, 62 62, 66 59 C60 57, 48 54, 37 49 Z"
            fill="url(#dekhbhalDarkGreen)"
          />

          {/* Center leaf / sprout inside heart */}
          <path
            d="M60 76 C56 64, 62 53, 75 49 C76 61, 70 71, 60 76 Z"
            fill="#47a857"
          />
          <path
            d="M61 74 C65 65, 69 59, 73 54"
            stroke="#ffffff"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-[23px] font-extrabold tracking-tight text-[#124926] sm:text-[25px]">
          দেখ<span className="text-[#2e8b47]">ভাল</span>
        </span>
        {showSubtext && (
          <span className="mt-1 text-[10px] font-bold tracking-[0.26em] text-[#1f6f3b]/85">
            DEKHBHAL
          </span>
        )}
      </div>
    </Link>
  );
}