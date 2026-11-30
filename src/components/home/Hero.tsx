"use client";

import { useState } from "react";
import {
  ShieldCheck,
  Clock,
  Camera,
  ArrowRight,
  HeartHandshake,
  BadgeCheck,
  Stethoscope,
} from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

const HERO_IMAGE = "/hero.jpg";

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
      <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-green-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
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

        {/* ডান পাশের ছবি */}
        <div className="relative mx-auto w-full max-w-xs sm:max-w-sm lg:max-w-sm">
          {/* পেছনের সাজসজ্জা */}
          <div className="absolute -right-3 -top-3 h-full w-full rounded-[2rem] bg-gradient-to-br from-emerald-300 to-green-400 opacity-60" />

          <div className="relative aspect-[1/1] overflow-hidden rounded-[2rem] border-4 border-white bg-emerald-50 shadow-2xl shadow-emerald-300/50">
            {imgFailed ? (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-emerald-100 to-green-100 p-8 text-center text-emerald-700">
                <HeartHandshake className="h-20 w-20" />
                <p className="text-lg font-bold">আপনার প্রিয়জনের পাশে আমরা</p>
                <p className="text-sm text-emerald-600">
                  ছবি যোগ করতে <span className="font-mono">public/hero.jpg</span> রাখুন
                </p>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={HERO_IMAGE}
                alt="সেবাকর্মী বয়স্ক রোগীকে হুইলচেয়ারে নিয়ে যাচ্ছেন"
                className="h-full w-full object-cover"
                onError={() => setImgFailed(true)}
              />
            )}
          </div>

          {/* ভাসমান কার্ড ১ */}
          <div className="animate-floaty absolute -left-4 bottom-10 hidden items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:flex md:-left-8">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs text-gray-500">সেবাকর্মী</p>
              <p className="font-bold text-emerald-700">NID যাচাইকৃত</p>
            </div>
          </div>

          {/* ভাসমান কার্ড ২ */}
          <div className="absolute -right-2 top-10 hidden items-center gap-3 rounded-2xl border border-emerald-100 bg-white px-4 py-3 shadow-xl sm:flex md:-right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <Stethoscope className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs text-gray-500">ডাক্তার ভিজিট</p>
              <p className="font-bold text-gray-800">সাথে থাকছি</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}