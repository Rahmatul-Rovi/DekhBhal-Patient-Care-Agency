/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { redirect } from "next/navigation";
import { Bell, CalendarDays, ChevronRight, MapPin, ShieldAlert, UserRound } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import { signedUrl } from "@/lib/cloudinary";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";
import MarkReadButton from "@/components/caregiver/MarkReadButton";

export const metadata = { title: "সেবাকর্মী প্যানেল | Dekhbhal | দেখভাল" };

const fmtDate = (d: Date) =>
  new Date(d).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const fmtTime = (d: Date) =>
  new Date(d).toLocaleString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "short",
    hour: "numeric",
    minute: "2-digit",
  });

export default async function CaregiverDashboard() {
  const { session, caregiver } = await getCaregiverContext();
  if (!session) redirect("/login?next=/caregiver");

  if (!caregiver) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-amber-100 bg-white p-10 text-center shadow-xl">
          <ShieldAlert className="mx-auto h-14 w-14 text-amber-500" />
          <h1 className="mt-4 text-2xl font-bold text-gray-900">সেবাকর্মী অ্যাকাউন্ট পাওয়া যায়নি</h1>
          <p className="mt-2 leading-relaxed text-gray-600">
            আবেদনে যে ইমেইল দিয়েছিলেন সেই ইমেইল দিয়ে লগইন করুন, এবং আপনার আবেদন অনুমোদিত হতে হবে।
            আপনি এখন <span className="font-semibold">{session.user.email}</span> দিয়ে ঢুকেছেন।
          </p>
          <Link href="/join" className="mt-5 inline-block font-semibold text-emerald-700 hover:underline">
            আবেদন করুন
          </Link>
        </div>
      </main>
    );
  }

  await connectDB();
  const cgId = String(caregiver._id);

  const [bookings, notifications]: [any[], any[]] = await Promise.all([
    Booking.find({ caregiver: caregiver._id }).sort({ startDate: -1 }).lean() as Promise<any[]>,
    Notification.find({ caregiver: cgId }).sort({ createdAt: -1 }).limit(15).lean() as Promise<any[]>,
  ]);

  const unread = notifications.filter((n) => !n.read).length;
  const running = bookings.filter((b) => !["completed", "cancelled"].includes(b.status));
  const finished = bookings.filter((b) => ["completed", "cancelled"].includes(b.status));

  const Card = ({ b }: { b: any }) => {
    const st = statusInfo[b.status as Status];
    const title = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;
    return (
      <Link
        href={`/caregiver/bookings/${b.bookingId}`}
        className="group block rounded-3xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-100/50 transition hover:-translate-y-1 hover:border-emerald-300"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-xl bg-emerald-50 px-3 py-1 font-mono text-sm font-bold text-emerald-700">
            {b.bookingId}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
        </div>
        <h3 className="mt-3 font-bold text-gray-900">{title}</h3>
        <div className="mt-2 space-y-1 text-sm text-gray-700">
          <p className="flex items-center gap-2"><UserRound className="h-4 w-4 text-emerald-600" /> {b.patientName} ({b.patientAge} বছর)</p>
          <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-emerald-600" /> {b.area}</p>
          <p className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-emerald-600" /> {fmtDate(b.startDate)} থেকে {b.durationDays} দিন</p>
        </div>
        <p className="mt-3 flex items-center justify-end gap-1 text-sm font-semibold text-emerald-700">
          খুলুন <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </p>
      </Link>
    );
  };

  return (
    <main className="min-h-[70vh] bg-gradient-to-br from-emerald-50 via-white to-green-50 py-12">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
            {caregiver.photoId ? (
              <img src={signedUrl(caregiver.photoId, 200)} alt={caregiver.name} className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-8 w-8" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 md:text-3xl">স্বাগতম, {caregiver.name}</h1>
            <p className="text-sm text-gray-600">সেবাকর্মী প্যানেল · {caregiver.phone}</p>
          </div>
        </div>

        {/* নোটিফিকেশন */}
        <div className="mt-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-700">
              <Bell className="h-5 w-5" /> নোটিফিকেশন
              {unread > 0 && (
                <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">{unread} নতুন</span>
              )}
            </h2>
            {unread > 0 && <MarkReadButton />}
          </div>

          {notifications.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500">এখনো কোনো নোটিফিকেশন নেই।</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {notifications.map((n) => {
                const inner = (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-gray-900">{n.title}</p>
                      <span className="shrink-0 text-xs text-gray-400">{fmtTime(n.createdAt)}</span>
                    </div>
                    <p className="mt-1 text-sm text-gray-600">{n.message}</p>
                  </>
                );
                const cls = `block rounded-2xl border p-4 ${
                  n.read ? "border-gray-100 bg-white" : "border-emerald-200 bg-emerald-50"
                }`;
                return (
                  <li key={String(n._id)}>
                    {n.bookingId ? (
                      <Link href={`/caregiver/bookings/${n.bookingId}`} className={cls}>{inner}</Link>
                    ) : (
                      <div className={cls}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* চলমান কাজ */}
        <h2 className="mt-10 text-xl font-bold text-emerald-700">আমার কাজ ({running.length})</h2>
        {running.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-emerald-200 bg-white p-10 text-center text-gray-500">
            এখন কোনো চলমান কাজ নেই। নতুন কাজ অ্যাসাইন হলে এখানে ও ইমেইলে জানানো হবে।
          </div>
        ) : (
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {running.map((b) => <Card key={b.bookingId} b={b} />)}
          </div>
        )}

        {finished.length > 0 && (
          <>
            <h2 className="mt-10 text-xl font-bold text-gray-700">শেষ হওয়া কাজ ({finished.length})</h2>
            <div className="mt-4 grid gap-5 md:grid-cols-2">
              {finished.map((b) => <Card key={b.bookingId} b={b} />)}
            </div>
          </>
        )}
      </div>
    </main>
  );
}