import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";

const schema = z.object({
  applicationStatus: z.enum(["pending", "approved", "rejected"]).optional(),
  verified: z.boolean().optional(),
  active: z.boolean().optional(),
  adminNote: z.string().trim().max(500).optional(),
  email: z.string().trim().toLowerCase().email("সঠিক ইমেইল দিন").optional(),
});

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "আইডি সঠিক নয়" }, { status: 400 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const existing: any = await Caregiver.findById(id).lean();
  if (!existing) {
    return NextResponse.json({ message: "সেবাকর্মী পাওয়া যায়নি" }, { status: 404 });
  }

  const data = parsed.data;
  const finalEmail = data.email ?? existing.email ?? "";

  if (data.email) {
    const dup = await Caregiver.exists({ email: data.email, _id: { $ne: id } });
    if (dup) {
      return NextResponse.json({ message: "এই ইমেইল অন্য সেবাকর্মীর আছে" }, { status: 409 });
    }
  }

  if (data.applicationStatus === "approved" && !finalEmail) {
    return NextResponse.json(
      { message: "অনুমোদনের আগে সেবাকর্মীর লগইন ইমেইল দিন" },
      { status: 400 }
    );
  }

  await Caregiver.findByIdAndUpdate(id, data);
  return NextResponse.json({ ok: true });
}