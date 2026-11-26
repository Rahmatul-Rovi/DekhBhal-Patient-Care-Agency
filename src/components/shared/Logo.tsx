import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-md shadow-emerald-500/30">
        <HeartHandshake className="h-6 w-6" />
      </span>
      <span className="leading-tight">
        <span className="block text-xl font-bold text-emerald-700">
          দেখভাল
        </span>
        <span className="block text-[11px] font-medium tracking-widest text-emerald-500">
          DEKHBHAL
        </span>
      </span>
    </Link>
  );
}