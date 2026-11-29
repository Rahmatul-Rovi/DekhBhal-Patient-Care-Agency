"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { showConfirm, showError, showToast } from "@/lib/alert";

export type PatientItem = {
  id: string;
  name: string;
  age: number;
  condition: string;
  allergies: string;
  medicines: string;
  notes: string;
};

const empty = { name: "", age: "", condition: "", allergies: "", medicines: "", notes: "" };
const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export default function PatientsManager({ items }: { items: PatientItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  const set = (k: keyof typeof empty, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const add = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/patients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, age: Number(form.age) }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError("সেভ হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast("রোগীর তথ্য সেভ হয়েছে");
      setForm(empty);
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    const ok = await showConfirm("এই রোগীকে মুছবেন?", "আগের বুকিং অক্ষত থাকবে", "হ্যাঁ, মুছুন");
    if (!ok) return;
    const res = await fetch(`/api/patients/${id}`, { method: "DELETE" });
    if (!res.ok) return showError("মোছা যায়নি");
    showToast("মুছে ফেলা হয়েছে");
    router.refresh();
  };

  return (
    <div>
      <form onSubmit={add} className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
        <h2 className="text-lg font-bold text-emerald-700">নতুন রোগী যোগ করুন</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <input className={inputCls} placeholder="রোগীর নাম *" value={form.name} onChange={(e) => set("name", e.target.value)} required />
          <input className={inputCls} placeholder="বয়স *" inputMode="numeric" value={form.age} onChange={(e) => set("age", e.target.value)} required />
          <input className={inputCls} placeholder="অসুখ (যেমন: ডায়াবেটিস, উচ্চ রক্তচাপ)" value={form.condition} onChange={(e) => set("condition", e.target.value)} />
          <input className={inputCls} placeholder="এলার্জি (থাকলে)" value={form.allergies} onChange={(e) => set("allergies", e.target.value)} />
          <input className={inputCls} placeholder="নিয়মিত ওষুধ" value={form.medicines} onChange={(e) => set("medicines", e.target.value)} />
          <input className={inputCls} placeholder="অন্য বিশেষ প্রয়োজন (হুইলচেয়ার ইত্যাদি)" value={form.notes} onChange={(e) => set("notes", e.target.value)} />
        </div>
        <button
          type="submit"
          disabled={saving}
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-7 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          সেভ করুন
        </button>
      </form>

      <div className="mt-8 space-y-4">
        {items.length === 0 && (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-10 text-center text-gray-500">
            এখনো কোনো রোগী সেভ করা নেই
          </div>
        )}
        {items.map((p) => (
          <div key={p.id} className="flex items-start justify-between gap-4 rounded-3xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-100/40">
            <div className="text-sm text-gray-700">
              <h3 className="text-base font-bold text-gray-900">{p.name} ({p.age} বছর)</h3>
              {p.condition && <p className="mt-1">অসুখ: {p.condition}</p>}
              {p.allergies && <p>এলার্জি: {p.allergies}</p>}
              {p.medicines && <p>ওষুধ: {p.medicines}</p>}
              {p.notes && <p>নোট: {p.notes}</p>}
            </div>
            <button onClick={() => remove(p.id)} className="rounded-full p-2 text-red-500 hover:bg-red-50" aria-label="মুছুন">
              <Trash2 className="h-5 w-5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}