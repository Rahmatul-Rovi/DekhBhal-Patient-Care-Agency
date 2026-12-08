import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, CalendarDays, MapPin, Phone, UserRound } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import BookingUpdate from "@/models/BookingUpdate";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import { signedUrl } from "@/lib/cloudinary";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";
import Timeline, { type TimelineItem } from "@/components/shared/Timeline";
import UpdateComposer from "@/components/admin/UpdateComposer";
import StartButton from "@/components/caregiver/StartButton";

export const metadata = { title: "কাজের বিস্তারিত | Dekhbhal | দেখভাল" };

export default async function CaregiverBookingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const { session, caregiver } = await getCaregiverContext();
  if (!session) redirect(`/login?next=/caregiver/bookings/${id}`);
  if (!caregiver) redirect("/caregiver");

  await connectDB();
  const b: any = await Booking.findOne({ bookingId: id, caregiver: caregiver._id }).lean();
  if (!b) notFound();

  const docs: any[] = await BookingUpdate.find({ bookingId: id }).sort({ createdAt: -1 }).lean();
  const items: TimelineItem[] = docs.map((u) => ({
    id: String(u._id),
    kind: u.kind,
    message: u.message,
    images: (u.images || []).map((p: string) => signedUrl(p, 1000)),
    createdAt: new Date(u.createdAt).toISOString(),
    by: u.createdBy || "",
    byRole: u.byRole || "admin",
  }));

  const st = statusInfo[b.status as Status];
  const title = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;
  const closed = ["completed", "cancelled"].includes(b.status);
  const canStart = ["pending", "confirmed"].includes(b.status);

  const fmt = (d: Date) =>
    new Date(d).toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <main className="min-h-[70vh] bg-gradient-to-br from-emerald-50 via-white to-green-50 py-12">
      <div className="mx-auto max-w-3xl px-5">
        <Link href="/caregiver" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> আমার কাজ
        </Link>

        <div className="mt-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">{b.bookingId}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{title}</h1>

          <div className="mt-4 grid gap-4 text-sm text-gray-700 md:grid-cols-2">
            <div className="space-y-1.5">
              <p className="flex items-center gap-2"><UserRound className="h-4 w-4 text-emerald-600" /> রোগী: <b>{b.patientName}</b> ({b.patientAge} বছর)</p>
              {b.patientCondition && <p><b>সমস্যা:</b> {b.patientCondition}</p>}
              {b.notes && <p><b>বিশেষ নোট:</b> {b.notes}</p>}
            </div>
            <div className="space-y-1.5">
              <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" /> {b.area}, {b.address}</p>
              <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-emerald-600" /> {fmt(b.startDate)} থেকে {b.durationDays} দিন</p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-emerald-600" /> {b.contactName} ·{" "}
                <a href={`tel:${b.contactPhone}`} className="font-semibold text-emerald-700 hover:underline">{b.contactPhone}</a>
              </p>
            </div>
          </div>

          {canStart && (
            <div className="mt-5">
              <StartButton bookingId={b.bookingId} />
            </div>
          )}
        </div>

        {!closed ? (
          <div className="mt-6">
            <UpdateComposer
              bookingId={b.bookingId}
              endpoint={`/api/caregiver/bookings/${b.bookingId}/updates`}
            />
          </div>
        ) : (
          <p className="mt-6 rounded-2xl bg-gray-50 p-4 text-center text-sm text-gray-500">
            এই বুকিং শেষ হয়ে গেছে, নতুন আপডেট দেওয়া যাবে না।
          </p>
        )}

        <h2 className="mb-4 mt-10 text-xl font-bold text-emerald-700">আপডেটের তালিকা</h2>
        <Timeline items={items} />
      </div>
    </main>
  );
}