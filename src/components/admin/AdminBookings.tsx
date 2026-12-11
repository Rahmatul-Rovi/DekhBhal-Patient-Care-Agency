"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Search,
  Phone,
  MapPin,
  CalendarDays,
  Save,
  Loader2,
  LogOut,
  MessageSquarePlus,
  UserRound,
} from "lucide-react";
import { services } from "@/lib/services";
import { STATUS_LIST, statusInfo, type Status } from "@/lib/status";
import { showError, showToast } from "@/lib/alert";
import { authClient } from "@/lib/auth-client";

export type BookingRow = {
  bookingId: string;
  contactName: string;
  contactPhone: string;
  patientName: string;
  patientAge: number;
  patientCondition: string;
  serviceType: string;
  area: string;
  address: string;
  startDate: string;
  durationDays: number;
  notes: string;
  status: Status;
  caregiverId: string;
  assignedTo: string;
  cg: { name: string; phone: string; email: string; photoUrl: string } | null;
  adminNote: string;
  createdAt: string;
};

export type CaregiverOption = {
  id: string;
  name: string;
  area: string;
  experienceYears: number;
};

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-3 py-2.5 text-sm outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

const fmt = (iso: string) =>
  new Date(iso).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

function BookingCard({
  b,
  caregivers,
}: {
  b: BookingRow;
  caregivers: CaregiverOption[];
}) {
  const router = useRouter();
  const [status, setStatus] = useState<Status>(b.status);
  const [caregiverId, setCaregiverId] = useState(b.caregiverId);
  const [adminNote, setAdminNote] = useState(b.adminNote);
  const [saving, setSaving] = useState(false);

  const serviceTitle = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;

  // আগে বসানো সেবাকর্মী পরে নিষ্ক্রিয় হলেও যেন তালিকায় দেখা যায়
  const options =
    !b.caregiverId || caregivers.some((c) => c.id === b.caregiverId)
      ? caregivers
      : [
          ...caregivers,
          { id: b.caregiverId, name: b.assignedTo || "বর্তমান সেবাকর্মী", area: "", experienceYears: 0 },
        ];

  const save = async () => {
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/bookings/${b.bookingId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, caregiverId, adminNote }),
      });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        showError("সেভ হয়নি", j.message || "আবার চেষ্টা করুন");
        return;
      }
      showToast("সেভ হয়েছে");
      router.refresh();
    } catch {
      showError("ইন্টারনেট সমস্যা");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">
            {b.bookingId}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusInfo[b.status].cls}`}>
            {statusInfo[b.status].label}
          </span>
        </div>
        <span className="text-xs text-gray-400">জমা: {fmt(b.createdAt)}</span>
      </div>

      <h3 className="mt-4 text-lg font-bold text-gray-900">{serviceTitle}</h3>

      <div className="mt-3 grid gap-3 text-sm text-gray-700 md:grid-cols-2">
        <div>
          <p>
            <span className="font-semibold">রোগী:</span> {b.patientName} ({b.patientAge} বছর)
          </p>
          {b.patientCondition && (
            <p className="mt-1">
              <span className="font-semibold">সমস্যা:</span> {b.patientCondition}
            </p>
          )}
          {b.notes && (
            <p className="mt-1">
              <span className="font-semibold">নোট:</span> {b.notes}
            </p>
          )}
        </div>
        <div className="space-y-1.5">
          <p className="flex items-center gap-2">
            <Phone className="h-4 w-4 text-emerald-600" />
            {b.contactName} ·{" "}
            <a href={`tel:${b.contactPhone}`} className="font-semibold text-emerald-700 hover:underline">
              {b.contactPhone}
            </a>
          </p>
          <p className="flex items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
            {b.area}, {b.address}
          </p>
          <p className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-emerald-600" />
            {fmt(b.startDate)} থেকে {b.durationDays} দিন
          </p>
        </div>
      </div>

      {b.cg && (
        <div className="mt-4 flex items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-emerald-500">
            {b.cg.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={b.cg.photoUrl} alt={b.cg.name} className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-7 w-7" />
            )}
          </div>
          <div className="text-sm text-gray-700">
            <p className="font-bold text-gray-900">নিযুক্ত সেবাকর্মী: {b.cg.name}</p>
            <p>
              ফোন:{" "}
              <a href={`tel:${b.cg.phone}`} className="font-semibold text-emerald-700 hover:underline">
                {b.cg.phone}
              </a>
            </p>
            {b.cg.email && <p>ইমেইল: {b.cg.email}</p>}
          </div>
        </div>
      )}

      <div className="mt-5 grid gap-3 rounded-2xl bg-emerald-50/60 p-4 md:grid-cols-3">
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">স্ট্যাটাস</label>
          <select value={status} onChange={(e) => setStatus(e.target.value as Status)} className={inputCls}>
            {STATUS_LIST.map((s) => (
              <option key={s} value={s}>{statusInfo[s].label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            সেবাকর্মী (শুধু ভেরিফাইড)
          </label>
          <select value={caregiverId} onChange={(e) => setCaregiverId(e.target.value)} className={inputCls}>
            <option value="">-- ঠিক হয়নি --</option>
            {options.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.area ? ` · ${c.area}` : ""}
                {c.experienceYears ? ` · ${c.experienceYears} বছর` : ""}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-gray-600">
            অ্যাডমিন নোট (শুধু তুমি দেখবে)
          </label>
          <input
            value={adminNote}
            onChange={(e) => setAdminNote(e.target.value)}
            className={inputCls}
            placeholder="ভেতরের নোট"
          />
        </div>
        <div className="flex flex-wrap gap-3 md:col-span-3">
          <button
            onClick={save}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:-translate-y-0.5 disabled:opacity-60"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            সেভ করুন
          </button>
          <Link
            href={`/admin/bookings/${b.bookingId}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-white px-6 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
          >
            <MessageSquarePlus className="h-4 w-4" /> আপডেট দিন
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function AdminBookings({
  bookings,
  caregivers,
}: {
  bookings: BookingRow[];
  caregivers: CaregiverOption[];
}) {
  const router = useRouter();
  const [filter, setFilter] = useState<Status | "all">("all");
  const [q, setQ] = useState("");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: bookings.length };
    STATUS_LIST.forEach((s) => (c[s] = bookings.filter((b) => b.status === s).length));
    return c;
  }, [bookings]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return bookings.filter((b) => {
      if (filter !== "all" && b.status !== filter) return false;
      if (!term) return true;
      return [b.bookingId, b.contactName, b.contactPhone, b.patientName]
        .join(" ")
        .toLowerCase()
        .includes(term);
    });
  }, [bookings, filter, q]);

  const logout = async () => {
    await authClient.signOut();
    router.push("/");
    router.refresh();
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">বুকিং ম্যানেজমেন্ট</h1>
          <p className="mt-1 text-gray-600">সব বুকিং এক জায়গায়</p>
        </div>
        <button
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-full border-2 border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 transition hover:border-emerald-500 hover:bg-emerald-50"
        >
          <LogOut className="h-4 w-4" /> লগআউট
        </button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-6">
        {[
          { key: "all", label: "সব বুকিং", cls: "bg-white text-gray-800" },
          ...STATUS_LIST.map((s) => ({
            key: s,
            label: statusInfo[s].label,
            cls: statusInfo[s].cls,
          })),
        ].map((c) => (
          <button
            key={c.key}
            onClick={() => setFilter(c.key as Status | "all")}
            className={`rounded-2xl border p-4 text-left shadow-sm transition hover:-translate-y-0.5 ${
              filter === c.key ? "border-emerald-500 ring-4 ring-emerald-100" : "border-emerald-100"
            } ${c.cls}`}
          >
            <p className="text-2xl font-bold">{counts[c.key]}</p>
            <p className="text-xs font-semibold">{c.label}</p>
          </button>
        ))}
      </div>

      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="আইডি, নাম বা ফোন নম্বর দিয়ে খুঁজুন"
          className="w-full rounded-full border border-emerald-200 bg-white py-3 pl-12 pr-5 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
        />
      </div>

      <div className="mt-6 space-y-5">
        {list.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-12 text-center text-gray-500">
            কোনো বুকিং পাওয়া যায়নি
          </div>
        ) : (
          list.map((b) => <BookingCard key={b.bookingId} b={b} caregivers={caregivers} />)
        )}
      </div>
    </div>
  );
}