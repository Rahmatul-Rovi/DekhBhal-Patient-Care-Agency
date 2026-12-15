import {
  ClipboardList,
  UserCheck,
  HeartPulse,
  BellRing,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

const steps = [
  {
    icon: ClipboardList,
    title: "সেবা বুক করুন",
    desc: "ওয়েবসাইটে রোগীর তথ্য, কী সেবা লাগবে, কোথায় ও কখন লাগবে তা জানান।",
  },
  {
    icon: UserCheck,
    title: "সেবাকর্মী নির্ধারণ",
    desc: "আমরা আপনার প্রয়োজন অনুযায়ী যাচাইকৃত ও অভিজ্ঞ একজন সেবাকর্মী ঠিক করি।",
  },
  {
    icon: HeartPulse,
    title: "যত্ন ও সেবা শুরু",
    desc: "সেবাকর্মী রোগীর কাছে পৌঁছে ডাক্তার, টেস্ট বা হাসপাতালের সব কাজ করেন।",
  },
  {
    icon: BellRing,
    title: "আপডেট পান",
    desc: "প্রতিটি ধাপের খবর, ছবি ও রিপোর্ট আপনি যেখানেই থাকুন সেখানেই পাবেন।",
  },
];

const bengaliNumbers = ["১", "২", "৩", "৪"];

export default function HowItWorks() {
  return (
    <section
      id="how"
      className="relative overflow-hidden bg-gradient-to-b from-emerald-50/70 via-white to-emerald-50/30 py-20 sm:py-24"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/20 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-72 w-72 rounded-full bg-green-200/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 shadow-sm shadow-emerald-900/5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100">
              <Sparkles className="h-4 w-4 text-emerald-600" />
            </span>

            <span className="text-sm font-bold text-emerald-700">
              সহজ প্রক্রিয়া
            </span>
          </div>