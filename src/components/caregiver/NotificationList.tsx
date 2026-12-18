"use client";

import { useRouter } from "next/navigation";
import { notifyChanged } from "@/lib/cgEvents";

export type NotifItem = {
  id: string;
  title: string;
  message: string;
  bookingId: string;
  read: boolean;
  time: string;
};

export default function NotificationList({ items }: { items: NotifItem[] }) {
  const router = useRouter();

  const open = async (n: NotifItem) => {
    if (!n.read) {
      await fetch("/api/caregiver/notifications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: n.id }),
      }).catch(() => {});
      notifyChanged();
    }
    if (n.bookingId) router.push(`/caregiver/bookings/${n.bookingId}`);
    router.refresh();
  };

  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-10 text-center text-gray-500">
        এখনো কোনো নোটিফিকেশন নেই। নতুন কাজ অ্যাসাইন হলে এখানে দেখা যাবে।
      </div>
    );
  }

  return (
    <ul className="space-y-3">
      {items.map((n) => (
        <li key={n.id}>
          <button
            onClick={() => open(n)}
            className={`block w-full rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 ${
              n.read
                ? "border-gray-100 bg-white"
                : "border-emerald-300 bg-emerald-50 shadow-sm"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2">
                {!n.read && <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-red-500" />}
                <p className="font-semibold text-gray-900">{n.title}</p>
              </div>
              <span className="shrink-0 text-xs text-gray-400">{n.time}</span>
            </div>
            <p className="mt-1 text-sm leading-relaxed text-gray-600">{n.message}</p>
            {n.bookingId && (
              <p className="mt-2 text-xs font-semibold text-emerald-700">
                কাজ দেখতে চাপুন →
              </p>
            )}
          </button>
        </li>
      ))}
    </ul>
  );
}