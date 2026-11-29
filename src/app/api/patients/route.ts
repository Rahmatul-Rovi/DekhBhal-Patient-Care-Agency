import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Patient from "@/models/Patient";
import { getSession } from "@/lib/session";
import { patientSchema } from "@/validations/patient";

export async function POST(req: Request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: "আগে লগইন করুন" }, { status: 401 });
  }

  const parsed = patientSchema.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) {
    return NextResponse.json(
      { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
      { status: 400 }
    );
  }

  await connectDB();
  const count = await Patient.countDocuments({ user: session.user.id });
  if (count >= 10) {
    return NextResponse.json({ message: "সর্বোচ্চ ১০ জন রোগী সেভ করা যায়" }, { status: 400 });
  }

  await Patient.create({ ...parsed.data, user: session.user.id });
  return NextResponse.json({ ok: true }, { status: 201 });
}