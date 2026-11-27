"use client";

import { useState } from "react";
import { Menu, X, Phone } from "lucide-react";
import Logo from "./Logo";
import PremiumButton from "./PremiumButton";

const links = [
  { href: "/#services", label: "সেবাসমূহ" },
  { href: "/#how", label: "কীভাবে কাজ করে" },
  { href: "/#why", label: "কেন দেখভাল" },
  { href: "/#expat", label: "প্রবাসীদের জন্য" },
  { href: "/#team", label: "আমাদের টিম" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-[15px] font-medium text-gray-600 transition-colors hover:text-emerald-600"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="tel:01897601257"
            className="flex items-center gap-2 text-sm font-semibold text-emerald-700"
          >
            <Phone className="h-4 w-4" /> 01897601257
          </a>
          <PremiumButton href="/login" variant="outline" className="!px-5 !py-2.5 !text-sm">
            লগইন
          </PremiumButton>
          <PremiumButton href="/book" className="!px-5 !py-2.5 !text-sm">
            সেবা বুক করুন
          </PremiumButton>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-emerald-700 hover:bg-emerald-50 lg:hidden"
          aria-label="মেনু"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-100 bg-white px-5 pb-6 pt-3 lg:hidden">
          <div className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {l.label}
              </a>
            ))}
          </div>
          <div className="mt-4 flex flex-col gap-3">
            <PremiumButton href="/login" variant="outline">লগইন</PremiumButton>
            <PremiumButton href="/book">সেবা বুক করুন</PremiumButton>
          </div>
        </div>
      )}
    </header>
  );
}