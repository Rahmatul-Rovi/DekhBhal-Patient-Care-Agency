import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { caregiverSchema } from "@/validations/caregiver";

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

  const parsed = caregiverSchema.partial().safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const updated = await Caregiver.findByIdAndUpdate(id, parsed.data, { new: true });
  if (!updated) {
    return NextResponse.json({ message: "সেবাকর্মী পাওয়া যায়নি" }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}