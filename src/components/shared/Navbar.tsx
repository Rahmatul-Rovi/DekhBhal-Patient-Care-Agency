
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
  ArrowUpRight,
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

const expatLink = {
  href: "/#expat",
  label: "প্রবাসীদের জন্য",
};

const otherLinks = [
  { href: "/#why", label: "কেন দেখভাল" },
  { href: "/#faq", label: "প্রশ্নোত্তর" },
];

type CaregiverData = {
  isCaregiver: boolean;
  unread: number;
};

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const [cg, setCg] = useState<CaregiverData>({
    isCaregiver: false,
    unread: 0,
  });

  const moreRef = useRef<HTMLDivElement>(null);

  const { data: session, isPending } = authClient.useSession();

  const user = session?.user;
  const isAdmin = user?.role === "admin";

  const mainLinks = isPending
    ? baseLinks
    : user
      ? baseLinks
      : [...baseLinks, expatLink];

  const moreLinks = isPending
    ? otherLinks
    : user
      ? [expatLink, ...otherLinks]
      : otherLinks;

  const allLinks = [...mainLinks, ...moreLinks];

  const closeAll = useCallback(() => {
    setOpen(false);
    setMoreOpen(false);
  }, []);

  // Active navigation detection
  const isActive = (href: string) => {
    if (href.startsWith("/#")) {
      return pathname === "/" &&
        typeof window !== "undefined" &&
        window.location.hash === href.slice(1);
    }

    return pathname === href ||
      (href !== "/" && pathname.startsWith(`${href}/`));
  };

  // Caregiver status and notification count
  useEffect(() => {
    if (!user) {
      setCg({ isCaregiver: false, unread: 0 });
      return;
    }

    let alive = true;

    const load = async () => {
      try {
        const response = await fetch("/api/caregiver/me", {
          cache: "no-store",
        });

        if (!response.ok) return;

        const data = await response.json();

        if (alive) {
          setCg({
            isCaregiver: !!data.isCaregiver,
            unread: Number(data.unread) || 0,
          });
        }
      } catch {
        // Keep previous notification state if request fails
      }
    };

    load();

    window.addEventListener("cg-notif-changed", load);

    const timer = setInterval(load, 60000);

    return () => {
      alive = false;
      window.removeEventListener("cg-notif-changed", load);
      clearInterval(timer);
    };
  }, [user?.id, pathname]);

  // Close menu when route changes
  useEffect(() => {
    closeAll();
  }, [pathname, closeAll]);

  // Close menu with Escape key
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeAll();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [closeAll]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (
        moreRef.current &&
        !moreRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  // Prevent background scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Smooth scrolling for homepage sections
  const goTo = (href: string) => {
    closeAll();

    if (href.startsWith("/#") && pathname === "/") {
      const id = href.slice(2);

      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
    }
  };

  // Logout
  const logout = async () => {
    await authClient.signOut();

    closeAll();

    setCg({
      isCaregiver: false,
      unread: 0,
    });

    router.push("/");
    router.refresh();
  };

  const linkCls = (href: string) =>
    `relative inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[14px] font-semibold transition-all duration-300 ${
      isActive(href)
        ? "bg-emerald-50 text-emerald-700"
        : "text-gray-600 hover:bg-emerald-50/80 hover:text-emerald-700"
    }`;

  const smallBtn =
    "inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-semibold transition-all duration-300";

  const Badge = () =>
    cg.unread > 0 ? (
      <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1.5 py-1 text-[10px] font-bold leading-none text-white shadow-sm">
        {cg.unread > 99 ? "99+" : cg.unread}
      </span>
    ) : null;

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-100/70 bg-white/90 shadow-[0_4px_24px_rgba(15,118,110,0.045)] backdrop-blur-xl transition-all duration-300">

      {/* Main Navbar */}
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">

        {/* Logo */}
        <div
          onClick={closeAll}
          className="shrink-0 transition-transform duration-300 hover:scale-[1.02]"
        >
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-1.5"
        >
          {mainLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => goTo(link.href)}
              className={linkCls(link.href)}
            >
              {link.label}

              {isActive(link.href) && (
                <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-emerald-500" />
              )}
            </Link>
          ))}

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((value) => !value)}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-2 text-[14px] font-semibold transition-all duration-300 ${
                moreOpen
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
              }`}
              aria-expanded={moreOpen}
              aria-controls="navbar-more-menu"
            >
              আরও

              <ChevronDown
                className={`h-4 w-4 transition-transform duration-300 ${
                  moreOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {moreOpen && (
              <div
                id="navbar-more-menu"
                className="absolute right-0 top-full mt-3 w-56 origin-top-right rounded-2xl border border-emerald-100/80 bg-white p-2 shadow-[0_15px_45px_rgba(15,118,110,0.12)] animate-in fade-in slide-in-from-top-2 duration-200"
              >
                {moreLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => goTo(link.href)}
                    className={`group flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive(link.href)
                        ? "bg-emerald-50 text-emerald-700"
                        : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-700"
                    }`}
                  >
                    {link.label}

                    <ArrowUpRight className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-1.5 lg:flex xl:gap-2">
          {isPending ? null : user ? (
            <>
              {isAdmin && (
                <Link
                  href="/admin"
                  className={`${smallBtn} border border-amber-200/70 bg-amber-50/70 text-amber-700 hover:border-amber-300 hover:bg-amber-100`}
                >
                  <ShieldCheck className="h-4 w-4" />
                  অ্যাডমিন
                </Link>
              )}

              {cg.isCaregiver && (
                <Link
                  href="/caregiver"
                  className={`${smallBtn} bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-200/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-emerald-200/70`}
                >
                  <Bell className="h-4 w-4" />
                  সেবাকর্মী
                  <Badge />
                </Link>
              )}

              <Link
                href="/dashboard"
                className={`${smallBtn} text-emerald-700 hover:bg-emerald-50`}
              >
                <LayoutDashboard className="h-4 w-4" />
                ড্যাশবোর্ড
              </Link>

              <button
                type="button"
                onClick={logout}
                className={`${smallBtn} text-gray-500 hover:bg-red-50 hover:text-red-600`}
              >
                <LogOut className="h-4 w-4" />
                লগআউট
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className={`${smallBtn} text-emerald-700 hover:bg-emerald-50`}
              >
                লগইন
              </Link>

              <Link
                href="/register"
                className={`${smallBtn} border border-emerald-200 bg-white text-emerald-700 hover:border-emerald-400 hover:bg-emerald-50`}
              >
                রেজিস্টার
              </Link>
            </>
          )}

          <div className="ml-1">
            <PremiumButton
              href="/book"
              className="!rounded-full !px-5 !py-2.5 !text-[13px] !shadow-md !shadow-emerald-200/50 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
            >
              সেবা বুক করুন
            </PremiumButton>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-100 bg-emerald-50/70 text-emerald-700 transition-all duration-300 hover:border-emerald-200 hover:bg-emerald-100 lg:hidden"
          aria-label={open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}

          {!open && cg.unread > 0 && (
            <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[9px] font-bold text-white">
              {cg.unread > 9 ? "9+" : cg.unread}
            </span>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {open && (
        <div
          id="mobile-navigation"
          className="max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-emerald-100/80 bg-white/95 px-5 pb-7 pt-4 shadow-[0_15px_30px_rgba(15,118,110,0.06)] backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {allLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => goTo(link.href)}
                className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[14px] font-semibold transition-all duration-200 ${
                  isActive(link.href)
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-gray-700 hover:bg-emerald-50 hover:text-emerald-700"
                }`}
              >
                {link.label}

                {isActive(link.href) && (
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                )}
              </Link>
            ))}
          </nav>

          {/* Mobile User Actions */}
          <div className="mt-5 flex flex-col gap-3 border-t border-emerald-100 pt-5">
            {isPending ? null : user ? (
              <>
                <div className="mb-1 flex items-center gap-3 rounded-2xl bg-emerald-50/70 p-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-emerald-700 shadow-sm">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-500">
                      লগইন করা হয়েছে
                    </p>
                    <p className="truncate text-sm font-bold text-gray-800">
                      {user.name}
                    </p>
                  </div>
                </div>

                {isAdmin && (
                  <PremiumButton href="/admin" variant="outline">
                    <ShieldCheck className="mr-2 inline h-4 w-4" />
                    অ্যাডমিন প্যানেল
                  </PremiumButton>
                )}

                {cg.isCaregiver && (
                  <PremiumButton href="/caregiver">
                    <Bell className="mr-2 inline h-4 w-4" />
                    সেবাকর্মী প্যানেল
                    {cg.unread > 0 && ` (${cg.unread} নতুন)`}
                  </PremiumButton>
                )}

                <PremiumButton href="/dashboard" variant="outline">
                  <LayoutDashboard className="mr-2 inline h-4 w-4" />
                  আমার ড্যাশবোর্ড
                </PremiumButton>

                <button
                  type="button"
                  onClick={logout}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-red-100 bg-red-50/70 px-6 py-3 text-sm font-semibold text-red-600 transition-all duration-300 hover:border-red-200 hover:bg-red-100"
                >
                  <LogOut className="h-4 w-4" />
                  লগআউট
                </button>
              </>
            ) : (
              <>
                <PremiumButton href="/login" variant="outline">
                  লগইন
                </PremiumButton>

                <PremiumButton href="/register" variant="outline">
                  রেজিস্টার
                </PremiumButton>
              </>
            )}

            <div className="pt-1">
              <PremiumButton href="/book">
                সেবা বুক করুন
              </PremiumButton>
            </div>
          </div>

          {/* Mobile Footer Note */}
          <div className="mt-5 rounded-xl border border-emerald-100/80 bg-gradient-to-r from-emerald-50/80 to-teal-50/70 p-3 text-center">
            <p className="text-xs font-medium text-emerald-700">
              আপনার পরিবারের যত্নে, পাশে আছে দেখভাল ❤️
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
