import { redirect } from "next/navigation";
import { connectDB } from "@/lib/db";
import { db } from "@/lib/mongo-client";
import Booking from "@/models/Booking";
import Patient from "@/models/Patient";
import { getSession } from "@/lib/session";
import { loadUsers, type UserKind } from "@/lib/adminUsers";
import UsersTable from "@/components/admin/UsersTable";

export const metadata = { title: "ইউজার | Admin | Dekhbhal", robots: { index: false } };

const kinds: UserKind[] = ["admin", "caregiver", "user"];
const titles: Record<string, string> = {
  admin: "অ্যাডমিন",
  caregiver: "সেবাকর্মী ইউজার",
  user: "সাধারণ ইউজার",
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin/users");
  if (session.user.role !== "admin") redirect("/admin");

  const sp = await searchParams;
  const role = kinds.includes(sp.role as UserKind) ? (sp.role as UserKind) : null;

  await connectDB();
  const [all, sessionRows, accountRows, bookingRows, patientRows] = await Promise.all([
    loadUsers(),
    db.collection("session").aggregate([{ $group: { _id: "$userId", last: { $max: "$createdAt" } } }]).toArray(),
    db.collection("account").find({}, { projection: { userId: 1, providerId: 1 } }).toArray(),
    Booking.aggregate([{ $group: { _id: "$user", n: { $sum: 1 } } }]),
    Patient.aggregate([{ $group: { _id: "$user", n: { $sum: 1 } } }]),
  ]);
