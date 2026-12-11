"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, RotateCcw, XCircle } from "lucide-react";
import { showConfirm, showError, showToast } from "@/lib/alert";

type Props = {
  id: string;
  status: "pending" | "approved" | "rejected";
  active: boolean;
  adminNote: string;
  email: string;
};

export default function CaregiverActions({ id, status, active, adminNote, email }: Props) {
  const router = useRouter();
  const [note, setNote] = useState(adminNote);
  const [mail, setMail] = useState(email);
  const [busy, setBusy] = useState("");

  const send = async (key: string, body: object, msg: string) => {
    setBusy(key);
    try {
      const res = await fetch(`/api/admin/caregivers/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          adminNote: note,
          ...(mail.trim() ? { email: mail.trim() } : {}),
          ...body,
        }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        showError("সেভ হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast(msg);
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setBusy("");
    }
  };

  const approve = async () => {
    if (!mail.trim()) {
      showError("ইমেইল দিন", "সেবাকর্মী এই ইমেইল দিয়ে লগইন করবেন, তাই আগে ইমেইল বসান।");
      return;
    }
    const ok = await showConfirm(
      "অনুমোদন দেবেন?",
      "NID, ছবি ও রেফারেন্স যাচাই করেছেন তো? অনুমোদনের পর এই সেবাকর্মী বুকিংয়ে বসানো যাবে ও নিজের প্যানেলে ঢুকতে পারবে।",
      "হ্যাঁ, অনুমোদন দিন"
    );
    if (!ok) return;
    send("approve", { applicationStatus: "approved", verified: true, active: true }, "অনুমোদন হয়েছে");
  };

  const reject = async () => {
    const ok = await showConfirm("আবেদন বাতিল করবেন?", "কারণটা অ্যাডমিন নোটে লিখে রাখা ভালো।", "হ্যাঁ, বাতিল");
    if (!ok) return;
    send("reject", { applicationStatus: "rejected", verified: false, active: false }, "বাতিল করা হয়েছে");
  };

  const btn =
    "inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition disabled:opacity-60";
  const inputCls =
    "w-full rounded-xl border border-emerald-200 px-4 py-3 text-sm outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
      <h2 className="text-lg font-bold text-emerald-700">সিদ্ধান্ত</h2>

      <label className="mb-1 mt-4 block text-xs font-semibold text-gray-600">
        লগইন ইমেইল (সেবাকর্মী এই ইমেইল দিয়ে প্যানেলে ঢুকবেন)
      </label>
      <input
        type="email"
        value={mail}
        onChange={(e) => setMail(e.target.value)}
        placeholder="caregiver@gmail.com"
        className={inputCls}
      />

      <label className="mb-1 mt-4 block text-xs font-semibold text-gray-600">
        অ্যাডমিন নোট (শুধু তুমি দেখবে)
      </label>
      <textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        placeholder="যেমন: রেফারেন্সে ফোন করেছি, ঠিক আছে। সামনাসামনি দেখা হয়েছে।"
        className={inputCls}
      />

      <div className="mt-4 flex flex-wrap gap-3">
        {status !== "approved" && (
          <button
            onClick={approve}
            disabled={!!busy}
            className={`${btn} bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/30`}
          >
            {busy === "approve" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
            যাচাই শেষ, অনুমোদন দিন
          </button>
        )}
        {status !== "rejected" && (
          <button onClick={reject} disabled={!!busy} className={`${btn} border-2 border-red-200 text-red-600 hover:bg-red-50`}>
            {busy === "reject" ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
            বাতিল করুন
          </button>
        )}
        {status !== "pending" && (
          <button
            onClick={() => send("pending", { applicationStatus: "pending", verified: false, active: false }, "যাচাই বাকিতে ফেরানো হয়েছে")}
            disabled={!!busy}
            className={`${btn} border-2 border-gray-200 text-gray-600 hover:bg-gray-50`}
          >
            <RotateCcw className="h-4 w-4" /> যাচাই বাকিতে ফেরান
          </button>
        )}
        {status === "approved" && (
          <button
            onClick={() => send("active", { active: !active }, active ? "নিষ্ক্রিয় করা হয়েছে" : "সক্রিয় করা হয়েছে")}
            disabled={!!busy}
            className={`${btn} border-2 border-amber-200 text-amber-700 hover:bg-amber-50`}
          >
            {active ? "সাময়িক নিষ্ক্রিয় করুন" : "আবার সক্রিয় করুন"}
          </button>
        )}
        <button
          onClick={() => send("note", {}, "সেভ হয়েছে")}
          disabled={!!busy}
          className={`${btn} border-2 border-emerald-200 text-emerald-700 hover:bg-emerald-50`}
        >
          {busy === "note" && <Loader2 className="h-4 w-4 animate-spin" />}
          শুধু ইমেইল ও নোট সেভ করুন
        </button>
      </div>
    </div>
  );
}