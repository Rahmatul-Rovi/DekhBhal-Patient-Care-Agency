
import {
  Globe,
  HeartHandshake,
  Video,
  CheckCircle2,
  ShieldCheck,
  ArrowUpRight,
  Activity,
  Clock3,
  Stethoscope,
} from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

const points = [
  {
    title: "দেশের বাইরে থেকেও সেবা বুকিং",
    description: "বিদেশে বসেই বাবা-মায়ের প্রয়োজনীয় সেবা নিশ্চিত করুন।",
    icon: Globe,
  },
  {
    title: "ডাক্তার ও রিপোর্টের আপডেট",
    description: "ডাক্তারের পরামর্শ এবং মেডিকেল রিপোর্টের আপডেট পান।",
    icon: Activity,
  },
  {
    title: "নিয়মিত মাসিক প্যাকেজ",
    description: "প্রিয়জনের নিয়মিত যত্নের জন্য সুবিধাজনক প্যাকেজ।",
    icon: Clock3,
  },
  {
    title: "লাইভ ভিডিও কল",
    description: "দূরে থেকেও ভিডিও কলে প্রিয়জনের সাথে কথা বলুন।",
    icon: Video,
  },
];

export default function Expat() {
  return (
    <section
      id="expat"
      className="relative isolate overflow-hidden bg-gradient-to-b from-white via-emerald-50/60 to-emerald-50 py-20 sm:py-24 lg:py-28"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-emerald-300/20 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-teal-300/20 blur-[110px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">

        {/* LEFT SIDE - Premium Visual */}
        <div className="relative mx-auto flex w-full max-w-[540px] items-center justify-center lg:mx-0">

          {/* Outer Glow */}
          <div className="absolute inset-8 rounded-full bg-emerald-400/20 blur-[75px]" />

          {/* Main Card */}
          <div className="relative w-full max-w-[440px] overflow-hidden rounded-[2.5rem] border border-white/70 bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-800 p-7 text-white shadow-[0_30px_80px_-20px_rgba(5,150,105,0.4)] sm:p-10">

            {/* Decorative Background Shapes */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full border border-white/10" />
            <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-white/[0.05] blur-2xl" />

            {/* Top Label */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 text-xs font-semibold tracking-wide text-emerald-50 backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-lime-300" />
                DEKHBHAL CARE
              </span>

              <HeartHandshake className="h-6 w-6 text-white/80" />
            </div>

            {/* Main Illustration */}
            <div className="relative z-10 flex flex-col items-center py-12">

              {/* Rotating Rings */}
              <div className="absolute flex h-56 w-56 items-center justify-center rounded-full border border-dashed border-white/20 animate-[spin_30s_linear_infinite] sm:h-64 sm:w-64">
                <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full bg-lime-300 shadow-[0_0_15px_rgba(190,242,100,0.8)]" />
              </div>

              <div className="absolute h-48 w-48 rounded-full border border-white/10 sm:h-56 sm:w-56" />

              {/* Center Icon */}
              <div className="relative flex h-32 w-32 items-center justify-center rounded-[2.2rem] border border-white/25 bg-white/15 shadow-2xl backdrop-blur-xl transition-transform duration-500 hover:scale-105 sm:h-36 sm:w-36">
                <Globe
                  className="h-16 w-16 text-white"
                  strokeWidth={1.3}
                />

                <div className="absolute -bottom-4 -right-5 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-emerald-600 bg-white text-emerald-600 shadow-xl">
                  <HeartHandshake className="h-7 w-7" />
                </div>
              </div>

              {/* Main Text */}
              <div className="mt-10 text-center">
                <h3 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                  দূরত্ব শুধুই ভৌগোলিক
                </h3>

                <p className="mt-3 text-sm leading-7 text-emerald-50/85">
                  আপনি যেখানেই থাকুন,
                  <br />
                  প্রিয়জনের যত্নে আমরা আছি পাশে।
                </p>
              </div>
            </div>

            {/* Bottom Stats */}
            <div className="relative z-10 grid grid-cols-2 gap-3 border-t border-white/15 pt-6">
              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <Clock3 className="h-4 w-4 text-lime-200" />
                  <span className="text-xs font-medium text-emerald-50/80">
                    সেবা সময়
                  </span>
                </div>
                <p className="mt-2 text-xl font-bold">২৪/৭</p>
                <p className="mt-1 text-[11px] text-emerald-50/70">
                  সবসময় পাশে
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-lime-200" />
                  <span className="text-xs font-medium text-emerald-50/80">
                    সেবার মান
                  </span>
                </div>
                <p className="mt-2 text-xl font-bold">বিশ্বস্ত</p>
                <p className="mt-1 text-[11px] text-emerald-50/70">
                  যত্নে নিশ্চয়তা
                </p>
              </div>
            </div>

          </div>

          {/* Floating Video Call Card */}
          <div className="absolute -left-2 top-16 z-20 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/95 p-3.5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:-left-8 sm:top-20 sm:p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <Video className="h-5 w-5" />
            </div>

            <div>
              <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
                সরাসরি যুক্ত থাকুন
              </p>
              <p className="mt-0.5 text-xs font-bold text-gray-900 sm:text-sm">
                লাইভ ভিডিও কল
              </p>
            </div>
          </div>

          {/* Floating Care Card */}
          <div className="absolute -right-2 bottom-24 z-20 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/95 p-3.5 shadow-[0_15px_40px_-15px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:-right-8 sm:bottom-28 sm:p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-100 text-teal-700">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div>
              <p className="text-[10px] font-medium text-gray-500 sm:text-xs">
                নিরাপদ ও বিশ্বস্ত
              </p>
              <p className="mt-0.5 text-xs font-bold text-gray-900 sm:text-sm">
                যত্নে নিশ্চয়তা
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE - Content */}
        <div className="relative">

          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm">
            <Globe className="h-4 w-4" />
            প্রবাসীদের জন্য বিশেষ সেবা
          </div>

          {/* Heading */}
          <h2 className="mt-6 text-3xl font-extrabold leading-[1.3] tracking-tight text-gray-900 sm:text-4xl lg:text-[42px]">
            আপনি বিদেশে,
            <br />
            বাবা-মা দেশে?
            <span className="mt-2 block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              চিন্তা আমাদের হাতে ছেড়ে দিন।
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            প্রবাসে থেকেও প্রিয়জনের স্বাস্থ্যসেবা নিশ্চিত করুন। আপনার হয়ে
            আমরা ডাক্তার দেখানো, টেস্ট করানো এবং হাসপাতালের প্রয়োজনীয়
            কাজগুলোতে পাশে থাকব। দূরত্ব যেন কখনো যত্নের বাধা না হয়।
          </p>

          {/* Features */}
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {points.map((point, index) => {
              const Icon = point.icon;

              return (
                <div
                  key={point.title}
                  className="group flex gap-3 rounded-2xl border border-emerald-100/80 bg-white/80 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-white hover:shadow-[0_12px_30px_-15px_rgba(5,150,105,0.3)]"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 transition-all duration-300 group-hover:bg-emerald-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold leading-6 text-gray-900">
                      {point.title}
                    </h3>

                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-9 flex flex-wrap items-center gap-5">
            <PremiumButton href="/book">
              প্রবাসী প্যাকেজ জানুন
              <ArrowUpRight className="h-5 w-5" />
            </PremiumButton>

            <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
              <Stethoscope className="h-4 w-4 text-emerald-600" />
              <span>প্রিয়জনের যত্নে বিশ্বস্ত সঙ্গী</span>
            </div>
          </div>

          {/* Trust Note */}
          <div className="mt-8 flex items-center gap-3 border-t border-emerald-100 pt-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <CheckCircle2 className="h-5 w-5" />
            </div>

            <p className="text-sm leading-6 text-gray-600">
              আপনার পরিবারের যত্নে
              <span className="font-bold text-emerald-700">
                {" "}বিশ্বস্ত ও আন্তরিক সেবা।
              </span>
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
