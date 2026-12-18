import { redirect } from "next/navigation";
import { Bell } from "lucide-react";
import { connectDB } from "@/lib/db";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import NotificationList, { type NotifItem } from "@/components/caregiver/NotificationList";
import MarkReadButton from "@/components/caregiver/MarkReadButton";

export const metadata = { title: "নোটিফিকেশন | Dekhbhal | দেখভাল" };

export default async function CaregiverNotificationsPage() {
  const { session, caregiver } = await getCaregiverContext();
  if (!session) redirect("/login?next=/caregiver/notifications");
  if (!caregiver) redirect("/caregiver");

  await connectDB();
  const docs: any[] = await Notification.find({ caregiver: String(caregiver._id) })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();

  const items: NotifItem[] = docs.map((n) => ({
    id: String(n._id),
    title: n.title,
    message: n.message,
    bookingId: n.bookingId || "",
    read: !!n.read,
    time: new Date(n.createdAt).toLocaleString("bn-BD", {
      timeZone: "Asia/Dhaka",
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    }),
  }));

  const unread = items.filter((i) => !i.read).length;

  return (
    <main className="min-h-[70vh] py-10">
      <div className="mx-auto max-w-3xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="flex items-center gap-2 text-3xl font-bold text-gray-900">
            <Bell className="h-7 w-7 text-emerald-600" /> নোটিফিকেশন
          </h1>
          {unread > 0 && <MarkReadButton />}
        </div>
        <p className="mb-6 mt-1 text-gray-600">
          {unread > 0 ? `${unread}টি নতুন` : "সব পড়া হয়েছে"}
        </p>

        <NotificationList items={items} />
      </div>
    </main>
  );
}