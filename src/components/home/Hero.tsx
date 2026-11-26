import { ShieldCheck, Clock, Camera, CheckCircle2, Stethoscope, ArrowRight } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-green-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-2 lg:py-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm">
            <ShieldCheck className="h-4 w-4" /> যাচাইকৃত ও বিশ্বস্ত সেবাকর্মী
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
            আপনি ব্যস্ত থাকুন,
            <span className="block bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
              রোগীর যত্ন আমরা নেব
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            বয়স্ক বা অসুস্থ প্রিয়জনকে ডাক্তারের কাছে নেওয়া, টেস্ট করানো,
            হাসপাতালে ভর্তি ও সেবা-যত্ন, সবকিছুর জন্য আমাদের প্রশিক্ষিত
            সেবাকর্মী আপনার পরিবারের হয়ে পাশে থাকবে।
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <PremiumButton href="/book">
              সেবা বুক করুন <ArrowRight className="h-5 w-5" />
            </PremiumButton>
            <PremiumButton href="/#how" variant="outline">
              কীভাবে কাজ করে
            </PremiumButton>
          </div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm font-medium text-gray-600">
            <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-emerald-600" /> ২৪/৭ সেবা</span>
            <span className="flex items-center gap-2"><Camera className="h-5 w-5 text-emerald-600" /> রিয়েল-টাইম আপডেট</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-600" /> NID ভেরিফাইড</span>
          </div>
        </div>

        {/* ডান পাশের কার্ড */}
        <div className="relative mx-auto w-full max-w-md">
          <div className="animate-floaty rounded-3xl border border-emerald-100 bg-white p-6 shadow-2xl shadow-emerald-200/60">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                <Stethoscope className="h-7 w-7" />
              </div>
              <div>
                <p className="font-bold text-gray-900">ডাক্তার ভিজিট চলছে</p>
                <p className="text-sm text-gray-500">রোগী: আব্দুল করিম (৭২)</p>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              {[
                { t: "সেবাকর্মী বাসায় পৌঁছেছেন", d: true },
                { t: "রোগীকে নিয়ে হাসপাতালে রওনা", d: true },
                { t: "ডাক্তারের সাথে সিরিয়াল", d: true },
                { t: "টেস্ট ও রিপোর্ট সংগ্রহ", d: false },
              ].map((s) => (
                <div key={s.t} className="flex items-center gap-3">
                  <CheckCircle2
                    className={`h-6 w-6 ${s.d ? "text-emerald-500" : "text-gray-300"}`}
                  />
                  <span className={s.d ? "text-gray-800" : "text-gray-400"}>{s.t}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
              পরিবার ঘরে বসেই প্রতিটি ধাপের আপডেট পাবে।
            </div>
          </div>

          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-emerald-100 bg-white px-5 py-3 shadow-xl md:block">
            <p className="text-xs text-gray-500">সেবাকর্মী</p>
            <p className="font-bold text-emerald-700">✔ যাচাইকৃত</p>
          </div>
        </div>
      </div>
    </section>
  );
}