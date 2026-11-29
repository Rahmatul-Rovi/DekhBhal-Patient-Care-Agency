import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Patient from "@/models/Patient";
import { getSession } from "@/lib/session";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "আগে লগইন করুন" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "আইডি সঠিক নয়" }, { status: 400 });
  }

  await connectDB();
  await Patient.findOneAndDelete({ _id: id, user: session.user.id });
  return NextResponse.json({ ok: true });
}