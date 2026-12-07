import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Booking from "@/models/Booking";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { STATUS_LIST } from "@/lib/status";
import { services } from "@/lib/services";
import { notifyCaregiver } from "@/lib/notify";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { id } = await params;
  const body = await req.json().catch(() => ({}));

  if (!STATUS_LIST.includes(body.status)) {
    return NextResponse.json({ message: "স্ট্যাটাস সঠিক নয়" }, { status: 400 });
  }

  await connectDB();
  const current: any = await Booking.findOne({ bookingId: id }).lean();
  if (!current) {
    return NextResponse.json({ message: "বুকিং পাওয়া যায়নি" }, { status: 404 });
  }

  const update: any = {
    status: body.status,
    adminNote: String(body.adminNote || "").trim().slice(0, 500),
  };

  const caregiverId = String(body.caregiverId || "");
  const previousId = String(current.caregiver || "");
  let newCg: any = null;

  if (!caregiverId) {
    update.assignedTo = "";
    update.$unset = { caregiver: 1 };
  } else {
    if (!mongoose.isValidObjectId(caregiverId)) {
      return NextResponse.json({ message: "সেবাকর্মী সঠিক নয়" }, { status: 400 });
    }
    newCg = await Caregiver.findById(caregiverId).lean();
    if (!newCg) {
      return NextResponse.json({ message: "সেবাকর্মী পাওয়া যায়নি" }, { status: 404 });
    }

    const changed = previousId !== caregiverId;
    if (changed && (!newCg.verified || !newCg.active)) {
      return NextResponse.json(
        { message: "শুধু ভেরিফাইড ও সক্রিয় সেবাকর্মী অ্যাসাইন করা যাবে" },
        { status: 400 }
      );
    }

    update.caregiver = newCg._id;
    update.assignedTo = newCg.name;
  }

  await Booking.findOneAndUpdate({ bookingId: id }, update);

  try {
    const title = services.find((s) => s.key === current.serviceType)?.title || "সেবা";
    const date = new Date(current.startDate).toLocaleDateString("bn-BD", {
      timeZone: "Asia/Dhaka",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

    if (newCg && previousId !== caregiverId) {
      await notifyCaregiver({
        caregiverId,
        email: newCg.email,
        name: newCg.name,
        title: "নতুন কাজ অ্যাসাইন করা হয়েছে",
        message: `বুকিং ${id}: ${title}, ${current.area}, ${date} থেকে ${current.durationDays} দিন। বিস্তারিত দেখতে প্যানেলে যান।`,
        bookingId: id,
        path: `/caregiver/bookings/${id}`,
        button: "কাজ দেখুন",
      });
    }

    if (previousId && previousId !== caregiverId) {
      const old: any = await Caregiver.findById(previousId).lean();
      if (old) {
        await notifyCaregiver({
          caregiverId: previousId,
          email: old.email,
          name: old.name,
          title: "কাজ থেকে সরানো হয়েছে",
          message: `বুকিং ${id} থেকে আপনাকে সরিয়ে নেওয়া হয়েছে।`,
          bookingId: id,
          path: "/caregiver",
          button: "প্যানেলে যান",
        });
      }
    }
  } catch (e) {
    console.error("Notification error:", e);
  }

  return NextResponse.json({ ok: true });
}