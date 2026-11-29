import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { caregiverSchema } from "@/validations/caregiver";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const parsed = caregiverSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const dup = await Caregiver.exists({ phone: parsed.data.phone });
  if (dup) {
    return NextResponse.json({ message: "এই নম্বরে আগেই সেবাকর্মী আছে" }, { status: 409 });
  }

  await Caregiver.create(parsed.data);
  return NextResponse.json({ ok: true }, { status: 201 });
}