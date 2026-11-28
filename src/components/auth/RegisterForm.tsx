"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, MailCheck, UserPlus } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "./GoogleButton";

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export default function RegisterForm({ next }: { next: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে");
      return;
    }
    if (password !== confirm) {
      setError("দুটি পাসওয়ার্ড মিলছে না");
      return;
    }

    setLoading(true);
    const { error } = await authClient.signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
      callbackURL: next, // ইমেইল ভেরিফাই হলে এখানে যাবে
    });
    setLoading(false);

    if (error) {
      setError(error.message || "রেজিস্ট্রেশন হয়নি, আবার চেষ্টা করুন");
      return;
    }
    setSent(true);
  };

  if (sent) {
    return (
      <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-50 px-5 py-14">
        <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 text-center shadow-xl shadow-emerald-100/60">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <MailCheck className="h-8 w-8" />
          </div>
          <h1 className="mt-5 text-2xl font-bold text-gray-900">ইমেইল চেক করুন</h1>
          <p className="mt-3 leading-relaxed text-gray-600">
            <span className="font-semibold text-emerald-700">{email}</span> ঠিকানায়
            একটি যাচাই লিংক পাঠানো হয়েছে। লিংকে চাপলেই অ্যাকাউন্ট চালু হবে।
            ইনবক্সে না পেলে স্প্যাম ফোল্ডার দেখুন।
          </p>
          <Link
            href={`/login?next=${encodeURIComponent(next)}`}
            className="mt-6 inline-block font-semibold text-emerald-700 hover:underline"
          >
            লগইন পেজে যান
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-50 px-5 py-14">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-100/60">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          নতুন অ্যাকাউন্ট খুলুন
        </h1>
        <p className="mt-1 text-center text-sm text-gray-500">
          কয়েক সেকেন্ডেই শেষ
        </p>

        <div className="mt-6">
          <GoogleButton next={next} />
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
          <span className="h-px flex-1 bg-emerald-100" /> অথবা ইমেইল দিয়ে
          <span className="h-px flex-1 bg-emerald-100" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" className={inputCls} />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ইমেইল (সত্যিকারের ইমেইল দিন)" className={inputCls} />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="পাসওয়ার্ড (কমপক্ষে ৮ অক্ষর)" className={inputCls} />
          <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="পাসওয়ার্ড আবার লিখুন" className={inputCls} />

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <UserPlus className="h-5 w-5" />}
            রেজিস্টার করুন
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-gray-600">
          আগে থেকেই অ্যাকাউন্ট আছে?{" "}
          <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-emerald-700 hover:underline">
            লগইন করুন
          </Link>
        </p>
      </div>
    </main>
  );
}