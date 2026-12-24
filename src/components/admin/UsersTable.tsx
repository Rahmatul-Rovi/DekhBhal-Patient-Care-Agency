/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { BadgeCheck, ChevronRight, MailWarning, Search, ShieldCheck, UserRound, X } from "lucide-react";

export type UserRow = {
  id: string;
  name: string;
  email: string;
  image: string;
  emailVerified: boolean;
  kind: "admin" | "caregiver" | "user";
  caregiverId: string;
  createdAt: string;
  lastLoginAt: string;
  methods: string[];
  bookingCount: number;
  patientCount: number;
};

const kindInfo = {
  admin: { label: "অ্যাডমিন", cls: "bg-amber-100 text-amber-700" },
  caregiver: { label: "সেবাকর্মী", cls: "bg-emerald-100 text-emerald-700" },
  user: { label: "সাধারণ ইউজার", cls: "bg-sky-100 text-sky-700" },
};

// সব সময় বাংলাদেশ সময়ে
const fmt = (iso: string) =>
  iso
    ? new Date(iso).toLocaleString("bn-BD", {
        timeZone: "Asia/Dhaka",
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })
    : "—";

function Avatar({ u, size = "h-12 w-12" }: { u: UserRow; size?: string }) {
  return (
    <div className={`flex ${size} shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500`}>
      {u.image ? <img src={u.image} alt={u.name} className="h-full w-full object-cover" referrerPolicy="no-referrer" /> : <UserRound className="h-1/2 w-1/2" />}
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-emerald-50 py-3">
      <span className="text-xs font-semibold text-gray-500">{label}</span>
      <span className="break-words text-gray-800">{value}</span>
    </div>
  );
}

export default function UsersTable({ users, title }: { users: UserRow[]; title: string }) {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<UserRow | null>(null);

  const list = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return users;
    return users.filter((u) => `${u.name} ${u.email}`.toLowerCase().includes(t));
  }, [users, q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
      <p className="mt-1 text-gray-600">{users.length} জন · সময় বাংলাদেশ সময়ে</p>

      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="নাম বা ইমেইল দিয়ে খুঁজুন"
          className="w-full rounded-full border border-emerald-200 bg-white py-3 pl-12 pr-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        />
      </div>

      <div className="mt-6 space-y-3">
        {list.length === 0 && (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-12 text-center text-gray-500">
            কোনো ইউজার পাওয়া যায়নি
          </div>
        )}
        {list.map((u) => (
          <button
            key={u.id}
            onClick={() => setSelected(u)}
            className="group flex w-full items-center gap-4 rounded-2xl border border-emerald-100 bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
          >
            <Avatar u={u} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <p className="truncate font-bold text-gray-900">{u.name || "নাম নেই"}</p>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${kindInfo[u.kind].cls}`}>
                  {kindInfo[u.kind].label}
                </span>
                {!u.emailVerified && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-semibold text-red-600">
                    <MailWarning className="h-3 w-3" /> ভেরিফাই বাকি
                  </span>
                )}
              </div>
              <p className="truncate text-sm text-gray-600">{u.email}</p>
              <p className="mt-0.5 text-xs text-gray-400">সর্বশেষ লগইন: {fmt(u.lastLoginAt)}</p>
            </div>
            <ChevronRight className="h-5 w-5 shrink-0 text-emerald-500 transition group-hover:translate-x-1" />
          </button>
        ))}
      </div>

      {/* ডান পাশের ডিটেইল সাইডবার */}
      {selected && (
        <div className="fixed inset-0 z-[60]">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSelected(null)} />
          <aside className="absolute right-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl">
            <button
              onClick={() => setSelected(null)}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-500 hover:bg-gray-100"
              aria-label="বন্ধ করুন"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-col items-center pt-4 text-center">
              <Avatar u={selected} size="h-24 w-24" />
              <h2 className="mt-4 text-xl font-bold text-gray-900">{selected.name || "নাম নেই"}</h2>
              <span className={`mt-2 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${kindInfo[selected.kind].cls}`}>
                {selected.kind === "admin" ? <ShieldCheck className="h-3.5 w-3.5" /> : selected.kind === "caregiver" ? <BadgeCheck className="h-3.5 w-3.5" /> : null}
                {kindInfo[selected.kind].label}
              </span>
            </div>

            <div className="mt-6">
              <Row label="ইমেইল" value={selected.email} />
              <Row
                label="ইমেইল ভেরিফাই"
                value={selected.emailVerified ? <span className="font-semibold text-emerald-700">হ্যাঁ, যাচাই হয়েছে</span> : <span className="font-semibold text-red-600">না, এখনো হয়নি</span>}
              />
              <Row label="লগইনের মাধ্যম" value={selected.methods.length ? selected.methods.join(", ") : "—"} />
              <Row label="অ্যাকাউন্ট খোলা হয়েছে" value={fmt(selected.createdAt)} />
              <Row label="সর্বশেষ লগইন" value={fmt(selected.lastLoginAt)} />
              <Row label="মোট বুকিং" value={`${selected.bookingCount}টি`} />
              <Row label="সেভ করা রোগী" value={`${selected.patientCount} জন`} />
            </div>

            {selected.caregiverId && (
              <Link
                href={`/admin/caregivers/${selected.caregiverId}`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-500/30"
              >
                সেবাকর্মীর পুরো প্রোফাইল দেখুন
              </Link>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}