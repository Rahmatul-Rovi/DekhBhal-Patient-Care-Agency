import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import { bookingSchema } from "@/validations/booking";

function makeBookingId() {
  // O, 0, I, 1 বাদ, যাতে ফোনে বলতে ভুল না হয়
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let id = "";
  for (let i = 0; i < 6; i++) {
    id += chars[Math.floor(Math.random() * chars.length)];
  }
  return `DKB-${id}`;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    await connectDB();

    let booking;
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        booking = await Booking.create({
          bookingId: makeBookingId(),
          contactName: d.contactName,
          contactPhone: d.contactPhone,
          patientName: d.patientName,
          patientAge: Number(d.patientAge),
          patientCondition: d.patientCondition || undefined,
          serviceType: d.serviceType,
          area: d.area,
          address: d.address,
          startDate: new Date(d.startDate),
          durationDays: Number(d.durationDays),
          notes: d.notes || undefined,
        });
        break;
      } catch (err: any) {
        // একই আইডি হয়ে গেলে আবার চেষ্টা
        if (err?.code === 11000 && err?.keyPattern?.bookingId) continue;
        throw err;
      }
    }

    if (!booking) {
      return NextResponse.json(
        { message: "বুকিং আইডি তৈরি করা যায়নি, আবার চেষ্টা করুন" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { ok: true, bookingId: booking.bookingId },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking error:", error);
    return NextResponse.json(
      { message: "সার্ভারে সমস্যা হয়েছে, আবার চেষ্টা করুন" },
      { status: 500 }
    );
  }
}