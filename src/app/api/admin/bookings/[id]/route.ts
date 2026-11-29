import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { STATUS_LIST } from "@/lib/status";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  if (!STATUS_LIST.includes(body.status)) {
    return NextResponse.json({ message: "স্ট্যাটাস সঠিক নয়" }, { status: 400 });
  }

  await connectDB();
  const current: any = await Booking.findOne({ bookingId: id }).lean();
  if (!current) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }

  const update: any = {
    status: body.status,
    adminNote: String(body.adminNote || "").trim().slice(0, 500),
  };

  const caregiverId = String(body.caregiverId || "");

  if (!caregiverId) {
    update.assignedTo = "";
    update.$unset = { caregiver: 1 };
  } else {
    if (!mongoose.isValidObjectId(caregiverId)) {
      return NextResponse.json({ message: "সেবাকর্মী সঠিক নয়" }, { status: 400 });
    }
    const cg: any = await Caregiver.findById(caregiverId).lean();
    if (!cg) {
      return NextResponse.json({ message: "সেবাকর্মী পাওয়া যায়নি" }, { status: 404 });
    }

    // নতুন কাউকে বসালে তাকে ভেরিফাইড ও সক্রিয় হতে হবে
    const changed = String(current.caregiver || "") !== caregiverId;
    if (changed && (!cg.verified || !cg.active)) {
      return NextResponse.json(
        { message: "শুধু ভেরিফাইড ও সক্রিয় সেবাকর্মী অ্যাসাইন করা যাবে" },
        { status: 400 }
      );
    }

    update.caregiver = cg._id;
    update.assignedTo = cg.name;
  }

  await Booking.findOneAndUpdate({ bookingId: id }, update);
  return NextResponse.json({ ok: true });
}