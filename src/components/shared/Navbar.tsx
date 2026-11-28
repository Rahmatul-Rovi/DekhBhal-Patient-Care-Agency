"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, X, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import PremiumButton from "./PremiumButton";
import { authClient } from "@/lib/auth-client";

const links = [
  { href: "/#services", label: "সেবাসমূহ" },
  { href: "/#how", label: "কীভাবে কাজ করে" },
  { href: "/#why", label: "কেন দেখভাল" },
  { href: "/#expat", label: "প্রবাসীদের জন্য" },
  { href: "/#team", label: "আমাদের টিম" },
  { href: "/track", label: "বুকিং ট্র্যাক" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
];

export default function Navbar() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const logout = async () => {
    await authClient.signOut();
    setOpen(false);
    router.push("/");
    router.refresh();
  };

  const smallBtn =
    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition";

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/85 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Logo />

        <nav className="hidden items-center gap-6 xl:flex">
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

        <div className="hidden items-center gap-3 xl:flex">
          {isPending ? null : user ? (
            <>
              {isAdmin && (
                <Link href="/admin" className={`${smallBtn} bg-amber-50 text-amber-700 hover:bg-amber-100`}>
                  <ShieldCheck className="h-4 w-4" /> অ্যাডমিন
                </Link>
              )}
              <Link href="/dashboard" className={`${smallBtn} text-emerald-700 hover:bg-emerald-50`}>
                <LayoutDashboard className="h-4 w-4" /> ড্যাশবোর্ড
              </Link>
              <button onClick={logout} className={`${smallBtn} text-gray-600 hover:bg-gray-100`}>
                <LogOut className="h-4 w-4" /> লগআউট
              </button>
            </>
          ) : (
            <>
              <PremiumButton href="/login" variant="outline" className="!px-5 !py-2.5 !text-sm">
                লগইন
              </PremiumButton>
              <PremiumButton href="/register" variant="outline" className="!px-5 !py-2.5 !text-sm">
                রেজিস্টার
              </PremiumButton>
            </>
          )}
          <PremiumButton href="/book" className="!px-5 !py-2.5 !text-sm">
            সেবা বুক করুন
          </PremiumButton>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-xl p-2 text-emerald-700 hover:bg-emerald-50 xl:hidden"
          aria-label="মেনু"
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-emerald-100 bg-white px-5 pb-6 pt-3 xl:hidden">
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
            {user ? (
              <>
                <p className="px-1 text-sm text-gray-500">
                  লগইন: <span className="font-semibold text-gray-700">{user.name}</span>
                </p>
                {isAdmin && (
                  <PremiumButton href="/admin" variant="outline">অ্যাডমিন প্যানেল</PremiumButton>
                )}
                <PremiumButton href="/dashboard" variant="outline">আমার ড্যাশবোর্ড</PremiumButton>
                <button
                  onClick={logout}
                  className="rounded-full border-2 border-gray-200 px-7 py-3 font-semibold text-gray-600"
                >
                  লগআউট
                </button>
              </>
            ) : (
              <>
                <PremiumButton href="/login" variant="outline">লগইন</PremiumButton>
                <PremiumButton href="/register" variant="outline">রেজিস্টার</PremiumButton>
              </>
            )}
            <PremiumButton href="/book">সেবা বুক করুন</PremiumButton>
          </div>
        </div>
      )}
    </header>
  );
}