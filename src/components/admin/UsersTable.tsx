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