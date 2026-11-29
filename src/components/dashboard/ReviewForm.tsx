"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Star } from "lucide-react";
import { showError, showSuccess } from "@/lib/alert";

export default function ReviewForm({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!rating) {
      showError("রেটিং দিন", "১ থেকে ৫ তারা বেছে নিন");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, rating, comment }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError("রিভিউ জমা হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      await showSuccess("ধন্যবাদ!", "আপনার মতামত জমা হয়েছে");
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
      <h3 className="text-lg font-bold text-gray-900">সেবাটি কেমন লাগল?</h3>
      <div className="mt-3 flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <button
            key={i}
            type="button"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(0)}
            onClick={() => setRating(i)}
            aria-label={`${i} তারা`}
          >
            <Star
              className={`h-9 w-9 transition ${
                i <= (hover || rating) ? "fill-amber-400 text-amber-400" : "text-gray-300"
              }`}
            />
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={3}
        placeholder="আপনার অভিজ্ঞতা লিখুন (ঐচ্ছিক)"
        className="mt-4 w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      />
      <button
        onClick={submit}
        disabled={loading}
        className="mt-4 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-7 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 disabled:opacity-60"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        রিভিউ জমা দিন
      </button>
    </div>
  );
}