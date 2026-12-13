"use client";

import { useEffect, useState } from "react";
import {
  ShieldCheck,
  Clock,
  Camera,
  ArrowRight,
  HeartHandshake,
} from "lucide-react";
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
    const t = setInterval(
      () => setIndex((i) => (i + 1) % images.length),
      INTERVAL
    );
    return () => clearInterval(t);
  }, [paused, reduceMotion, index]);

  const markFailed = (i: number) =>
    setFailed((f) => f.map((v, k) => (k === i ? true : v)));

  return (
    <section
      className="relative isolate min-h-[460px] overflow-hidden bg-emerald-50 sm:min-h-[520px] lg:h-[560px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* ছবির স্লাইডার: ডান থেকে বামে সরে */}
      <div
        className="absolute inset-0 flex h-full w-full transition-transform duration-700 ease-in-out will-change-transform"
        style={{ transform: `translateX(-${index * 100}%)` }}
        aria-hidden="true"
      >
        {images.map((src, i) => (
          <div key={src} className="relative h-full w-full shrink-0">
            {failed[i] ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 via-green-100 to-emerald-200">
                <div className="hidden flex-col items-center text-emerald-700/70 lg:flex">
                  <HeartHandshake className="h-24 w-24" />
                  <p className="mt-2 text-sm">
                    ছবি দিন:{" "}
                    <span className="font-mono">public/hero/{i + 1}.jpg</span>
                  </p>
                </div>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt=""
                decoding="async"
                loading="eager"
                onError={() => markFailed(i)}
                className="h-full w-full object-cover object-[75%_25%] lg:object-[72%_25%]"
              />
            )}
          </div>
        ))}
      </div>

      {/* বাম পাশে ব্লার ও স্মুথ গ্রেডিয়েন্ট (ডান পাশ পুরো খোলা) */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-full bg-gradient-to-r from-white/95 via-white/80 to-transparent backdrop-blur-[5px] lg:w-[60%]"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
          maskImage:
            "linear-gradient(to right, rgba(0,0,0,1) 62%, rgba(0,0,0,0) 100%)",
        }}
        aria-hidden="true"
      />

      {/* মোবাইলে লেখার নিচে হালকা সাদা আস্তরণ */}
      <div
        className="pointer-events-none absolute inset-0 bg-white/45 lg:hidden"
        aria-hidden="true"
      />

      {/* লেখা (শুধু বাম পাশে, ডান পাশ একদম ফাঁকা) */}
      <div className="relative z-10 mx-auto flex h-full min-h-[460px] max-w-7xl items-center px-5 py-10 sm:min-h-[520px] sm:px-8 lg:min-h-0 lg:py-14">
        <div className="w-full max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/95 px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm">
            <ShieldCheck className="h-4 w-4 text-emerald-600" /> যাচাইকৃত ও বিশ্বস্ত
            সেবাকর্মী
          </span>

          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            আপনি ব্যস্ত থাকুন,
            <span className="mt-1 block bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              রোগীর যত্ন আমরা নেব
            </span>
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-gray-700 sm:text-lg">
            বয়স্ক বা অসুস্থ প্রিয়জনকে ডাক্তারের কাছে নেওয়া, টেস্ট করানো,
            হাসপাতালে ভর্তি ও সেবা-যত্ন, সবকিছুর জন্য আমাদের প্রশিক্ষিত
            সেবাকর্মী আপনার পরিবারের হয়ে পাশে থাকবে।
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <PremiumButton href="/book">
              সেবা বুক করুন <ArrowRight className="h-5 w-5" />
            </PremiumButton>
            <PremiumButton href="/#how" variant="outline">
              কীভাবে কাজ করে
            </PremiumButton>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-gray-800">
            <span className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-600" /> ২৪/৭ সেবা
            </span>
            <span className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-emerald-600" /> রিয়েল-টাইম আপডেট
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" /> NID ভেরিফাইড
            </span>
          </div>
        </div>
      </div>

      {/* নিচের ডট */}
      <div className="absolute inset-x-0 bottom-4 z-20 flex justify-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`ছবি ${i + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-8 bg-emerald-600"
                : "w-2.5 bg-white/80 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}