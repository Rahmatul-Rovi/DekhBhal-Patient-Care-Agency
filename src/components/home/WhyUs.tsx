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
