"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/admin", label: "বুকিং" },
  { href: "/admin/caregivers", label: "সেবাকর্মী" },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <div className="mb-8 flex gap-2">
      {items.map((i) => {
        const active =
          i.href === "/admin" ? pathname === "/admin" || pathname.startsWith("/admin/bookings") : pathname.startsWith(i.href);
        return (
          <Link
            key={i.href}
            href={i.href}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
              active
                ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-md shadow-emerald-500/30"
                : "border border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50"
            }`}
          >
            {i.label}
          </Link>
        );
      })}
    </div>
  );
}