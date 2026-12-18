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