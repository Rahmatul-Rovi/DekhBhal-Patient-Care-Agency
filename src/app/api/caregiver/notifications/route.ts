import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";

export async function POST(req: Request) {
  const { caregiver } = await getCaregiverContext();
  if (!caregiver) return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const filter: any = { caregiver: String(caregiver._id), read: false };

  if (body.id) {
    if (!mongoose.isValidObjectId(body.id)) {
      return NextResponse.json({ message: "আইডি সঠিক নয়" }, { status: 400 });
    }
    filter._id = body.id;
  }

  await Notification.updateMany(filter, { read: true });
  return NextResponse.json({ ok: true });
}