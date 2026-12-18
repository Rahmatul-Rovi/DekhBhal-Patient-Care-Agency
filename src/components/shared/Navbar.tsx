"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  ShieldCheck,
  X,
} from "lucide-react";
import Logo from "./Logo";
import PremiumButton from "./PremiumButton";
import { authClient } from "@/lib/auth-client";

const baseLinks = [
  { href: "/#services", label: "সেবাসমূহ" },
  { href: "/#how", label: "কীভাবে কাজ করে" },
  { href: "/#team", label: "আমাদের টিম" },
  { href: "/track", label: "বুকিং ট্র্যাক" },
  { href: "/join", label: "সেবাকর্মী হোন" },
];

const expatLink = { href: "/#expat", label: "প্রবাসীদের জন্য" };

const otherLinks = [
  { href: "/#why", label: "কেন দেখভাল" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [cg, setCg] = useState({ isCaregiver: false, unread: 0 });
  const moreRef = useRef<HTMLDivElement>(null);
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const mainLinks = isPending ? baseLinks : user ? baseLinks : [...baseLinks, expatLink];
  const moreLinks = isPending ? otherLinks : user ? [expatLink, ...otherLinks] : otherLinks;
  const allLinks = [...mainLinks, ...moreLinks];

  const closeAll = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  // সেবাকর্মী কিনা ও নতুন নোটিফিকেশন কতগুলো (পেজ বদলালে নতুন করে দেখে)
    useEffect(() => {
    if (!user) {
      setCg({ isCaregiver: false, unread: 0 });
      return;
    }
    let alive = true;

    const load = () =>
      fetch("/api/caregiver/me", { cache: "no-store" })
        .then((r) => r.json())
        .then((j) => alive && setCg({ isCaregiver: !!j.isCaregiver, unread: j.unread || 0 }))
        .catch(() => {});

    load();
    // নোটিফিকেশন পড়লে সাথে সাথে নতুন করে আনবে
    window.addEventListener("cg-notif-changed", load);
    // প্রতি ১ মিনিটে নতুন নোটিফিকেশন চেক
    const timer = setInterval(load, 60000);

    return () => {
      alive = false;
      window.removeEventListener("cg-notif-changed", load);
      clearInterval(timer);
    };
  }, [user?.id, pathname]);

  useEffect(() => {
    closeAll();
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeAll();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const goTo = (href: string) => {
    closeAll();
    if (href.startsWith("/#") && pathname === "/") {
      const el = document.getElementById(href.slice(2));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
      }
    }
  };

  const logout = async () => {
    await authClient.signOut();
    closeAll();
    setCg({ isCaregiver: false, unread: 0 });
    router.push("/");
    router.refresh();
  };

  const linkCls =
    "text-[15px] font-medium text-gray-600 transition-colors hover:text-emerald-600";
  const smallBtn =
    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition";

  const Badge = () =>
    cg.unread > 0 ? (
      <span className="rounded-full bg-red-500 px-1.5 py-0.5 text-[11px] font-bold leading-none text-white">
        {cg.unread}
      </span>
    ) : null;

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/90 backdrop-blur-lg">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5">
        <Logo />

        {/* ডেস্কটপ লিংক */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-7">
          {mainLinks.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => goTo(l.href)} className={linkCls}>
              {l.label}
            </Link>
          ))}

          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreOpen((v) => !v)}
              className={`${linkCls} inline-flex items-center gap-1`}
              aria-expanded={moreOpen}
            >
              আরও
              <ChevronDown className={`h-4 w-4 transition ${moreOpen ? "rotate-180" : ""}`} />
            </button>
            {moreOpen && (
              <div className="absolute right-0 top-full mt-3 w-52 rounded-2xl border border-emerald-100 bg-white p-2 shadow-xl shadow-emerald-100/60">
                {moreLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    onClick={() => goTo(l.href)}
                    className="block rounded-xl px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {l.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* ডেস্কটপ বাটন */}
        <div className="hidden items-center gap-2 lg:flex">
          {isPending ? null : user ? (
            <>
              {isAdmin && (
                <Link href="/admin" className={`${smallBtn} bg-amber-50 text-amber-700 hover:bg-amber-100`}>
                  <ShieldCheck className="h-4 w-4" /> অ্যাডমিন
                </Link>
              )}
              {cg.isCaregiver && (
                <Link href="/caregiver" className={`${smallBtn} bg-emerald-600 text-white hover:bg-emerald-700`}>
                  <Bell className="h-4 w-4" /> সেবাকর্মী প্যানেল <Badge />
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
              <Link href="/login" className={`${smallBtn} text-emerald-700 hover:bg-emerald-50`}>
                লগইন
              </Link>
              <Link href="/register" className={`${smallBtn} text-emerald-700 hover:bg-emerald-50`}>
                রেজিস্টার
              </Link>
            </>
          )}
          <PremiumButton href="/book" className="!px-5 !py-2.5 !text-sm">
            সেবা বুক করুন
          </PremiumButton>
        </div>

        {/* মোবাইল মেনু বাটন */}
        <button
          onClick={() => setOpen((v) => !v)}
          className="relative rounded-xl p-2 text-emerald-700 hover:bg-emerald-50 lg:hidden"
          aria-label="মেনু"
          aria-expanded={open}
        >
          {open ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          {!open && cg.unread > 0 && (
            <span className="absolute right-1 top-1 h-3 w-3 rounded-full bg-red-500" />
          )}
        </button>
      </div>

      {/* মোবাইল মেনু */}
      {open && (
        <div className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-emerald-100 bg-white px-5 pb-8 pt-3 lg:hidden">
          <div className="flex flex-col">
            {allLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => goTo(l.href)}
                className="rounded-xl px-3 py-3 font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
              >
                {l.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 border-t border-emerald-100 pt-4">
            {user ? (
              <>
                <p className="px-1 text-sm text-gray-500">
                  লগইন: <span className="font-semibold text-gray-700">{user.name}</span>
                </p>
                {isAdmin && (
                  <PremiumButton href="/admin" variant="outline">অ্যাডমিন প্যানেল</PremiumButton>
                )}
                {cg.isCaregiver && (
                  <PremiumButton href="/caregiver">
                    সেবাকর্মী প্যানেল {cg.unread > 0 && `(${cg.unread} নতুন)`}
                  </PremiumButton>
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