"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2, LogIn } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import GoogleButton from "./GoogleButton";

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setInfo("");

    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      if (error.status === 403) {
        setInfo(
          "আপনার ইমেইল এখনো যাচাই করা হয়নি। আপনার ইনবক্সে (স্প্যামও দেখুন) নতুন একটি যাচাই লিংক পাঠানো হয়েছে।"
        );
      } else {
        setError("ইমেইল বা পাসওয়ার্ড সঠিক নয়");
      }
      return;
    }

    router.push(next);
    router.refresh();
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-50 px-5 py-14">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-100/60">
        <h1 className="text-center text-2xl font-bold text-gray-900">
          লগইন করুন
        </h1>
        <p className="mt-1 text-center text-sm text-gray-500">
          সেবা বুক করতে আগে লগইন করতে হবে
        </p>

        <div className="mt-6">
          <GoogleButton next={next} />
        </div>

        <div className="my-6 flex items-center gap-3 text-xs text-gray-400">
          <span className="h-px flex-1 bg-emerald-100" /> অথবা ইমেইল দিয়ে
          <span className="h-px flex-1 bg-emerald-100" />
        </div>

        <form onSubmit={submit} className="space-y-4">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ইমেইল"
            className={inputCls}
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="পাসওয়ার্ড"
            className={inputCls}
          />

          {error && <p className="text-sm text-red-500">{error}</p>}
          {info && (
            <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
              {info}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 transition hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <LogIn className="h-5 w-5" />}
            লগইন
          </button>
        </form>

        <div className="mt-5 flex items-center justify-between text-sm">
          <Link href="/forgot-password" className="text-emerald-700 hover:underline">
            পাসওয়ার্ড ভুলে গেছেন?
          </Link>
          <Link
            href={`/register?next=${encodeURIComponent(next)}`}
            className="font-semibold text-emerald-700 hover:underline"
          >
            নতুন অ্যাকাউন্ট খুলুন
          </Link>
        </div>
      </div>
    </main>
  );
}