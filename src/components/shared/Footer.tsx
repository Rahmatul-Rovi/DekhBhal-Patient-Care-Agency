
import {
  Phone,
  Mail,
  MapPin,
  HeartHandshake,
  ArrowUpRight,
  ShieldCheck,
  Heart,
} from "lucide-react";

import Logo from "./Logo";

const services = [
  "ডাক্তার ভিজিটে সহায়তা",
  "টেস্ট ও রিপোর্ট সহায়তা",
  "হাসপাতাল ভর্তি সহায়তা",
  "হাসপাতালে অ্যাটেনড্যান্ট",
  "বাসায় কেয়ার সেবা",
];

const links = [
  { label: "কীভাবে কাজ করে", href: "/#how" },
  { label: "কেন দেখভাল", href: "/#why" },
  { label: "আমাদের টিম", href: "/#team" },
  { label: "সেবাকর্মী হিসেবে যোগ দিন", href: "/join" },
  { label: "প্রশ্নোত্তর", href: "/#faq" },
  { label: "লগইন", href: "/login" },
  { label: "রেজিস্ট্রেশন", href: "/register" },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden border-t border-emerald-100 bg-gradient-to-b from-emerald-50/80 via-white to-white">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-teal-200/30 blur-[110px]" />

      {/* Main Footer */}
      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-16 sm:px-8 lg:pt-20">

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">

          {/* Brand Section */}
          <div>
            <div className="inline-block">
              <Logo />
            </div>

            <p className="mt-5 max-w-xs text-sm leading-8 text-gray-600">
              আপনার অনুপস্থিতিতে, আপনার মতো যত্নে।
              আপনার প্রিয় মানুষের পাশে আমরা আছি।
              বিশ্বাস, আন্তরিকতা ও দায়িত্বশীলতাই
              আমাদের প্রতিশ্রুতি।
            </p>

            {/* Trust Badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-emerald-100 bg-white px-4 py-2.5 shadow-sm">
              <HeartHandshake className="h-4 w-4 text-emerald-600" />
              <span className="text-xs font-bold text-emerald-700">
                যত্নে ও বিশ্বাসে Dekhbhal
              </span>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-base font-extrabold text-gray-900">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500" />
              আমাদের সেবাসমূহ
            </h4>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="group flex items-center gap-2.5 text-sm text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-emerald-700"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 transition-all duration-300 group-hover:scale-150 group-hover:bg-emerald-600" />
                  {service}
                </li>
              ))}
            </ul>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-base font-extrabold text-gray-900">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500" />
              গুরুত্বপূর্ণ লিংক
            </h4>

            <ul className="space-y-3.5">
              {links.map((link) => (
                <li key={link.href + link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-gray-600 transition-all duration-300 hover:translate-x-1 hover:text-emerald-700"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 -translate-y-0.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-base font-extrabold text-gray-900">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-emerald-500 to-teal-500" />
              যোগাযোগ করুন
            </h4>

            <div className="space-y-3">

              {/* Phone */}
              <a
                href="tel:01897601257"
                className="group flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-emerald-600 group-hover:text-white">
                  <Phone className="h-4 w-4" />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-gray-500">
                    ফোন করুন
                  </span>
                  <span className="mt-1 block text-sm font-bold text-gray-800">
                    +880 1897601257
                  </span>
                </span>
              </a>

              {/* Email */}
              <a
                href="mailto:info@dekhbhal.com"
                className="group flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-600 transition-colors group-hover:bg-teal-600 group-hover:text-white">
                  <Mail className="h-4 w-4" />
                </span>

                <span className="min-w-0">
                  <span className="block text-xs text-gray-500">
                    ইমেইল করুন
                  </span>
                  <span className="mt-1 block break-all text-sm font-bold text-gray-800">
                    dekhbhal071@gmail.com
                  </span>
                </span>
              </a>

              {/* Location */}
              <div className="flex items-center gap-3 rounded-2xl border border-emerald-100 bg-white/80 p-3.5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MapPin className="h-4 w-4" />
                </span>

                <span>
                  <span className="block text-xs text-gray-500">
                    আমাদের অবস্থান
                  </span>
                  <span className="mt-1 block text-sm font-bold text-gray-800">
                    ঢাকা, বাংলাদেশ
                  </span>
                </span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Trust Banner */}
        <div className="mt-16 overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-50 via-white to-teal-50 px-5 py-5 sm:px-7">
          <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600 shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>

              <div>
                <p className="text-sm font-bold text-gray-800">
                  আপনার নিরাপত্তা ও বিশ্বাস আমাদের কাছে গুরুত্বপূর্ণ
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  আমরা যত্ন ও সহযোগিতা প্রদানে প্রতিশ্রুতিবদ্ধ।
                </p>
              </div>
            </div>

            <Heart className="h-5 w-5 shrink-0 fill-emerald-500 text-emerald-500" />
          </div>
        </div>
      </div>

      {/* Copyright Area */}
      <div className="relative border-t border-emerald-100 bg-white/70 px-5 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">

          <p className="text-xs font-medium text-gray-500 sm:text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="font-extrabold text-emerald-700">
              Dekhbhal | দেখভাল
            </span>
            । সর্বস্বত্ব সংরক্ষিত।
          </p>

          <p className="max-w-2xl text-xs leading-6 text-gray-500">
            দেখভালের সেবাকর্মীরা সহায়তা ও যত্ন প্রদান করেন,
            চিকিৎসা প্রদান করেন না। চিকিৎসা সংক্রান্ত সেবা
            কেবল যোগ্য চিকিৎসক ও নার্স প্রদান করেন।
          </p>

        </div>
      </div>
    </footer>
  );
}
