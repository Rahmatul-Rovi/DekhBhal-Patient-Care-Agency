import { NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Review from "@/models/Review";
import { getSession } from "@/lib/session";

const schema = z.object({
  bookingId: z.string().regex(/^DKB-[A-Z0-9]{6}$/),
  rating: z.number().int().min(1, "রেটিং দিন").max(5),
  comment: z.string().trim().max(500, "সর্বোচ্চ ৫০০ অক্ষর").default(""),
});

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "আগে লগইন করুন" }, { status: 401 });
  }

  const parsed = schema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }
  const d = parsed.data;

  await connectDB();
  const booking: any = await Booking.findOne({
    bookingId: d.bookingId,
    user: session.user.id,
  }).lean();

  if (!booking) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }
  if (booking.status !== "completed" || !booking.caregiver) {
    return NextResponse.json(
      { message: "সেবা সম্পন্ন হলে তবেই রিভিউ দেওয়া যায়" },
      { status: 400 }
    );
  }

  try {
    await Review.create({
      bookingId: d.bookingId,
      user: session.user.id,
      userName: session.user.name,
      caregiver: String(booking.caregiver),
      rating: d.rating,
      comment: d.comment,
    });
  } catch (err: any) {
    if (err?.code === 11000) {
      return NextResponse.json({ message: "আপনি আগেই রিভিউ দিয়েছেন" }, { status: 409 });
    }
    throw err;
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}