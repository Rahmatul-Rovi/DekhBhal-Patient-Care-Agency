import { Globe, HeartHandshake, Video, CheckCircle2, ShieldCheck } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

const points = [
  "দেশের বাইরে থেকেও বাবা-মায়ের সব সেবা বুক করুন",
  "ডাক্তারের কথা ও রিপোর্টের আপডেট সরাসরি পান",
  "নিয়মিত সেবার জন্য মাসিক প্যাকেজ",
  "ভিডিও কলে রোগীর সাথে কথা বলার সুযোগ",
];

export default function Expat() {
  return (
    <section id="expat" className="bg-emerald-50/70 py-20 overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        
        {/* Left Side: Premium Redesigned Graphic */}
        <div className="relative flex justify-center">
          {/* Background Soft Glow */}
          <div className="absolute -inset-4 rounded-full bg-emerald-400/20 blur-3xl" />

          {/* Main Rich Green Card */}
          <div className="relative flex h-80 w-80 flex-col items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 p-8 text-white shadow-2xl shadow-emerald-900/20 md:h-96 md:w-96">
            
            {/* Subtle Decorative Circles */}
            <div className="absolute inset-4 rounded-[2rem] border border-white/15" />
            <div className="absolute h-56 w-56 rounded-full border border-dashed border-white/25 animate-[spin_25s_linear_infinite]" />

            {/* Central Dual Icon (Global + Care) */}
            <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl bg-white/15 backdrop-blur-md border border-white/25 shadow-inner">
              <Globe className="h-14 w-14 text-emerald-100" strokeWidth={1.5} />
              <div className="absolute -bottom-3 -right-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-emerald-600 shadow-lg">
                <HeartHandshake className="h-6 w-6" />
              </div>
            </div>

            {/* Card Caption */}
            <div className="mt-6 text-center z-10">
              <p className="text-lg font-bold tracking-wide text-white">
                দূরত্ব শুধুই ভৌগোলিক
              </p>
              <p className="mt-1 text-xs font-medium text-emerald-100/90">
                ২৪/৭ প্রিয়জনের পাশে আমাদের কেয়ার টিম
              </p>
            </div>

            {/* Floating Badge 1: Top Left */}
            <div className="absolute -left-4 top-8 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 text-gray-800 shadow-xl shadow-emerald-950/10 border border-emerald-100 md:-left-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Video className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-[11px] font-medium text-gray-500">সরাসরি যুক্ত থাকুন</p>
                <p className="text-xs font-bold text-gray-900">লাইভ ভিডিও কল</p>
              </div>
            </div>

            {/* Floating Badge 2: Bottom Right */}
            <div className="absolute -right-4 bottom-8 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 text-gray-800 shadow-xl shadow-emerald-950/10 border border-emerald-100 md:-right-6">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100 text-green-600">
                <ShieldCheck className="h-4 w-4" />
              </span>
              <div className="text-left">
                <p className="text-[11px] font-medium text-gray-500">বিশ্বস্ত সেবা</p>
                <p className="text-xs font-bold text-gray-900">১০০% নিরাপদ কেয়ার</p>
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Content */}
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/80 px-4 py-1.5 text-sm font-semibold text-emerald-800 border border-emerald-200/60">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            প্রবাসীদের জন্য বিশেষ
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            আপনি বিদেশে, বাবা-মা দেশে?
            <span className="block text-emerald-600">চিন্তা আমাদের হাতে ছেড়ে দিন</span>
          </h2>
          <p className="mt-4 leading-relaxed text-gray-600">
            প্রবাসে থেকেও প্রিয়জনের স্বাস্থ্যসেবা নিশ্চিত করুন। আপনার হয়ে আমরা
            ডাক্তার, টেস্ট ও হাসপাতালের সব কাজ দেখব।
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-gray-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <PremiumButton href="/book">প্রবাসী প্যাকেজ জানুন</PremiumButton>
          </div>
        </div>

      </div>
    </section>
  );
}