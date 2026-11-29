import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import BookingUpdate from "@/models/BookingUpdate";
import { getSession } from "@/lib/session";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ uid: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { uid } = await params;
  if (!mongoose.isValidObjectId(uid)) {
    return NextResponse.json({ message: "আইডি সঠিক নয়" }, { status: 400 });
  }

  await connectDB();
  await BookingUpdate.findByIdAndDelete(uid);
  return NextResponse.json({ ok: true });
}