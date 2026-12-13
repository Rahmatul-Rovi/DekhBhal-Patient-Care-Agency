import { Suspense, type ReactNode } from "react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { STATUS_LIST, statusInfo } from "@/lib/status";
import { appStatusList, appStatusInfo } from "@/lib/caregiverOptions";
import DashboardShell, { type NavGroup } from "@/components/shared/DashboardShell";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  // অ্যাডমিন না হলে সাইডবার নেই (পেজ নিজে লগইন/অনুমতির মেসেজ দেখাবে)
  if (!session || session.user.role !== "admin") return <>{children}</>;

  await connectDB();
  const [bRows, cRows] = await Promise.all([
    Booking.aggregate([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
    Caregiver.aggregate([{ $group: { _id: "$applicationStatus", n: { $sum: 1 } } }]),
  ]);

  const bCount: Record<string, number> = {};
  let bTotal = 0;
  bRows.forEach((r: any) => {
    bCount[r._id] = r.n;
    bTotal += r.n;
  });

  const cCount: Record<string, number> = {};
  let cTotal = 0;
  cRows.forEach((r: any) => {
    cCount[r._id] = r.n;
    cTotal += r.n;
  });

  const groups: NavGroup[] = [
    {
      heading: "বুকিং",
      items: [
        {
          href: "/admin",
          label: "সব বুকিং",
          icon: "list",
          count: bTotal,
          exact: true,
          alsoPaths: ["/admin/bookings"],
        },
        ...STATUS_LIST.map((s) => ({
          href: `/admin?status=${s}`,
          label: statusInfo[s].label,
          icon: s,
          count: bCount[s] || 0,
          exact: true,
          highlight: s === "pending",
        })),
      ],
    },
    {
      heading: "সেবাকর্মী",
      items: [
        { href: "/admin/caregivers", label: "সব সেবাকর্মী", icon: "users", count: cTotal },
        ...appStatusList.map((s) => ({
          href: `/admin/caregivers?status=${s}`,
          label: appStatusInfo[s].label,
          icon: s,
          count: cCount[s] || 0,
          highlight: s === "pending",
        })),
      ],
    },
  ];

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell title="অ্যাডমিন প্যানেল" subtitle={session.user.email} groups={groups}>
        {children}
      </DashboardShell>
    </Suspense>
  );
}