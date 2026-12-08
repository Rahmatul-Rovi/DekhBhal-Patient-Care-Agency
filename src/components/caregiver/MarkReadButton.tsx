"use client";

import { useRouter } from "next/navigation";
import { CheckCheck } from "lucide-react";

export default function MarkReadButton() {
  const router = useRouter();
  const go = async () => {
    await fetch("/api/caregiver/notifications", { method: "POST" });
    router.refresh();
  };
  return (
    <button
      onClick={go}
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline"
    >
      <CheckCheck className="h-4 w-4" /> সব পড়া হয়েছে
    </button>
  );
}