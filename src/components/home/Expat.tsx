import { Plane, CheckCircle2 } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

const points = [
  "দেশের বাইরে থেকেও বাবা-মায়ের সব সেবা বুক করুন",
  "ডাক্তারের কথা ও রিপোর্টের আপডেট সরাসরি পান",
  "নিয়মিত সেবার জন্য মাসিক প্যাকেজ",
  "ভিডিও কলে রোগীর সাথে কথা বলার সুযোগ",
];

export default function Expat() {
  return (
    <section id="expat" className="bg-emerald-50/70 py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2">
        <div className="flex justify-center">
          <div className="flex h-72 w-72 items-center justify-center rounded-[3rem] bg-gradient-to-br from-emerald-300 to-green-400 shadow-2xl shadow-emerald-300/60 md:h-96 md:w-96">
            <Plane className="h-32 w-32 text-white md:h-40 md:w-40" />
          </div>
        </div>

        <div>
          <span className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm">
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
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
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