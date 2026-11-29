import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { connectDB } from "@/lib/db";
import Patient from "@/models/Patient";
import { getSession } from "@/lib/session";
import PatientsManager, { type PatientItem } from "@/components/dashboard/PatientsManager";

export const metadata = { title: "আমার রোগীরা | Dekhbhal | দেখভাল" };

export default async function PatientsPage() {
  const session = await getSession();
  if (!session) redirect("/login?next=/dashboard/patients");

  await connectDB();
  const docs: any[] = await Patient.find({ user: session.user.id }).sort({ createdAt: -1 }).lean();
  const items: PatientItem[] = docs.map((d) => ({
    id: String(d._id),
    name: d.name,
    age: d.age,
    condition: d.condition || "",
    allergies: d.allergies || "",
    medicines: d.medicines || "",
    notes: d.notes || "",
  }));

  return (
    <main className="min-h-[70vh] bg-gradient-to-br from-emerald-50 via-white to-green-50 py-12">
      <div className="mx-auto max-w-3xl px-5">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline">
          <ArrowLeft className="h-4 w-4" /> ড্যাশবোর্ড
        </Link>
        <h1 className="mb-6 mt-4 text-3xl font-bold text-gray-900">আমার রোগীরা</h1>
        <PatientsManager items={items} />
      </div>
    </main>
  );
}