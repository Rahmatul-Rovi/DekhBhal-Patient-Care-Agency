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
      <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50/75 ring-1 ring-emerald-200/70 transition-transform duration-200 group-hover:scale-105">
        <svg
          viewBox="0 0 220 220"
          className="h-11 w-11"
          role="img"
          aria-hidden="true"
        >
          {/* Left taller figure head */}
          <ellipse cx="94" cy="49" rx="18" ry="22" fill="#2d7d38" />

          {/* Right figure head */}
          <ellipse cx="136" cy="60" rx="16.5" ry="19.5" fill="#4ea854" />

          {/* Left outer curved embrace */}
          <path
            d="M108 190 C70 171, 46 140, 48 103 C49 85, 58 74, 71 69 C63 83, 64 103, 76 119 C88 135, 108 143, 128 145 C135 146, 138 153, 134 159 C129 165, 117 165, 105 162 L108 190 Z"
            fill="#4ea854"
          />

          {/* Left inner torso & upper arm */}
          <path
            d="M74 74 C88 73, 103 78, 118 85 C124 88, 131 90, 138 91 C126 98, 119 108, 116 121 C106 116, 97 110, 91 103 C84 114, 88 128, 104 137 L74 128 C68 109, 68 89, 74 74 Z"
            fill="#2d7d38"
          />

          {/* Lower-left heart base */}
          <path
            d="M105 190 C84 176, 63 155, 52 128 C68 146, 86 157, 104 162 Z"
            fill="#38893d"
          />

          {/* Right outer embrace & shoulder arc */}
          <path
            d="M114 190 L115 164 C136 161, 155 151, 171 135 C163 162, 143 180, 114 190 Z"
            fill="#76ba78"
          />

          {/* Right shoulder / arm wrap */}
          <path
            d="M153 75 C168 79, 177 92, 175 106 C173 116, 164 121, 155 118 C148 115, 146 107, 150 101 C154 96, 157 90, 153 75 Z"
            fill="#2d7d38"
          />

          {/* Right inner torso cradling leaf */}
          <path
            d="M119 116 C128 100, 144 92, 162 93 C161 113, 153 130, 138 142 C130 148, 121 152, 113 153 L115 142 C128 139, 139 131, 145 119 C136 124, 127 125, 119 116 Z"
            fill="#4ea854"
          />

          {/* Center leaf inside the negative-space heart */}
          <path
            d="M114 139 C112 114, 126 95, 153 90 C155 115, 141 135, 114 139 Z"
            fill="#57ad5a"
          />
          <path
            d="M116 136 C126 120, 136 109, 148 99"
            stroke="#ffffff"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-[23px] font-black tracking-tight text-[#174d24] sm:text-[25px]">
          দেখভাল
        </span>
        {showSubtext && (
          <span className="mt-1 text-[10px] font-extrabold tracking-[0.26em] text-[#174d24]/90">
            DEKHBHAL
          </span>
        )}
      </div>
    </Link>
  );
}