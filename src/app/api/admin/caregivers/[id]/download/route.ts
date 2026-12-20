import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";

const FIELDS: Record<string, { key: string; name: string }> = {
  photo: { key: "photoId", name: "photo" },
  nidFront: { key: "nidFrontId", name: "nid-front" },
  nidBack: { key: "nidBackId", name: "nid-back" },
};

export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getSession();
  if (!session || session.user.role !== "admin") {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return NextResponse.json({ message: "আইডি সঠিক নয়" }, { status: 400 });
  }

  const type = new URL(req.url).searchParams.get("type") || "";
  const field = FIELDS[type];
  if (!field) {
    return NextResponse.json({ message: "ধরন সঠিক নয়" }, { status: 400 });
  }

  await connectDB();
  const c: any = await Caregiver.findById(id).lean();
  const publicId = c?.[field.key];
  if (!c || !publicId) {
    return NextResponse.json({ message: "ছবি পাওয়া যায়নি" }, { status: 404 });
  }

  // মূল সাইজেই (বড় করে) আনা হচ্ছে
  const upstream = await fetch(signedUrl(publicId, 4000));
  if (!upstream.ok) {
    return NextResponse.json({ message: "ছবি আনা যায়নি" }, { status: 502 });
  }

  const buf = await upstream.arrayBuffer();
  const contentType = upstream.headers.get("content-type") || "image/jpeg";
  const ext = contentType.includes("png") ? "png" : contentType.includes("webp") ? "webp" : "jpg";

  // ফাইলের নামে শুধু নিরাপদ অক্ষর, বাংলা নাম থাকলে UTF-8 আকারে
   const safeName = String(c.name || "caregiver").replace(/[^\p{L}\p{N}]+/gu, "-").slice(0, 40);
  const filename = `${safeName}_${field.name}.${ext}`;

  return new NextResponse(buf, {
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${field.name}.${ext}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
      "Cache-Control": "private, no-store",
    },
  });
}