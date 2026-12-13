import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import BookingUpdate from "@/models/BookingUpdate";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";
import AdminNav from "@/components/admin/AdminNav";
import UpdateComposer from "@/components/admin/UpdateComposer";
import Timeline, { type TimelineItem } from "@/components/shared/Timeline";

export const metadata = { title: "বুকিং আপডেট | Admin | Dekhbhal" };

export default async function AdminBookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect(`/login?next=/admin/bookings/${id}`);
  if (session.user.role !== "admin") redirect("/admin");

  await connectDB();
  const b: any = await Booking.findOne({ bookingId: id }).lean();
  if (!b) notFound();

  const docs: any[] = await BookingUpdate.find({ bookingId: id }).sort({ createdAt: -1 }).lean();
  const items: TimelineItem[] = docs.map((u) => ({
    id: String(u._id),
    kind: u.kind,
        by: u.createdBy || "",
    byRole: u.byRole || "admin",
    message: u.message,
    images: (u.images || []).map((p: string) => signedUrl(p, 1000)),
    createdAt: new Date(u.createdAt).toISOString(),
  }));

  const st = statusInfo[b.status as Status];
  const title = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 py-10">
      <div className="mx-auto max-w-3xl px-5">
        <AdminNav />
        <Link href="/admin" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> সব বুকিং
        </Link>

        <div className="mt-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">{b.bookingId}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
          </div>
          <h1 className="mt-3 text-xl font-bold text-gray-900">{title}</h1>
          <p className="mt-1 text-sm text-gray-600">
            রোগী: {b.patientName} ({b.patientAge} বছর) · {b.area} · সেবাকর্মী: {b.assignedTo || "ঠিক হয়নি"}
          </p>
        </div>

        <div className="mt-6">
          <UpdateComposer bookingId={b.bookingId} />
        </div>

        <h2 className="mb-4 mt-10 text-xl font-bold text-emerald-700">আপডেটের তালিকা</h2>
        <Timeline items={items} canDelete />
      </div>
    </main>
  );
}