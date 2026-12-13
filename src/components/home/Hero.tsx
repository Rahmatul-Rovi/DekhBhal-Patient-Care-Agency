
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
const INTERVAL = 4000;

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [failed, setFailed] = useState<boolean[]>(images.map(() => false));
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    setReduceMotion(mq.matches);

    const handleChange = () => setReduceMotion(mq.matches);

    mq.addEventListener("change", handleChange);

    return () => mq.removeEventListener("change", handleChange);
  }, []);

  // Auto slider
  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, INTERVAL);

    return () => clearInterval(timer);
  }, [paused, reduceMotion]);

  // Image error handling
  const markFailed = (i: number) => {
    setFailed((prev) => prev.map((value, k) => (k === i ? true : value)));
  };

  return (
    <section
      className="relative isolate min-h-[560px] overflow-hidden bg-emerald-50 sm:min-h-[620px] lg:min-h-[680px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Background Image Slider */}
      <div
        className={`absolute inset-0 flex h-full w-full ${
          reduceMotion ? "" : "transition-transform duration-1000 ease-in-out"
        }`}
        style={{
          transform: `translateX(-${index * 100}%)`,
        }}
        aria-hidden="true"
      >
        {images.map((src, i) => (
          <div
            key={src}
            className="relative h-full w-full shrink-0 overflow-hidden"
          >
            {failed[i] ? (
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-emerald-100 via-green-100 to-emerald-200">
                <div className="flex flex-col items-center text-emerald-700/70">
                  <HeartHandshake className="h-24 w-24" />

                  <p className="mt-3 text-sm font-medium">
                    ছবি দিন: public/hero/{i + 1}.jpg
                  </p>
                </div>
              </div>
            ) : (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt=""
                className="h-full w-full object-contain object-center"
                onError={() => markFailed(i)}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
              />
            )}
          </div>
        ))}
      </div>

      {/* Left Side Gradient Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-white via-white/95 to-white/20 lg:via-white/90 lg:to-transparent"
        style={{
          WebkitMaskImage:
            "linear-gradient(to right, black 0%, black 42%, transparent 100%)",
          maskImage:
            "linear-gradient(to right, black 0%, black 42%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Mobile Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-white/45 lg:hidden"
        aria-hidden="true"
      />

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[560px] max-w-7xl items-center px-5 py-16 sm:min-h-[620px] sm:px-8 lg:min-h-[680px] lg:py-20">
        <div className="w-full max-w-2xl">
          {/* Trust Badge */}
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/95 px-4 py-2 text-sm font-semibold text-emerald-700 shadow-md shadow-emerald-100/50">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            যাচাইকৃত ও বিশ্বস্ত সেবাকর্মী
          </span>

          {/* Heading */}
          <h1 className="mt-6 text-3xl font-extrabold leading-[1.25] tracking-tight text-gray-900 sm:text-4xl lg:text-5xl xl:text-[56px]">
            আপনি ব্যস্ত থাকুন,
            <span className="mt-2 block bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              রোগীর যত্ন আমরা নেব
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-8 text-gray-700 sm:text-lg">
            বয়স্ক বা অসুস্থ প্রিয়জনকে ডাক্তারের কাছে নেওয়া, টেস্ট করানো,
            হাসপাতালে ভর্তি ও সেবা-যত্ন, সবকিছুর জন্য আমাদের প্রশিক্ষিত
            সেবাকর্মী আপনার পরিবারের হয়ে পাশে থাকবে।
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">
            <PremiumButton href="/book">
              সেবা বুক করুন
              <ArrowRight className="h-5 w-5" />
            </PremiumButton>

            <PremiumButton href="/#how" variant="outline">
              কীভাবে কাজ করে
            </PremiumButton>
          </div>

          {/* Features */}
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-4 text-sm font-semibold text-gray-800">
            <span className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-emerald-600" />
              ২৪/৭ সেবা
            </span>

            <span className="flex items-center gap-2">
              <Camera className="h-5 w-5 text-emerald-600" />
              রিয়েল-টাইম আপডেট
            </span>

            <span className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-emerald-600" />
              NID ভেরিফাইড
            </span>
          </div>
        </div>
      </div>

      {/* Slider Dots */}
      <div className="absolute inset-x-0 bottom-5 z-20 flex justify-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`ছবি ${i + 1}`}
            aria-current={index === i}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              i === index
                ? "w-8 bg-emerald-600"
                : "w-2.5 bg-gray-400/70 hover:bg-emerald-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
