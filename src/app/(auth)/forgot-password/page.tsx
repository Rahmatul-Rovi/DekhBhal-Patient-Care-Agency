"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await authClient.requestPasswordReset({
      email,
      redirectTo: "/reset-password",
    });
    setLoading(false);
    setDone(true);
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-50 px-5 py-14">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-100/60">
        <h1 className="text-center text-2xl font-bold text-gray-900">পাসওয়ার্ড রিসেট</h1>

        {done ? (
          <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-center text-sm leading-relaxed text-emerald-800">
            ইমেইলটি আমাদের সিস্টেমে থাকলে একটি রিসেট লিংক পাঠানো হয়েছে। ইনবক্স ও স্প্যাম ফোল্ডার দেখুন।
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="আপনার ইমেইল"
              className="w-full rounded-xl border border-emerald-200 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
            />
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "রিসেট লিংক পাঠান"}
            </button>
          </form>
        )}

        <p className="mt-5 text-center text-sm">
          <Link href="/login" className="font-semibold text-emerald-700 hover:underline">
            লগইনে ফিরে যান
          </Link>
        </p>
      </div>
    </main>
  );
}