"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCheck, Loader2 } from "lucide-react";
import { notifyChanged } from "@/lib/cgEvents";

export default function MarkReadButton() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const go = async () => {
    setLoading(true);
    await fetch("/api/caregiver/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    notifyChanged();
    router.refresh();
    setLoading(false);
  };

  return (
    <button
      onClick={go}
      disabled={loading}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline disabled:opacity-60"
    >
      {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCheck className="h-4 w-4" />}
      সব পড়া হয়েছে
    </button>
  );
}