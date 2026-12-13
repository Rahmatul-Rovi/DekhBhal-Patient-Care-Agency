/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, ReactNode } from "react";
import { Camera, CheckCircle2, Loader2, Send } from "lucide-react";
import { dhakaAreas } from "@/lib/services";
import { skillOptions, availabilityOptions } from "@/lib/caregiverOptions";
import { compressImage } from "@/lib/imageCompress";
import { showError } from "@/lib/alert";

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

function Field({ label, required, children }: { label: string; required?: boolean; children: ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}

function ImagePicker({
  label,
  hint,
  file,
  onPick,
}: {
  label: string;
  hint: string;
  file: File | null;
  onPick: (f: File | null) => void;
}) {
  const [busy, setBusy] = useState(false);
  const preview = file ? URL.createObjectURL(file) : "";

  const handle = async (f?: File) => {
    if (!f) return;
    setBusy(true);
    try {
      onPick(await compressImage(f));
    } catch (e: any) {
      showError("ছবি দেওয়া যায়নি", e.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <label className="block cursor-pointer">
      <span className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label} <span className="text-red-500">*</span>
      </span>
      <div className="flex h-44 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/50 transition hover:border-emerald-400">
        {busy ? (
          <Loader2 className="h-8 w-8 animate-spin text-emerald-500" />
        ) : preview ? (
          <img src={preview} alt={label} className="h-full w-full object-cover" />
        ) : (
          <div className="px-3 text-center text-emerald-600">
            <Camera className="mx-auto h-8 w-8" />
            <p className="mt-2 text-sm font-medium">ছবি বেছে নিন</p>
            <p className="mt-1 text-xs text-gray-500">{hint}</p>
          </div>
        )}
      </div>
      <input
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          handle(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </label>
  );
}

const initial = {
  name: "", phone: "", email: "", gender: "", age: "",
  area: "", presentAddress: "", permanentAddress: "",
  experienceYears: "", education: "", bio: "", availability: "",
  nid: "", refName: "", refPhone: "", emergencyName: "", emergencyPhone: "",
  website: "", // বট ধরার ফাঁদ
};

export default function ApplyForm() {
  const [data, setData] = useState(initial);
  const [skills, setSkills] = useState<string[]>([]);
  const [photo, setPhoto] = useState<File | null>(null);
  const [nidFront, setNidFront] = useState<File | null>(null);
  const [nidBack, setNidBack] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k: keyof typeof initial, v: string) => setData((d) => ({ ...d, [k]: v }));
  const toggleSkill = (s: string) =>
    setSkills((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo || !nidFront || !nidBack) {
      showError("ছবি বাকি", "নিজের ছবি এবং NID এর সামনে ও পেছনের ছবি দিন");
      return;
    }
    if (!consent) {
      showError("সম্মতি দিন", "নিচের সম্মতির ঘরে টিক দিন");
      return;
    }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(data).forEach(([k, v]) => fd.append(k, v));
      skills.forEach((s) => fd.append("skills", s));
      fd.append("consent", "true");
      fd.append("photo", photo);
      fd.append("nidFront", nidFront);
      fd.append("nidBack", nidBack);

      const res = await fetch("/api/caregivers/apply", { method: "POST", body: fd });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        showError("আবেদন হয়নি", json.message || "আবার চেষ্টা করুন");
        return;
      }
      setDone(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      showError("ইন্টারনেট সমস্যা", "সংযোগ পরীক্ষা করে আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div className="mx-auto mt-10 max-w-xl rounded-3xl border border-emerald-100 bg-white p-10 text-center shadow-xl shadow-emerald-100/60">
        <CheckCircle2 className="mx-auto h-16 w-16 text-emerald-500" />
        <h2 className="mt-5 text-2xl font-bold text-gray-900">আবেদন জমা হয়েছে!</h2>
        <p className="mt-3 leading-relaxed text-gray-600">
          আমাদের টিম আপনার তথ্য ও কাগজপত্র যাচাই করবে। প্রয়োজনে আপনার ও রেফারেন্সের
          ফোনে যোগাযোগ করা হবে। অনুমোদন হলে আমরা আপনাকে জানাব।
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="mt-10 space-y-9 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-100/60 md:p-9"
    >
      {/* বট ফাঁদ */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={data.website}
        onChange={(e) => set("website", e.target.value)}
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <section>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">১. ব্যক্তিগত তথ্য</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="পুরো নাম" required>
            <input className={inputCls} value={data.name} onChange={(e) => set("name", e.target.value)} required />
          </Field>
          <Field label="মোবাইল নম্বর" required>
            <input className={inputCls} inputMode="tel" placeholder="01XXXXXXXXX" value={data.phone} onChange={(e) => set("phone", e.target.value)} required />
          </Field>
          <Field label="লিঙ্গ" required>
            <select className={inputCls} value={data.gender} onChange={(e) => set("gender", e.target.value)} required>
              <option value="">-- বেছে নিন --</option>
              <option value="female">নারী</option>
              <option value="male">পুরুষ</option>
            </select>
          </Field>
          <Field label="বয়স" required>
            <input className={inputCls} inputMode="numeric" placeholder="যেমন: 23" value={data.age} onChange={(e) => set("age", e.target.value)} required />
          </Field>
         <Field label="ইমেইল (এই ইমেইল দিয়েই লগইন করবেন)" required>
            <input type="email" className={inputCls} value={data.email} onChange={(e) => set("email", e.target.value)} required />
          </Field>
          <Field label="শিক্ষাগত যোগ্যতা">
            <input className={inputCls} placeholder="যেমন: এইচএসসি" value={data.education} onChange={(e) => set("education", e.target.value)} />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">২. ঠিকানা</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="যে এলাকায় থাকেন / কাজ করতে পারবেন" required>
            <select className={inputCls} value={data.area} onChange={(e) => set("area", e.target.value)} required>
              <option value="">-- এলাকা বেছে নিন --</option>
              {dhakaAreas.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </Field>
          <Field label="বর্তমান ঠিকানা" required>
            <input className={inputCls} placeholder="বাসা/রোড/ব্লক/থানা" value={data.presentAddress} onChange={(e) => set("presentAddress", e.target.value)} required />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="স্থায়ী ঠিকানা (গ্রাম/ইউনিয়ন/থানা/জেলা)" required>
            <input className={inputCls} value={data.permanentAddress} onChange={(e) => set("permanentAddress", e.target.value)} required />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">৩. অভিজ্ঞতা ও দক্ষতা</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="অভিজ্ঞতা (বছর)" required>
            <input className={inputCls} inputMode="numeric" placeholder="নতুন হলে 0 লিখুন" value={data.experienceYears} onChange={(e) => set("experienceYears", e.target.value)} required />
          </Field>
          <Field label="কখন কাজ করতে পারবেন" required>
            <select className={inputCls} value={data.availability} onChange={(e) => set("availability", e.target.value)} required>
              <option value="">-- বেছে নিন --</option>
              {availabilityOptions.map((a) => (
                <option key={a.key} value={a.key}>{a.label}</option>
              ))}
            </select>
          </Field>
        </div>

        <p className="mb-2 mt-5 text-sm font-semibold text-gray-700">যেসব কাজ পারেন (যা যা পারেন টিক দিন)</p>
        <div className="flex flex-wrap gap-2">
          {skillOptions.map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => toggleSkill(s)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                skills.includes(s)
                  ? "bg-emerald-600 text-white shadow"
                  : "border border-emerald-200 text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="mt-5">
          <Field label="নিজের সম্পর্কে কিছু লিখুন">
            <textarea className={inputCls} rows={3} placeholder="আগে কোথায় কাজ করেছেন, কী ধরনের রোগীর সেবা করেছেন..." value={data.bio} onChange={(e) => set("bio", e.target.value)} />
          </Field>
        </div>
      </section>

      <section>
        <h2 className="mb-1 text-lg font-bold text-emerald-700">৪. পরিচয়পত্র ও ছবি</h2>
        <p className="mb-4 text-sm text-gray-500">
          ছবিগুলো প্রাইভেট থাকবে, শুধু যাচাইয়ের জন্য আমাদের অ্যাডমিন দেখবেন। কোনোভাবেই পাবলিক হবে না।
        </p>
        <Field label="NID নম্বর" required>
          <input className={inputCls} inputMode="numeric" value={data.nid} onChange={(e) => set("nid", e.target.value)} required />
        </Field>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          <ImagePicker label="আপনার ছবি" hint="পরিষ্কার, মুখ দেখা যায়" file={photo} onPick={setPhoto} />
          <ImagePicker label="NID এর সামনের পাশ" hint="লেখা পড়া যায় এমন" file={nidFront} onPick={setNidFront} />
          <ImagePicker label="NID এর পেছনের পাশ" hint="লেখা পড়া যায় এমন" file={nidBack} onPick={setNidBack} />
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">৫. রেফারেন্স ও জরুরি যোগাযোগ</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="রেফারেন্স ব্যক্তির নাম" required>
            <input className={inputCls} value={data.refName} onChange={(e) => set("refName", e.target.value)} required />
          </Field>
          <Field label="রেফারেন্সের মোবাইল" required>
            <input className={inputCls} inputMode="tel" placeholder="01XXXXXXXXX" value={data.refPhone} onChange={(e) => set("refPhone", e.target.value)} required />
          </Field>
          <Field label="জরুরি যোগাযোগের নাম (পরিবারের সদস্য)" required>
            <input className={inputCls} value={data.emergencyName} onChange={(e) => set("emergencyName", e.target.value)} required />
          </Field>
          <Field label="জরুরি যোগাযোগের মোবাইল" required>
            <input className={inputCls} inputMode="tel" placeholder="01XXXXXXXXX" value={data.emergencyPhone} onChange={(e) => set("emergencyPhone", e.target.value)} required />
          </Field>
        </div>
      </section>

      <label className="flex items-start gap-3 rounded-2xl bg-emerald-50/70 p-4 text-sm leading-relaxed text-gray-700">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-emerald-600" />
        আমি ঘোষণা করছি যে আমার দেওয়া সব তথ্য সত্য। যাচাইয়ের জন্য আমার তথ্য, কাগজপত্র
        ও রেফারেন্সে যোগাযোগে আমি সম্মত। আমি বুঝি যে সেবাকর্মী হিসেবে আমি চিকিৎসা দেব না,
        শুধু সহায়তা ও যত্ন করব।
      </label>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> জমা হচ্ছে...
          </>
        ) : (
          <>
            আবেদন জমা দিন <Send className="h-5 w-5" />
          </>
        )}
      </button>
    </form>
  );
}