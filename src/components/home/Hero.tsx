"use client";

import { useEffect, useState } from "react";
import { ShieldCheck, Clock, Camera, ArrowRight, HeartHandshake } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";

const images = ["/hero/1.jpg", "/hero/2.jpg", "/hero/3.jpg"];
const INTERVAL = 3000; // ৩ সেকেন্ড

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<boolean[]>(images.map(() => false));
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // মোশন কমানোর সেটিং থাকলে অটো-স্লাইড বন্ধ
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % images.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, reduceMotion, index]);

  const markFailed = (i: number) =>
    setFailed((f) => f.map((v, k) => (k === i ? true : v)));

  return (
    <section
      className="relative isolate overflow-hidden bg-emerald-50"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ছবির স্লাইডার: ডান থেকে বামে সরে */}
      <div
        className="absolute inset-0 flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${index * 100}%)` }}
        aria-hidden="true"
      >
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full shrink-0">
            {failed[i] ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 via-green-100 to-emerald-200">
                <div className="mr-[8%] hidden flex-col items-center text-emerald-700/70 lg:flex">
                  <HeartHandshake className="h-24 w-24" />
                  <p className="mt-2 text-sm">
                    ছবি দিন: <span className="font-mono">public/hero/{i + 1}.jpg</span>
                  </p>
                </div>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt=""
                className="h-full w-full object-cover object-right"
                onError={() => markFailed(i)}
                loading={i === 0 ? "eager" : "lazy"}
              />
            )}
          </div>
        ))}
      </div>

      {/* বাম পাশে হালকা সাদা গ্রেডিয়েন্ট (মোবাইলে পুরো জুড়ে) */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/70 via-white/30 to-transparent max-lg:bg-white/60" />

      {/* লেখা (শুধু বাম পাশে, পেছনে ঝাপসা প্যানেল) */}
      <div className="relative mx-auto max-w-7xl px-5 py-12 lg:py-20">
        <div className="max-w-xl rounded-[2rem] border border-white/60 bg-white/55 p-6 shadow-xl shadow-emerald-900/5 backdrop-blur-md sm:p-8 lg:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm">
            <ShieldCheck className="h-4 w-4" /> যাচাইকৃত ও বিশ্বস্ত সেবাকর্মী
          </span>

          <h1 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            আপনি ব্যস্ত থাকুন,
            <span className="block bg-gradient-to-r from-emerald-500 to-green-600 bg-clip-text text-transparent">
              রোগীর যত্ন আমরা নেব
            </span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-gray-700 sm:text-lg">
            বয়স্ক বা অসুস্থ প্রিয়জনকে ডাক্তারের কাছে নেওয়া, টেস্ট করানো,
            হাসপাতালে ভর্তি ও সেবা-যত্ন, সবকিছুর জন্য আমাদের প্রশিক্ষিত
            সেবাকর্মী আপনার পরিবারের হয়ে পাশে থাকবে।
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <PremiumButton href="/book">
              সেবা বুক করুন <ArrowRight className="h-5 w-5" />
            </PremiumButton>
            <PremiumButton href="/#how" variant="outline">
              কীভাবে কাজ করে
            </PremiumButton>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-gray-700">
            <span className="flex items-center gap-2"><Clock className="h-5 w-5 text-emerald-600" /> ২৪/৭ সেবা</span>
            <span className="flex items-center gap-2"><Camera className="h-5 w-5 text-emerald-600" /> রিয়েল-টাইম আপডেট</span>
            <span className="flex items-center gap-2"><ShieldCheck className="h-5 w-5 text-emerald-600" /> NID ভেরিফাইড</span>
          </div>
        </div>
      </div>

      {/* নিচের ডট */}
      <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`ছবি ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-8 bg-emerald-600" : "w-2.5 bg-white/80 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}