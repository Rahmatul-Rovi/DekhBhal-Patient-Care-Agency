/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BadgeCheck, Loader2, Pencil, Upload, UserRound } from "lucide-react";
import { uploadImage } from "@/lib/uploadImage";
import { showError, showToast } from "@/lib/alert";
import Stars from "@/components/shared/Stars";

export type CaregiverItem = {
  id: string;
  name: string;
  phone: string;
  gender: "male" | "female";
  area: string;
  experienceYears: number;
  skills: string[];
  bio: string;
  nid: string;
  photoId: string;
  photoUrl: string;
  verified: boolean;
  active: boolean;
  avg: number;
  count: number;
};

const emptyForm = {
  name: "",
  phone: "",
  gender: "female",
  area: "",
  experienceYears: "0",
  skills: "",
  bio: "",
  nid: "",
  photoId: "",
  photoUrl: "",
  verified: false,
  active: true,
};

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

export default function CaregiversManager({ items }: { items: CaregiverItem[] }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const set = (k: keyof typeof emptyForm, v: string | boolean) =>
    setForm((f) => ({ ...f, [k]: v }));

  const startEdit = (c: CaregiverItem) => {
    setEditId(c.id);
    setForm({
      name: c.name,
      phone: c.phone,
      gender: c.gender,
      area: c.area,
      experienceYears: String(c.experienceYears),
      skills: c.skills.join(", "),
      bio: c.bio,
      nid: c.nid,
      photoId: c.photoId,
      photoUrl: c.photoUrl,
      verified: c.verified,
      active: c.active,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setEditId(null);
    setForm(emptyForm);
  };

  const onPhoto = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const r = await uploadImage(file, "caregivers");
      setForm((f) => ({ ...f, photoId: r.publicId, photoUrl: r.url }));
    } catch (e: any) {
      showError("ছবি আপলোড হয়নি", e.message);
    } finally {
      setUploading(false);
    }
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        name: form.name,
        phone: form.phone,
        gender: form.gender,
        area: form.area,
        experienceYears: Number(form.experienceYears) || 0,
        skills: form.skills.split(",").map((s) => s.trim()).filter(Boolean),
        bio: form.bio,
        nid: form.nid,
        photoId: form.photoId,
        verified: form.verified,
        active: form.active,
      };
      const res = await fetch(
        editId ? `/api/admin/caregivers/${editId}` : "/api/admin/caregivers",
        {
          method: editId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError("সেভ হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast(editId ? "আপডেট হয়েছে" : "সেবাকর্মী যোগ হয়েছে");
      reset();
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">সেবাকর্মী ম্যানেজমেন্ট</h1>
      <p className="mt-1 text-gray-600">
        যাচাই না করা পর্যন্ত কাউকে "ভেরিফাইড" করবে না। ভেরিফাইড ছাড়া বুকিংয়ে অ্যাসাইন করা যায় না।
      </p>

      <form
        onSubmit={save}
        className="mt-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50"
      >
        <h2 className="mb-4 text-lg font-bold text-emerald-700">
          {editId ? "সেবাকর্মীর তথ্য বদলান" : "নতুন সেবাকর্মী যোগ করুন"}
        </h2>

        <div className="mb-5 flex items-center gap-4">
          <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
            {form.photoUrl ? (
              <img src={form.photoUrl} alt="ছবি" className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-9 w-9" />
            )}
          </div>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-emerald-200 px-5 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">
            {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
            ছবি দিন
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              onChange={(e) => onPhoto(e.target.files?.[0])}
            />
          </label>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <input className={inputCls} placeholder="নাম *" value={form.name} onChange={(e) => set("name", e.target.value)} required />
          <input className={inputCls} placeholder="মোবাইল (01XXXXXXXXX) *" value={form.phone} onChange={(e) => set("phone", e.target.value)} required />
          <select className={inputCls} value={form.gender} onChange={(e) => set("gender", e.target.value)}>
            <option value="female">নারী</option>
            <option value="male">পুরুষ</option>
          </select>
          <input className={inputCls} placeholder="এলাকা (যেমন: মিরপুর)" value={form.area} onChange={(e) => set("area", e.target.value)} />
          <input className={inputCls} placeholder="অভিজ্ঞতা (বছর)" inputMode="numeric" value={form.experienceYears} onChange={(e) => set("experienceYears", e.target.value)} />
          <input className={inputCls} placeholder="NID নম্বর (শুধু অ্যাডমিন দেখবে)" value={form.nid} onChange={(e) => set("nid", e.target.value)} />
        </div>

        <input
          className={`${inputCls} mt-4`}
          placeholder="দক্ষতা (কমা দিয়ে আলাদা করুন: বয়স্ক সেবা, হুইলচেয়ার, ইনজেকশন সহায়তা)"
          value={form.skills}
          onChange={(e) => set("skills", e.target.value)}
        />
        <textarea
          className={`${inputCls} mt-4`}
          rows={2}
          placeholder="সংক্ষিপ্ত পরিচিতি (গ্রাহক দেখবেন)"
          value={form.bio}
          onChange={(e) => set("bio", e.target.value)}
        />

        <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
          <label className="flex items-center gap-2 font-semibold text-gray-700">
            <input type="checkbox" checked={form.verified} onChange={(e) => set("verified", e.target.checked)} className="h-4 w-4 accent-emerald-600" />
            ভেরিফাইড (NID, রেফারেন্স যাচাই হয়েছে)
          </label>
          <label className="flex items-center gap-2 font-semibold text-gray-700">
            <input type="checkbox" checked={form.active} onChange={(e) => set("active", e.target.checked)} className="h-4 w-4 accent-emerald-600" />
            সক্রিয়
          </label>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-7 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 disabled:opacity-60"
          >
            {saving && <Loader2 className="h-4 w-4 animate-spin" />}
            {editId ? "আপডেট করুন" : "যোগ করুন"}
          </button>
          {editId && (
            <button type="button" onClick={reset} className="rounded-full border-2 border-gray-200 px-6 py-2.5 text-sm font-semibold text-gray-600">
              বাতিল
            </button>
          )}
        </div>
      </form>

      <h2 className="mt-10 text-xl font-bold text-emerald-700">সব সেবাকর্মী ({items.length})</h2>
      <div className="mt-4 grid gap-5 md:grid-cols-2">
        {items.length === 0 && (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-10 text-center text-gray-500 md:col-span-2">
            এখনো কেউ নেই
          </div>
        )}
        {items.map((c) => (
          <div key={c.id} className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-100/50">
            <div className="flex gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
                {c.photoUrl ? (
                  <img src={c.photoUrl} alt={c.name} className="h-full w-full object-cover" />
                ) : (
                  <UserRound className="h-8 w-8" />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-bold text-gray-900">{c.name}</h3>
                  {c.verified ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" /> ভেরিফাইড
                    </span>
                  ) : (
                    <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-700">যাচাই বাকি</span>
                  )}
                  {!c.active && <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-semibold text-gray-500">নিষ্ক্রিয়</span>}
                </div>
                <p className="mt-1 text-sm text-gray-600">
                  {c.phone} · {c.gender === "female" ? "নারী" : "পুরুষ"} · {c.area || "এলাকা নেই"}
                </p>
                <p className="text-sm text-gray-600">অভিজ্ঞতা: {c.experienceYears} বছর</p>
                {c.count > 0 && (
                  <p className="mt-1 flex items-center gap-2 text-sm">
                    <Stars value={c.avg} /> {c.avg} ({c.count} রিভিউ)
                  </p>
                )}
                {c.skills.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {c.skills.map((s) => (
                      <span key={s} className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs text-emerald-700">{s}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <div className="mt-4 text-right">
              <button onClick={() => startEdit(c)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 hover:underline">
                <Pencil className="h-4 w-4" /> বদলান
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}