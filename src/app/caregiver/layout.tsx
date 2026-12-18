import { Suspense, type ReactNode } from "react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import DashboardShell, { type NavGroup } from "@/components/shared/DashboardShell";

export default async function CaregiverLayout({ children }: { children: ReactNode }) {
  const { caregiver } = await getCaregiverContext();

  // সেবাকর্মী না হলে সাইডবার নেই (পেজ নিজেই বার্তা দেখাবে)
  if (!caregiver) return <>{children}</>;

  await connectDB();
  const id = String(caregiver._id);

  const [rows, unread] = await Promise.all([
    Booking.aggregate([
      { $match: { caregiver: caregiver._id } },
      { $group: { _id: "$status", n: { $sum: 1 } } },
    ]),
    Notification.countDocuments({ caregiver: id, read: false }),
  ]);

  const c: Record<string, number> = {};
  rows.forEach((r: any) => (c[r._id] = r.n));
  const running = (c.pending || 0) + (c.confirmed || 0) + (c.ongoing || 0);
  const finished = (c.completed || 0) + (c.cancelled || 0);

  const groups: NavGroup[] = [
    {
      heading: "আমার কাজ",
      items: [
        { href: "/caregiver", label: "ড্যাশবোর্ড", icon: "home", exact: true, alsoPaths: ["/caregiver/bookings"] },
        { href: "/caregiver?status=running", label: "চলমান কাজ", icon: "ongoing", count: running, exact: true },
        { href: "/caregiver?status=finished", label: "শেষ হওয়া কাজ", icon: "completed", count: finished, exact: true },
      ],
    },
    {
      heading: "বার্তা",
      items: [
        { href: "/caregiver/notifications", label: "নোটিফিকেশন", icon: "bell", count: unread, highlight: true },
      ],
    },
  ];

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell title="সেবাকর্মী প্যানেল" subtitle={caregiver.name} groups={groups}>
        {children}
      </DashboardShell>
    </Suspense>
  );
}