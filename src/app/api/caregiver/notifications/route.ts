import { NextResponse } from "next/server";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";

// সব নোটিফিকেশন পড়া হয়েছে চিহ্নিত করা
export async function POST() {
  const { caregiver } = await getCaregiverContext();
  if (!caregiver) return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });

  await Notification.updateMany(
    { caregiver: String(caregiver._id), read: false },
    { read: true }
  );
  return NextResponse.json({ ok: true });
}