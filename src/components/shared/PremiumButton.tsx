import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "white";
  className?: string;
};

const styles = {
  primary:
    "bg-gradient-to-r from-emerald-500 to-green-600 text-white shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 hover:-translate-y-0.5",
  outline:
    "bg-white text-emerald-700 border-2 border-emerald-200 hover:border-emerald-500 hover:bg-emerald-50 hover:-translate-y-0.5",
  white:
    "bg-white text-emerald-700 shadow-lg shadow-emerald-900/10 hover:shadow-xl hover:-translate-y-0.5",
};

export default function PremiumButton({
  href,
  children,
  variant = "primary",
  className = "",
}: Props) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-all duration-300 ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}