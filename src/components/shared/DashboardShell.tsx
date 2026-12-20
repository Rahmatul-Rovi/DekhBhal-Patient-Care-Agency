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
  exact?: boolean;
  alsoPaths?: string[];
  highlight?: boolean;
};

export type NavGroup = {
  heading?: string;
  items: NavItem[];
};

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

  // Escape key দিয়ে মোবাইল সাইডবার বন্ধ
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);

    return () => {
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // Drawer open থাকলে background scroll বন্ধ
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Active navigation detection
  const isActive = (item: NavItem) => {
    const [hp, hq] = item.href.split("?");

    const want = new URLSearchParams(hq || "").get("status");
    const cur = sp.get("status");

    if (want !== cur) return false;

    if (pathname === hp) return true;

    if (
      (item.alsoPaths || []).some((p) => pathname.startsWith(p))
    ) {
      return true;
    }

    if (!item.exact && pathname.startsWith(hp + "/")) {
      return true;
    }

    return false;
  };

  // Shared Navigation
  const nav = (
    <nav className="flex flex-col gap-6">

      {/* Sidebar Title Card */}
      <div className="rounded-2xl bg-white/70 px-3 py-3 shadow-sm ring-1 ring-emerald-200">
        <p className="text-lg font-bold text-emerald-800">
          {title}
        </p>

        {subtitle && (
          <p className="mt-0.5 truncate text-xs text-gray-500">
            {subtitle}
          </p>
        )}
      </div>

      {/* Navigation Groups */}
      {groups.map((g, gi) => (
        <div key={gi}>

          {/* Group Heading */}
          {g.heading && (
            <p className="mb-2 px-3 text-[11px] font-bold uppercase tracking-wider text-emerald-700/70">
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
                    onClick={() => setOpen(false)}
                    className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      active
                        ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/30"
                        : "text-emerald-900/80 hover:bg-white/80 hover:text-emerald-700"
                    }`}
                  >
                    <Icon
                      className={`h-[18px] w-[18px] shrink-0 transition-transform duration-300 ${
                        active
                          ? "text-white"
                          : "group-hover:scale-110"
                      }`}
                    />

                    <span className="flex-1 truncate">
                      {item.label}
                    </span>

                    {/* Notification / Count Badge */}
                    {typeof item.count === "number" && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          active
                            ? "bg-white/25 text-white"
                            : item.highlight && item.count > 0
                              ? "bg-red-500 text-white"
                              : "bg-white text-emerald-700"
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

      {/* Back to Homepage */}
      <div className="border-t border-emerald-200 pt-4">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-emerald-800/70 transition-all duration-300 hover:bg-white/80 hover:text-emerald-700"
        >
          <Home className="h-[18px] w-[18px]" />
          হোম পেজে যান
        </Link>
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50">

      {/* Mobile Top Bar */}
      <div className="sticky top-20 z-30 flex items-center justify-between border-b border-emerald-100 bg-white/95 px-5 py-3 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50/60 px-4 py-2 text-sm font-semibold text-emerald-700 transition-all duration-300 hover:bg-emerald-100"
          aria-label="সাইডবার খুলুন"
          aria-expanded={open}
        >
          <Menu className="h-4 w-4" />
          মেনু
        </button>

        <span className="text-sm font-bold text-gray-700">
          {title}
        </span>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-x-0 bottom-0 top-20 z-40 lg:hidden">

          {/* Overlay */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />

          {/* Drawer Content */}
          <div className="relative h-full w-72 max-w-[85%] overflow-y-auto bg-gradient-to-b from-emerald-100 via-emerald-50 to-green-100 p-4 shadow-2xl">

            {/* Close Button */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 rounded-full p-1.5 text-emerald-700 transition-all duration-200 hover:bg-white/80"
              aria-label="বন্ধ করুন"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Navigation */}
            <div className="pt-9">
              {nav}
            </div>
          </div>
        </div>
      )}

      {/* Dashboard Layout */}
      <div className="mx-auto flex max-w-[90rem]">

        {/* Desktop Sidebar */}
        <aside className="sticky top-20 hidden h-[calc(100dvh-5rem)] w-64 shrink-0 overflow-y-auto border-r border-emerald-200 bg-gradient-to-b from-emerald-100 via-emerald-50 to-green-100 p-4 shadow-[4px_0_24px_-12px_rgba(16,185,129,0.35)] lg:block xl:w-72">
          {nav}
        </aside>

        {/* Main Dashboard Content */}
        <div className="min-w-0 flex-1">
          {children}
        </div>

      </div>
    </div>
  );
}