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