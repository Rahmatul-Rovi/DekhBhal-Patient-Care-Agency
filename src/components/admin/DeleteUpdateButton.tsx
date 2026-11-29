"use client";

import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { showConfirm, showError, showToast } from "@/lib/alert";

export default function DeleteUpdateButton({ id }: { id: string }) {
  const router = useRouter();

  const del = async () => {
    const ok = await showConfirm("আপডেটটি মুছবেন?", "গ্রাহক আর এটা দেখতে পাবেন না", "হ্যাঁ, মুছুন");
    if (!ok) return;
    const res = await fetch(`/api/admin/updates/${id}`, { method: "DELETE" });
    if (!res.ok) return showError("মোছা যায়নি");
    showToast("মুছে ফেলা হয়েছে");
    router.refresh();
  };

  return (
    <button
      onClick={del}
      className="inline-flex items-center gap-1 text-xs font-semibold text-red-500 hover:underline"
    >
      <Trash2 className="h-3.5 w-3.5" /> মুছুন
    </button>
  );
}