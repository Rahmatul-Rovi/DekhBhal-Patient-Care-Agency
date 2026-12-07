import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";

export async function getCaregiverContext() {
  const session = await getSession();
  if (!session || !session.user.emailVerified) {
    return { session, caregiver: null as any };
  }
  await connectDB();
  const caregiver: any = await Caregiver.findOne({
    email: session.user.email.toLowerCase(),
    applicationStatus: "approved",
    verified: true,
    active: true,
  }).lean();
  return { session, caregiver };
}