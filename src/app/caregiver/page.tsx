/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  Hourglass,
  MapPin,
  PlayCircle,
  ShieldAlert,
  UserRound,
  Camera,
  BellRing,
} from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import { signedUrl } from "@/lib/cloudinary";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";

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

function BookingCard({ b }: { b: any }) {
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
}

const guide = [
  { icon: BellRing, title: "কাজের খবর পান", desc: "Admin কাজ দিলে এখানে নোটিফিকেশন ও ইমেইল আসবে।" },
  { icon: ClipboardCheck, title: "কাজ খুলে দেখুন", desc: "রোগীর তথ্য, ঠিকানা ও সময় দেখে নিন।" },
  { icon: PlayCircle, title: "সেবা শুরু করুন", desc: "রোগীর কাছে পৌঁছে \"সেবা শুরু করেছি\" চাপুন।" },
  { icon: Camera, title: "আপডেট ও ছবি দিন", desc: "ডাক্তার, টেস্ট বা রিপোর্টের খবর ছবিসহ দিন। পরিবার সাথে সাথে দেখবে।" },
];

export default async function CaregiverDashboard({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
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

  const sp = await searchParams;
  const view = sp.status === "running" || sp.status === "finished" ? sp.status : "overview";

  await connectDB();
  const cgId = String(caregiver._id);

  const [bookings, latest, unread]: [any[], any[], number] = await Promise.all([
    Booking.find({ caregiver: caregiver._id }).sort({ startDate: -1 }).lean() as Promise<any[]>,
    Notification.find({ caregiver: cgId }).sort({ createdAt: -1 }).limit(3).lean() as Promise<any[]>,
    Notification.countDocuments({ caregiver: cgId, read: false }),
  ]);

  const isRunning = (b: any) => !["completed", "cancelled"].includes(b.status);
  const running = bookings.filter(isRunning);
  const finished = bookings.filter((b) => !isRunning(b));
  const fresh = bookings.filter((b) => ["pending", "confirmed"].includes(b.status));
  const ongoing = bookings.filter((b) => b.status === "ongoing");
  const done = bookings.filter((b) => b.status === "completed");

  // চলমান / শেষ হওয়া তালিকার পেজ
  if (view !== "overview") {
    const list = view === "running" ? running : finished;
    return (
      <main className="min-h-[70vh] py-10">
        <div className="mx-auto max-w-4xl px-5">
          <h1 className="text-3xl font-bold text-gray-900">
            {view === "running" ? "চলমান কাজ" : "শেষ হওয়া কাজ"}
          </h1>
          <p className="mt-1 text-gray-600">{list.length}টি কাজ</p>

          {list.length === 0 ? (
            <div className="mt-8 rounded-3xl border border-dashed border-emerald-200 bg-white p-12 text-center text-gray-500">
              এই তালিকায় এখন কোনো কাজ নেই।
            </div>
          ) : (
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {list.map((b) => <BookingCard key={b.bookingId} b={b} />)}
            </div>
          )}
        </div>
      </main>
    );
  }

  // ড্যাশবোর্ড (সারসংক্ষেপ)
  const stats = [
    { label: "নতুন কাজ", value: fresh.length, icon: Hourglass, cls: "bg-amber-50 text-amber-600", href: "/caregiver?status=running" },
    { label: "সেবা চলছে", value: ongoing.length, icon: PlayCircle, cls: "bg-emerald-50 text-emerald-600", href: "/caregiver?status=running" },
    { label: "সম্পন্ন", value: done.length, icon: CheckCircle2, cls: "bg-green-50 text-green-700", href: "/caregiver?status=finished" },
  ];

  return (
    <main className="min-h-[70vh] py-10">
      <div className="mx-auto max-w-4xl px-5">
        {/* স্বাগতম */}
        <div className="flex items-center gap-4 rounded-3xl border border-emerald-100 bg-white p-5 shadow-lg shadow-emerald-100/50">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
            {caregiver.photoId ? (
              <img src={signedUrl(caregiver.photoId, 200)} alt={caregiver.name} className="h-full w-full object-cover" />
            ) : (
              <UserRound className="h-8 w-8" />
            )}
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-2xl font-bold text-gray-900">স্বাগতম, {caregiver.name}</h1>
            <p className="text-sm text-gray-600">{caregiver.phone} · {caregiver.area || "ঢাকা"}</p>
          </div>
        </div>

        {/* সংখ্যা */}
        <div className="mt-6 grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <Link
              key={s.label}
              href={s.href}
              className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.cls}`}>
                <s.icon className="h-5 w-5" />
              </span>
              <p className="mt-3 text-3xl font-bold text-gray-900">{s.value}</p>
              <p className="text-sm font-medium text-gray-600">{s.label}</p>
            </Link>
          ))}
        </div>

        {/* নতুন নোটিফিকেশন */}
        <div className="mt-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-lg font-bold text-emerald-700">
              <Bell className="h-5 w-5" /> সর্বশেষ নোটিফিকেশন
              {unread > 0 && (
                <span className="rounded-full bg-red-500 px-2 py-0.5 text-xs font-bold text-white">{unread} নতুন</span>
              )}
            </h2>
            <Link href="/caregiver/notifications" className="text-sm font-semibold text-emerald-700 hover:underline">
              সব দেখুন
            </Link>
          </div>

          {latest.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500">এখনো কোনো নোটিফিকেশন নেই।</p>
          ) : (
            <ul className="mt-4 space-y-2">
              {latest.map((n) => (
                <li key={String(n._id)}>
                  <Link
                    href="/caregiver/notifications"
                    className={`flex items-start justify-between gap-3 rounded-xl border p-3 text-sm ${
                      n.read ? "border-gray-100" : "border-emerald-200 bg-emerald-50"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold text-gray-800">
                      {!n.read && <span className="h-2 w-2 rounded-full bg-red-500" />}
                      {n.title}
                    </span>
                    <span className="shrink-0 text-xs text-gray-400">{fmtTime(n.createdAt)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* চলমান কাজ */}
        <div className="mt-8 flex items-center justify-between">
          <h2 className="text-xl font-bold text-emerald-700">আমার চলমান কাজ ({running.length})</h2>
          {running.length > 4 && (
            <Link href="/caregiver?status=running" className="text-sm font-semibold text-emerald-700 hover:underline">
              সব দেখুন
            </Link>
          )}
        </div>
        {running.length === 0 ? (
          <div className="mt-4 rounded-3xl border border-dashed border-emerald-200 bg-white p-10 text-center text-gray-500">
            এখন কোনো চলমান কাজ নেই। নতুন কাজ এলে এখানে ও ইমেইলে জানানো হবে।
          </div>
        ) : (
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            {running.slice(0, 4).map((b) => <BookingCard key={b.bookingId} b={b} />)}
          </div>
        )}

        {/* কীভাবে কাজ করবেন */}
        <div className="mt-10 rounded-3xl bg-gradient-to-br from-emerald-50 to-white p-6 ring-1 ring-emerald-100">
          <h2 className="text-lg font-bold text-emerald-700">এই প্যানেল কীভাবে কাজ করে</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {guide.map((g, i) => (
              <div key={g.title} className="flex gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white shadow">
                  <g.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-bold text-gray-900">{["১", "২", "৩", "৪"][i]}. {g.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-gray-600">{g.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-xl bg-white p-3 text-xs leading-relaxed text-gray-500">
            মনে রাখবেন: আপনি চিকিৎসা দেবেন না, শুধু সহায়তা ও যত্ন করবেন। জরুরি অবস্থায়
            আপডেটে "জরুরি" বেছে নিয়ে জানান এবং Admin কে ফোন করুন। সেবা "সম্পন্ন" করবেন Admin।
          </p>
        </div>
      </div>
    </main>
  );
}