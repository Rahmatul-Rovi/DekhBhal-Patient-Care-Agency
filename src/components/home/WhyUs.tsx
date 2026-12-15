import {
  ShieldCheck,
  Camera,
  Clock,
  Wallet,
  Users,
  FileText,
  Heart,
  ArrowRight,
} from "lucide-react";

const items = [
  {
    icon: ShieldCheck,
    title: "যাচাইকৃত সেবাকর্মী",
    desc: "NID, ছবি ও রেফারেন্স যাচাই করেই কাউকে কাজে নেওয়া হয়।",
    color: "emerald",
  },
  {
    icon: Camera,
    title: "রিয়েল-টাইম আপডেট",
    desc: "সেবার প্রতিটি ধাপের খবর ও ছবি পরিবার সরাসরি দেখতে পায়।",
    color: "blue",
  },
  {
    icon: FileText,
    title: "রিপোর্ট ও প্রেসক্রিপশন",
    desc: "ডাক্তারের প্রেসক্রিপশন ও টেস্ট রিপোর্ট অনলাইনে সংরক্ষিত থাকে।",
    color: "violet",
  },
  {
    icon: Clock,
    title: "২৪/৭ সহায়তা",
    desc: "দিন বা রাত, জরুরি প্রয়োজনে আমরা যোগাযোগের জন্য প্রস্তুত।",
    color: "amber",
  },
  {
    icon: Wallet,
    title: "স্বচ্ছ খরচ",
    desc: "আগে থেকেই খরচ জানানো হয়, লুকানো কোনো চার্জ নেই।",
    color: "cyan",
  },
  {
    icon: Users,
    title: "পরিবারের মতো যত্ন",
    desc: "রোগীকে আপন মানুষের মতো সম্মান ও ভালোবাসা দিয়ে দেখা হয়।",
    color: "rose",
  },
];

const colorStyles: Record<string, string> = {
  emerald:
    "bg-emerald-100 text-emerald-600 group-hover:bg-emerald-200 group-hover:text-emerald-700",
  blue: "bg-blue-100 text-blue-600 group-hover:bg-blue-200 group-hover:text-blue-700",
  violet:
    "bg-violet-100 text-violet-600 group-hover:bg-violet-200 group-hover:text-violet-700",
  amber:
    "bg-amber-100 text-amber-600 group-hover:bg-amber-200 group-hover:text-amber-700",
  cyan: "bg-cyan-100 text-cyan-600 group-hover:bg-cyan-200 group-hover:text-cyan-700",
  rose: "bg-rose-100 text-rose-600 group-hover:bg-rose-200 group-hover:text-rose-700",
};

function FeatureCard({ item }: { item: (typeof items)[number] }) {
  const Icon = item.icon;

  return (
    <div className="why-card group flex w-[300px] shrink-0 items-start gap-4 rounded-2xl border border-emerald-100/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:bg-emerald-50/80 hover:shadow-xl hover:shadow-emerald-100/60 sm:w-[360px] sm:p-6">
      <div
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 group-hover:scale-110 ${colorStyles[item.color]}`}
      >
        <Icon className="h-7 w-7" strokeWidth={1.8} />
      </div>

      <div>
        <h3 className="text-base font-bold text-gray-900 transition-colors duration-300 group-hover:text-emerald-700 sm:text-lg">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-7 text-gray-600">
          {item.desc}
        </p>

        <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-emerald-600 opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100">
          <span>বিশ্বাস ও যত্ন</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </div>
      </div>
    </div>
  );
}

export default function WhyUs() {
  const firstRow = items.slice(0, 3);
  const secondRow = items.slice(3, 6);

  return (
    <section
      id="why"
      className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/40 to-white py-20 md:py-24"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-20 h-72 w-72 rounded-full bg-emerald-100/40 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-green-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-sm">
            <Heart className="h-4 w-4 fill-emerald-500 text-emerald-500" />
            কেন দেখভাল
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-4xl md:text-5xl">
            কেন{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-green-500 bg-clip-text text-transparent">
              দেখভালকে
            </span>{" "}
            বিশ্বাস করবেন?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-600 sm:text-base">
            আপনার প্রিয়জনের যত্নে বিশ্বাস, নিরাপত্তা ও ভালোবাসা —
            প্রতিটি মুহূর্তে আমরা আছি আপনার পাশে।
          </p>
        </div>

        {/* Moving Cards */}
        <div className="mt-14 space-y-6">
          {/* First row: Right to Left */}
          <div className="why-marquee overflow-hidden">
            <div className="why-track why-track-left flex w-max gap-5 py-3">
              {[...firstRow, ...firstRow, ...firstRow].map((item, index) => (
                <FeatureCard
                  key={`${item.title}-${index}`}
                  item={item}
                />
              ))}
            </div>
          </div>

          {/* Second row: Left to Right */}
          <div className="why-marquee overflow-hidden">
            <div className="why-track why-track-right flex w-max gap-5 py-3">
              {[...secondRow, ...secondRow, ...secondRow].map(
                (item, index) => (
                  <FeatureCard
                    key={`${item.title}-${index}`}
                    item={item}
                  />
                )
              )}
            </div>
          </div>
        </div>

        {/* Bottom trust message */}
        <div className="mt-12 flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-emerald-100 bg-white/80 px-5 py-3 shadow-sm backdrop-blur-sm">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
            </div>

            <p className="text-xs font-medium text-gray-700 sm:text-sm">
              নিরাপদ সেবা, স্বচ্ছতা এবং পরিবারের মতো যত্ন
            </p>
          </div>
        </div>
      </div>

      {/* Marquee Animation */}
      <style jsx>{`
        .why-marquee {
          width: 100%;
        }

        .why-track {
          animation-duration: 35s;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }

        .why-track-left {
          animation-name: moveLeft;
        }

        .why-track-right {
          animation-name: moveRight;
        }

        .why-marquee:hover .why-track {
          animation-play-state: paused;
        }

        @keyframes moveLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333333%);
          }
        }

        @keyframes moveRight {
          from {
            transform: translateX(-33.333333%);
          }
          to {
            transform: translateX(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .why-track {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}