import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { getCaregiverStats } from "@/lib/caregiverStats";
import AdminNav from "@/components/admin/AdminNav";
import CaregiversManager, { type CaregiverItem } from "@/components/admin/CaregiversManager";

export const metadata = { title: "সেবাকর্মী | Admin | Dekhbhal" };

export default async function AdminCaregiversPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin/caregivers");
  if (session.user.role !== "admin") redirect("/admin");

  await connectDB();
  const docs: any[] = await Caregiver.find().sort({ createdAt: -1 }).lean();
  const stats = await getCaregiverStats(docs.map((d) => String(d._id)));

  const items: CaregiverItem[] = docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    phone: d.phone,
    gender: d.gender,
    area: d.area || "",
    experienceYears: d.experienceYears || 0,
    skills: d.skills || [],
    bio: d.bio || "",
    nid: d.nid || "",
    photoId: d.photoId || "",
    photoUrl: d.photoId ? signedUrl(d.photoId, 300) : "",
    verified: !!d.verified,
    active: d.active !== false,
    avg: stats[String(d._id)]?.avg || 0,
    count: stats[String(d._id)]?.count || 0,
  }));

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 py-10">
      <div className="mx-auto max-w-6xl px-5">
        <AdminNav />
        <CaregiversManager items={items} />
      </div>
    </main>
  );
}