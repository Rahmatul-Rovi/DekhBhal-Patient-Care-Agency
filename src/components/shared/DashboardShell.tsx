"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  Bell,
  BadgeCheck,
  CheckCircle2,
  ClipboardList,
  Hourglass,
  Menu,
  PlayCircle,
  Plus,
  Home,
  HeartPulse,
  UserCheck,
  Users,
  XCircle,
  X,
  type LucideIcon,
} from "lucide-react";

export type IconKey =
  | "list"
  | "pending"
  | "confirmed"
  | "ongoing"
  | "completed"
  | "cancelled"
  | "active"
  | "users"
  | "approved"
  | "rejected"
  | "plus"
  | "patients"
  | "home"
   | "bell";

const icons: Record<IconKey, LucideIcon> = {
  list: ClipboardList,
  pending: Hourglass,
  confirmed: CheckCircle2,
  ongoing: PlayCircle,
  completed: BadgeCheck,
  cancelled: XCircle,
  active: PlayCircle,
  users: Users,
  approved: UserCheck,
  rejected: XCircle,
  plus: Plus,
  patients: HeartPulse,
  home: Home,
   bell: Bell,
};

export type NavItem = {
  href: string;
  label: string;
  icon: IconKey;
  count?: number;
  exact?: boolean; // true হলে শুধু এই পাথেই সক্রিয় দেখাবে
  alsoPaths?: string[]; // এই পাথগুলোতেও সক্রিয় দেখাবে
  highlight?: boolean; // সংখ্যা লাল দেখাবে (যেমন নতুন আবেদন)
};

export type NavGroup = { heading?: string; items: NavItem[] };

export default function DashboardShell({
  title,
  subtitle,
  groups,
  children,
}: {
  title: string;
  subtitle?: string;
  groups: NavGroup[];
  children: ReactNode;
}) {
  const pathname = usePathname();
  const sp = useSearchParams();
  const qs = sp.toString();
  const [open, setOpen] = useState(false);

  // পেজ বা ফিল্টার বদলালে মোবাইল সাইডবার বন্ধ
  useEffect(() => {
    setOpen(false);
  }, [pathname, qs]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (item: NavItem) => {
    const [hp, hq] = item.href.split("?");
    const want = new URLSearchParams(hq || "").get("status");
    const cur = sp.get("status");
    if (want !== cur) return false;

    if (pathname === hp) return true;
    if ((item.alsoPaths || []).some((p) => pathname.startsWith(p))) return true;
    if (!item.exact && pathname.startsWith(hp + "/")) return true;
    return false;
  };

  const nav = (
    <nav className="flex flex-col gap-6">
      <div className="px-2">
        <p className="text-lg font-bold text-emerald-700">{title}</p>
        {subtitle && <p className="mt-0.5 truncate text-xs text-gray-500">{subtitle}</p>}
      </div>

      {groups.map((g, gi) => (
        <div key={gi}>
          {g.heading && (
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-gray-400">
              {g.heading}
            </p>
          )}
          <ul className="space-y-1">
            {g.items.map((item) => {
              const Icon = icons[item.icon];
              const active = isActive(item);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                      active
                        ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/30"
                        : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" />
                    <span className="flex-1 truncate">{item.label}</span>
                    {typeof item.count === "number" && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          active
                            ? "bg-white/25 text-white"
                            : item.highlight && item.count > 0
                              ? "bg-red-500 text-white"
                              : "bg-emerald-50 text-emerald-700"
                        }`}
                      >
                        {item.count}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}

      <div className="border-t border-emerald-100 pt-4">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-500 hover:bg-gray-50"
        >
          <Home className="h-[18px] w-[18px]" /> হোম পেজে যান
        </Link>
      </div>
    </nav>
  );

  return (
    <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50">
      {/* মোবাইল বার */}
      <div className="sticky top-20 z-30 flex items-center justify-between border-b border-emerald-100 bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
        <button
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-700"
        >
          <Menu className="h-4 w-4" /> মেনু
        </button>
        <span className="text-sm font-bold text-gray-700">{title}</span>
      </div>

      {/* মোবাইল ড্রয়ার */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-20 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/30" onClick={() => setOpen(false)} />
          <div className="relative h-full w-72 max-w-[85%] overflow-y-auto bg-white p-4 shadow-2xl">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
              aria-label="বন্ধ করুন"
            >
              <X className="h-5 w-5" />
            </button>
            {nav}
          </div>
        </div>
      )}

      <div className="mx-auto flex max-w-[90rem]">
        {/* ডেস্কটপ সাইডবার */}
        <aside className="sticky top-20 hidden h-[calc(100dvh-5rem)] w-64 shrink-0 overflow-y-auto border-r border-emerald-100 bg-white p-4 lg:block xl:w-72">
          {nav}
        </aside>

        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}