import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import BookingUpdate from "@/models/BookingUpdate";
import { getCaregiverContext } from "@/lib/caregiverAuth";
import { updateSchema } from "@/validations/update";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { caregiver } = await getCaregiverContext();
  if (!caregiver) return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });

  const { id } = await params;
  const parsed = updateSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  // শুধু নিজের অ্যাসাইন করা বুকিংয়ে
  const booking: any = await Booking.findOne({ bookingId: id, caregiver: caregiver._id }).lean();
  if (!booking) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }
  if (["completed", "cancelled"].includes(booking.status)) {
    return NextResponse.json({ message: "এই বুকিং শেষ, আপডেট দেওয়া যাবে না" }, { status: 400 });
  }

  await BookingUpdate.create({
    bookingId: id,
    ...parsed.data,
    createdBy: caregiver.name,
    byRole: "caregiver",
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}