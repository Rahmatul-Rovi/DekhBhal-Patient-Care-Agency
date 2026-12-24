import { db } from "@/lib/mongo-client";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";

export type UserKind = "admin" | "caregiver" | "user";

export async function loadUsers() {
  await connectDB();
  const [users, cgs] = await Promise.all([
    db.collection("user").find({}).sort({ createdAt: -1 }).toArray(),
    Caregiver.find({ applicationStatus: "approved" }).select("email").lean() as Promise<any[]>,
  ]);