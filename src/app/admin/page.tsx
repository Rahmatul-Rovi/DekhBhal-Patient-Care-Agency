import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { STATUS_LIST, statusInfo, type Status } from "@/lib/status";
import AdminBookings, {
  type BookingRow,
  type CaregiverOption,
} from "@/components/admin/AdminBookings";

export const metadata = { title: "Admin | Dekhbhal | দেখভাল" };

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin");

  if (session.user.role !== "admin") {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-5">
        <div className="max-w-md rounded-3xl border border-red-100 bg-white p-10 text-center shadow-xl">
          <ShieldAlert className="mx-auto h-14 w-14 text-red-500" />
          <h1 className="mt-4 text-2xl font-bold text-gray-900">অনুমতি নেই</h1>
          <p className="mt-2 text-gray-600">এই পেজ শুধু অ্যাডমিনদের জন্য।</p>
          <Link href="/" className="mt-5 inline-block font-semibold text-emerald-700 hover:underline">
            হোমে ফিরে যান
          </Link>
        </div>
      </main>
    );
  }

  const sp = await searchParams;
  const status = STATUS_LIST.includes(sp.status as Status) ? (sp.status as Status) : null;

  await connectDB();
  const docs: any[] = await Booking.find(status ? { status } : {})
    .sort({ createdAt: -1 })
    .limit(500)
    .lean();
  const cgDocs: any[] = await Caregiver.find({ verified: true, active: true })
    .sort({ name: 1 })
    .lean();

  // নিযুক্ত সেবাকর্মীদের তথ্য (ছবি, ফোন, ইমেইল)
  const assignedIds = Array.from(
    new Set(docs.filter((d) => d.caregiver).map((d) => String(d.caregiver)))
  );
  const assigned: any[] = assignedIds.length
    ? await Caregiver.find({ _id: { $in: assignedIds } }).lean()
    : [];
  const cgMap = new Map(
    assigned.map((c) => [
      String(c._id),
      {
        name: c.name as string,
        phone: c.phone as string,
        email: (c.email || "") as string,
        photoUrl: c.photoId ? signedUrl(c.photoId, 200) : "",
      },
    ])
  );

  const bookings: BookingRow[] = docs.map((d: any) => ({
    bookingId: d.bookingId,
    contactName: d.contactName,
    contactPhone: d.contactPhone,
    patientName: d.patientName,
    patientAge: d.patientAge,
    patientCondition: d.patientCondition || "",
    serviceType: d.serviceType,
    area: d.area,
    address: d.address,
    startDate: new Date(d.startDate).toISOString(),
    durationDays: d.durationDays,
    notes: d.notes || "",
    status: d.status,
    caregiverId: d.caregiver ? String(d.caregiver) : "",
    assignedTo: d.assignedTo || "",
    cg: d.caregiver ? cgMap.get(String(d.caregiver)) || null : null,
    adminNote: d.adminNote || "",
    createdAt: new Date(d.createdAt).toISOString(),
  }));

  const caregivers: CaregiverOption[] = cgDocs.map((c) => ({
    id: String(c._id),
    name: c.name,
    area: c.area || "",
    experienceYears: c.experienceYears || 0,
  }));

  const title = status ? `${statusInfo[status].label} বুকিং` : "সব বুকিং";

  return (
    <main className="min-h-screen py-10">
      <div className="mx-auto max-w-5xl px-5">
        <AdminBookings bookings={bookings} caregivers={caregivers} title={title} />
      </div>
    </main>
  );
}