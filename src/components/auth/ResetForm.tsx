"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { showSuccess } from "@/lib/alert";

export default function ResetForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (password.length < 8) return setError("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে");
    if (password !== confirm) return setError("দুটি পাসওয়ার্ড মিলছে না");

    setLoading(true);
    const { error } = await authClient.resetPassword({ newPassword: password, token });
    setLoading(false);

    if (error) return setError("লিংকটি মেয়াদোত্তীর্ণ বা সঠিক নয়। আবার রিসেট লিংক নিন।");

    await showSuccess("পাসওয়ার্ড বদলানো হয়েছে", "এখন নতুন পাসওয়ার্ড দিয়ে লগইন করুন");
    router.push("/login");
  };

  const cls =
    "w-full rounded-xl border border-emerald-200 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-green-50 px-5 py-14">
      <div className="w-full max-w-md rounded-3xl border border-emerald-100 bg-white p-8 shadow-xl shadow-emerald-100/60">
        <h1 className="text-center text-2xl font-bold text-gray-900">নতুন পাসওয়ার্ড দিন</h1>

        {!token ? (
          <p className="mt-5 text-center text-red-500">
            লিংকটি সঠিক নয়।{" "}
            <Link href="/forgot-password" className="font-semibold underline">
              আবার চেষ্টা করুন
            </Link>
          </p>
        ) : (
          <form onSubmit={submit} className="mt-6 space-y-4">
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="নতুন পাসওয়ার্ড" className={cls} />
            <input type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="আবার লিখুন" className={cls} />
            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3.5 font-semibold text-white shadow-lg shadow-emerald-500/30 disabled:opacity-60"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "পাসওয়ার্ড বদলান"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}