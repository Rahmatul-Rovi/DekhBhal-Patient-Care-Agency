/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BadgeCheck, CalendarDays, MapPin, UserRound } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Caregiver from "@/models/Caregiver";
import BookingUpdate from "@/models/BookingUpdate";
import Review from "@/models/Review";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { getCaregiverStats } from "@/lib/caregiverStats";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";
import Timeline, { type TimelineItem } from "@/components/shared/Timeline";
import Stars from "@/components/shared/Stars";
import ReviewForm from "@/components/dashboard/ReviewForm";

export const metadata = { title: "বুকিংয়ের বিস্তারিত | Dekhbhal | দেখভাল" };

export default async function BookingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();
  if (!session) redirect(`/login?next=/dashboard/${id}`);

  await connectDB();
  const b: any = await Booking.findOne({ bookingId: id, user: session.user.id }).lean();
  if (!b) notFound();

  let cg: any = null;
  let stat = { avg: 0, count: 0 };
  if (b.caregiver) {
    cg = await Caregiver.findById(b.caregiver).lean();
    if (cg) {
      const stats = await getCaregiverStats([String(cg._id)]);
      stat = stats[String(cg._id)] || stat;
    }
  }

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

  const review: any = await Review.findOne({ bookingId: id }).lean();

  const st = statusInfo[b.status as Status];
  const title = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;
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
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> ড্যাশবোর্ড
        </Link>

        <div className="mt-4 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">{b.bookingId}</span>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">{title}</h1>
          <div className="mt-3 space-y-1.5 text-sm text-gray-700">
            <p className="flex items-center gap-2"><UserRound className="h-4 w-4 text-emerald-600" /> রোগী: {b.patientName} ({b.patientAge} বছর)</p>
            <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-600" /> {b.area}, {b.address}</p>
            <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-emerald-600" /> {fmt(b.startDate)} থেকে {b.durationDays} দিন</p>
          </div>
        </div>

        {cg && (
          <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
            <h2 className="text-lg font-bold text-emerald-700">আপনার সেবাকর্মী</h2>
            <div className="mt-4 flex gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
                {cg.photoId ? (
                  <img src={signedUrl(cg.photoId, 300)} alt={cg.name} className="h-full w-full object-cover" />
                ) : (
                  <UserRound className="h-9 w-9" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-lg font-bold text-gray-900">{cg.name}</h3>
                  {cg.verified && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-700">
                      <BadgeCheck className="h-3.5 w-3.5" /> ভেরিফাইড
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-600">অভিজ্ঞতা: {cg.experienceYears} বছর</p>
                <p className="mt-1 text-sm text-gray-700">
                  ফোন:{" "}
                  <a href={`tel:${cg.phone}`} className="font-semibold text-emerald-700 hover:underline">
                    {cg.phone}
                  </a>
                </p>
                {cg.email && <p className="text-sm text-gray-700">ইমেইল: {cg.email}</p>}
                {stat.count > 0 && (
                  <p className="mt-1 flex items-center gap-2 text-sm text-gray-700">
                    <Stars value={stat.avg} /> {stat.avg} ({stat.count} রিভিউ)
                  </p>
                )}
                {cg.bio && <p className="mt-2 text-sm text-gray-600">{cg.bio}</p>}
              </div>
            </div>
          </div>
        )}

        <h2 className="mb-4 mt-10 text-xl font-bold text-emerald-700">সেবার আপডেট</h2>
        <Timeline items={items} />

        {review ? (
          <div className="mt-10 rounded-3xl border border-emerald-100 bg-white p-6">
            <h3 className="font-bold text-gray-900">আপনার রিভিউ</h3>
            <div className="mt-2"><Stars value={review.rating} size="h-6 w-6" /></div>
            {review.comment && <p className="mt-2 text-gray-700">{review.comment}</p>}
          </div>
        ) : b.status === "completed" && b.caregiver ? (
          <div className="mt-10"><ReviewForm bookingId={b.bookingId} /></div>
        ) : null}
      </div>
    </main>
  );
}