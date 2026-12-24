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

  const cgByEmail = new Map<string, string>();
  cgs.forEach((c) => c.email && cgByEmail.set(String(c.email).toLowerCase(), String(c._id)));

  return users.map((u: any) => {
    const email = String(u.email || "").toLowerCase();
    const caregiverId = cgByEmail.get(email) || "";
    const kind: UserKind = u.role === "admin" ? "admin" : caregiverId ? "caregiver" : "user";
    return {
      id: String(u._id),
      name: (u.name || "") as string,
      email: (u.email || "") as string,
      image: (u.image || "") as string,
      emailVerified: !!u.emailVerified,
      kind,
      caregiverId,
      createdAt: new Date(u.createdAt).toISOString(),
      lastLoginAt: u.lastLoginAt ? new Date(u.lastLoginAt).toISOString() : "",
    };
  });
}