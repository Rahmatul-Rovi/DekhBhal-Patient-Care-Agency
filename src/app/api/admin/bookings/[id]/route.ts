import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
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
  const updated = await Booking.findOneAndUpdate(
    { bookingId: id },
    {
      status: body.status,
      assignedTo: String(body.assignedTo || "").trim().slice(0, 100),
      adminNote: String(body.adminNote || "").trim().slice(0, 500),
    },
    { new: true }
  );

  if (!updated) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}