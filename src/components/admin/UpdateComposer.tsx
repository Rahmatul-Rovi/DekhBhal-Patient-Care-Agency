/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ImagePlus, Loader2, Send, X } from "lucide-react";
import { updateKinds } from "@/lib/updateKinds";
import { uploadImage } from "@/lib/uploadImage";
import { compressImage } from "@/lib/imageCompress";
import { showError, showToast } from "@/lib/alert";

export default function UpdateComposer({
  bookingId,
  endpoint,
}: {
  bookingId: string;
  endpoint?: string;
}) {
  const router = useRouter();
  const url = endpoint || `/api/admin/bookings/${bookingId}/updates`;
  const [kind, setKind] = useState("general");
  const [message, setMessage] = useState("");
  const [images, setImages] = useState<{ publicId: string; url: string }[]>([]);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  const onFiles = async (files: FileList | null) => {
    if (!files) return;
    setUploading(true);
    try {
      let count = images.length;
      for (const f of Array.from(files)) {
        if (count >= 6) break;
        const small = await compressImage(f, 1800, 0.85);
        const r = await uploadImage(small, "updates");
        setImages((prev) => [...prev, r]);
        count++;
      }
    } catch (e: any) {
      showError("ছবি আপলোড হয়নি", e.message);
    } finally {
      setUploading(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, message, images: images.map((i) => i.publicId) }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError("আপডেট যায়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast("আপডেট দেওয়া হয়েছে");
      setMessage("");
      setImages([]);
      setKind("general");
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
      <h2 className="text-lg font-bold text-emerald-700">নতুন আপডেট দিন</h2>

      <div className="mt-4 flex flex-wrap gap-2">
        {updateKinds.map((k) => (
          <button
            type="button"
            key={k.key}
            onClick={() => setKind(k.key)}
            className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
              kind === k.key
                ? "bg-emerald-600 text-white shadow"
                : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            {k.label}
          </button>
        ))}
      </div>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={3}
        required
        placeholder="যেমন: রোগীকে নিয়ে ল্যাবে পৌঁছেছি, রক্ত দেওয়া হয়েছে। রিপোর্ট কাল পাওয়া যাবে।"
        className="mt-4 w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
      />

      {images.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-3">
          {images.map((img) => (
            <div key={img.publicId} className="relative">
              <img src={img.url} alt="" className="h-20 w-20 rounded-xl border border-emerald-100 object-cover" />
              <button
                type="button"
                onClick={() => setImages((p) => p.filter((x) => x.publicId !== img.publicId))}
                className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white shadow"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-emerald-200 px-5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
          {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImagePlus className="h-4 w-4" />}
          ছবি / রিপোর্ট যোগ করুন
          <input
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              onFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-7 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          আপডেট পাঠান
        </button>
      </div>
      <p className="mt-3 text-xs text-gray-500">
        ছবি সর্বোচ্চ ৬টি। প্রেসক্রিপশন বা রিপোর্টের ছবি পরিষ্কার করে তুলে দিন।
      </p>
    </form>
  );
}