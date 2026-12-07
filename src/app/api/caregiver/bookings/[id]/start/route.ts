import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import BookingUpdate from "@/models/BookingUpdate";
import { getCaregiverContext } from "@/lib/caregiverAuth";

export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { caregiver } = await getCaregiverContext();
  if (!caregiver) return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });

  const { id } = await params;
  await connectDB();

  const updated = await Booking.findOneAndUpdate(
    { bookingId: id, caregiver: caregiver._id, status: { $in: ["pending", "confirmed"] } },
    { status: "ongoing" }
  );
  if (!updated) {
    return NextResponse.json({ message: "সেবা শুরু করা যাচ্ছে না" }, { status: 400 });
  }

  await BookingUpdate.create({
    bookingId: id,
    kind: "arrived",
    message: "সেবাকর্মী সেবা শুরু করেছেন।",
    createdBy: caregiver.name,
    byRole: "caregiver",
  });

  return NextResponse.json({ ok: true });
}