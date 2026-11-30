import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const bookingId = String(body.bookingId || "").trim().toUpperCase();
  const phone = String(body.phone || "").trim();

  if (!/^DKB-[A-Z0-9]{6}$/.test(bookingId) || !/^01[3-9]\d{8}$/.test(phone)) {
    return NextResponse.json(
      { message: "বুকিং আইডি বা ফোন নম্বর সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const b: any = await Booking.findOne({ bookingId, contactPhone: phone }).lean();

  if (!b) {
    return NextResponse.json(
      { message: "এই তথ্যে কোনো বুকিং পাওয়া যায়নি" },
      { status: 404 }
    );
  }

  return NextResponse.json({
    bookingId: b.bookingId,
    status: b.status,
    serviceType: b.serviceType,
    patientName: b.patientName,
    area: b.area,
    startDate: b.startDate,
    durationDays: b.durationDays,
    assignedTo: b.assignedTo || "",
  });
}