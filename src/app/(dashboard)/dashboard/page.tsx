import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, MapPin, Plus, UserRound, Users, ChevronRight } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { getSession } from "@/lib/session";
import { services } from "@/lib/services";
import { statusInfo, type Status } from "@/lib/status";
import PremiumButton from "@/components/shared/PremiumButton";

export const metadata = { title: "আমার ড্যাশবোর্ড | Dekhbhal | দেখভাল" };

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/dashboard");

  await connectDB();
  const bookings: any[] = await Booking.find({ user: session.user.id })
    .sort({ createdAt: -1 })
    .lean();

  const fmt = (d: Date) =>
    new Date(d).toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  return (
    <main className="min-h-[70vh] bg-gradient-to-br from-emerald-50 via-white to-green-50 py-12">
      <div className="mx-auto max-w-4xl px-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">স্বাগতম, {session.user.name}</h1>
            <p className="mt-1 text-gray-600">{session.user.email}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <PremiumButton href="/dashboard/patients" variant="outline">
              <Users className="h-5 w-5" /> আমার রোগীরা
            </PremiumButton>
            <PremiumButton href="/book">
              <Plus className="h-5 w-5" /> নতুন বুকিং
            </PremiumButton>
          </div>
        </div>

        <h2 className="mt-10 text-xl font-bold text-emerald-700">আমার বুকিংসমূহ</h2>

        {bookings.length === 0 ? (
          <div className="mt-5 rounded-3xl border border-dashed border-emerald-200 bg-white p-12 text-center text-gray-500">
            এখনো কোনো বুকিং নেই।{" "}
            <Link href="/book" className="font-semibold text-emerald-700 underline">
              প্রথম বুকিং করুন
            </Link>
          </div>
        ) : (
          <div className="mt-5 space-y-5">
            {bookings.map((b) => {
              const st = statusInfo[b.status as Status];
              const title = services.find((s) => s.key === b.serviceType)?.title || b.serviceType;
              return (
                <Link
                  key={b.bookingId}
                  href={`/dashboard/${b.bookingId}`}
                  className="group block rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50 transition hover:-translate-y-1 hover:border-emerald-300"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-xl bg-emerald-50 px-3 py-1.5 font-mono text-sm font-bold text-emerald-700">
                      {b.bookingId}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}>{st.label}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-gray-900">{title}</h3>
                  <div className="mt-3 space-y-1.5 text-sm text-gray-700">
                    <p className="flex items-center gap-2">
                      <UserRound className="h-4 w-4 text-emerald-600" />
                      রোগী: {b.patientName} ({b.patientAge} বছর)
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-600" />
                      {b.area}, {b.address}
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-emerald-600" />
                      {fmt(b.startDate)} থেকে {b.durationDays} দিন
                    </p>
                    {b.assignedTo && (
                      <p className="font-semibold text-emerald-700">সেবাকর্মী: {b.assignedTo}</p>
                    )}
                  </div>
                  <p className="mt-4 flex items-center justify-end gap-1 text-sm font-semibold text-emerald-700">
                    আপডেট ও বিস্তারিত দেখুন <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}