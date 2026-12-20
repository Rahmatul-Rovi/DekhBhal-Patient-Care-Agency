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