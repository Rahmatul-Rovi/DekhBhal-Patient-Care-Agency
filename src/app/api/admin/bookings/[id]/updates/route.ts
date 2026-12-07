import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import BookingUpdate from "@/models/BookingUpdate";
import { getSession } from "@/lib/session";
import { updateSchema } from "@/validations/update";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { id } = await params;
  const parsed = updateSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const exists = await Booking.exists({ bookingId: id });
  if (!exists) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }

  await BookingUpdate.create({
    bookingId: id,
    ...parsed.data,
    createdBy: session.user.name,
    byRole: "admin",
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}