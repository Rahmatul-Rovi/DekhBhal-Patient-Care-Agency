"use client";

import { useState } from "react";
import { Search, Loader2, CheckCircle2, Circle, XCircle } from "lucide-react";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";

type Result = {
  bookingId: string;
  status: Status;
  serviceType: string;
  patientName: string;
  area: string;
  startDate: string;
  durationDays: number;
  assignedTo: string;
};

const steps: { key: Status; label: string }[] = [
  { key: "pending", label: "বুকিং গ্রহণ করা হয়েছে" },
  { key: "confirmed", label: "বুকিং নিশ্চিত" },
  { key: "ongoing", label: "সেবা চলছে" },
  { key: "completed", label: "সেবা সম্পন্ন" },
];

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export default function TrackPage() {
  const [bookingId, setBookingId] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<Result | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId, phone }),
      });
      const json = await res.json();
      if (!res.ok) setError(json.message || "কিছু একটা ভুল হয়েছে");
      else setResult(json);
    } catch {
      setError("ইন্টারনেট সমস্যা, আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  };

  const currentIndex = result ? steps.findIndex((s) => s.key === result.status) : -1;
  const serviceTitle = result
    ? services.find((s) => s.key === result.serviceType)?.title || result.serviceType
    : "";

  return (
    <main className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-14">
      <div className="mx-auto max-w-xl px-5">
        <div className="text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            বুকিং ট্র্যাক
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            আপনার বুকিংয়ের অবস্থা জানুন
          </h1>
          <p className="mt-3 text-gray-600">
            বুকিং করার সময় পাওয়া আইডি ও মোবাইল নম্বর দিন।
          </p>
        </div>

        <form
          onSubmit={submit}
          className="mt-8 space-y-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-100/60 md:p-8"
        >
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">বুকিং আইডি</label>
            <input
              value={bookingId}
              onChange={(e) => setBookingId(e.target.value.toUpperCase())}
              className={inputCls}
              placeholder="DKB-XXXXXX"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-gray-700">মোবাইল নম্বর</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              inputMode="tel"
              className={inputCls}
              placeholder="01XXXXXXXXX"
            />
          </div>
          {error && <p className="text-sm text-red-500">{error}</p>}
          <button
            type="submit"
            disabled={loading || !bookingId || !phone}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Search className="h-5 w-5" />}
            খুঁজুন
          </button>
        </form>

        {result && (
          <div className="mt-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-100/60 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">
                {result.bookingId}
              </span>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusInfo[result.status].cls}`}>
                {statusInfo[result.status].label}
              </span>
            </div>

            <h2 className="mt-4 text-xl font-bold text-gray-900">{serviceTitle}</h2>
            <div className="mt-3 space-y-1 text-sm text-gray-700">
              <p>রোগী: {result.patientName}</p>
              <p>এলাকা: {result.area}</p>
              <p>
                শুরু:{" "}
                {new Date(result.startDate).toLocaleDateString("bn-BD", {
                  timeZone: "Asia/Dhaka",
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}{" "}
                ({result.durationDays} দিন)
              </p>
              {result.assignedTo && <p>সেবাকর্মী: {result.assignedTo}</p>}
            </div>

            <div className="mt-6">
              {result.status === "cancelled" ? (
                <div className="flex items-center gap-3 rounded-2xl bg-red-50 p-4 text-red-700">
                  <XCircle className="h-6 w-6" /> এই বুকিংটি বাতিল করা হয়েছে।
                </div>
              ) : (
                <div className="space-y-4">
                  {steps.map((s, i) => {
                    const done = i <= currentIndex;
                    return (
                      <div key={s.key} className="flex items-center gap-3">
                        {done ? (
                          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                        ) : (
                          <Circle className="h-6 w-6 text-gray-300" />
                        )}
                        <span className={done ? "font-medium text-gray-800" : "text-gray-400"}>
                          {s.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}