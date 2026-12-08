"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, PlayCircle } from "lucide-react";
import { showConfirm, showError, showToast } from "@/lib/alert";

export default function StartButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const start = async () => {
    const ok = await showConfirm("সেবা শুরু করেছেন?", "গ্রাহক জানতে পারবেন যে সেবা শুরু হয়েছে।", "হ্যাঁ, শুরু করেছি");
    if (!ok) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/caregiver/bookings/${bookingId}/start`, { method: "POST" });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        showError("হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast("সেবা শুরু হয়েছে");
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={start}
      disabled={loading}
      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 disabled:opacity-60"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <PlayCircle className="h-4 w-4" />}
      সেবা শুরু করেছি
    </button>
  );
}