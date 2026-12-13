import { Suspense, type ReactNode } from "react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/session";
import DashboardShell, { type NavGroup } from "@/components/shared/DashboardShell";

export default async function CustomerLayout({ children }: { children: ReactNode }) {
  const session = await getSession();
  if (!session) return <>{children}</>;

  await connectDB();
  const rows = await Booking.aggregate([
    { $match: { user: session.user.id } },
    { $group: { _id: "$status", n: { $sum: 1 } } },
  ]);

  const c: Record<string, number> = {};
  let total = 0;
  rows.forEach((r: any) => {
    c[r._id] = r.n;
    total += r.n;
  });
  const running = (c.pending || 0) + (c.confirmed || 0) + (c.ongoing || 0);

  const groups: NavGroup[] = [
    {
      heading: "আমার বুকিং",
      items: [
        {
          href: "/dashboard",
          label: "সব বুকিং",
          icon: "list",
          count: total,
          exact: true,
          alsoPaths: ["/dashboard/DKB-"],
        },
        { href: "/dashboard?status=active", label: "চলমান", icon: "active", count: running, exact: true },
        { href: "/dashboard?status=completed", label: "সম্পন্ন", icon: "completed", count: c.completed || 0, exact: true },
        { href: "/dashboard?status=cancelled", label: "বাতিল", icon: "cancelled", count: c.cancelled || 0, exact: true },
      ],
    },
    {
      heading: "অন্যান্য",
      items: [
        { href: "/dashboard/patients", label: "আমার রোগীরা", icon: "patients" },
        { href: "/book", label: "নতুন বুকিং", icon: "plus" },
      ],
    },
  ];

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <DashboardShell title="আমার ড্যাশবোর্ড" subtitle={session.user.email} groups={groups}>
        {children}
      </DashboardShell>
    </Suspense>
  );
}