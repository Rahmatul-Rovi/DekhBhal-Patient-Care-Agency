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