import { NextResponse } from "next/server";
import Notification from "@/models/Notification";
import { getCaregiverContext } from "@/lib/caregiverAuth";

export async function GET() {
  const { caregiver } = await getCaregiverContext();
  if (!caregiver) return NextResponse.json({ isCaregiver: false, unread: 0 });

  const unread = await Notification.countDocuments({
    caregiver: String(caregiver._id),
    read: false,
  });
  return NextResponse.json({ isCaregiver: true, unread });
}