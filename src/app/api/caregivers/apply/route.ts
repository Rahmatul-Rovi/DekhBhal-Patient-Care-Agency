import crypto from "crypto";
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { cloudinary } from "@/lib/cloudinary";
import { applySchema } from "@/validations/caregiverApply";

const MAX_SIZE = 3 * 1024 * 1024; // কম্প্রেসের পরে ৩ MB এর বেশি হবে না

// ফাইলের আসল ধরন মিলিয়ে দেখা (JPEG / PNG / WEBP)
function isRealImage(buf: Buffer) {
  const jpg = buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
  const png = buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47;
  const webp =
    buf.subarray(0, 4).toString() === "RIFF" && buf.subarray(8, 12).toString() === "WEBP";
  return jpg || png || webp;
}

function uploadBuffer(buffer: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    cloudinary.uploader
      .upload_stream(
        { folder: "dekhbhal/caregivers", type: "authenticated", resource_type: "image" },
        (err, res) => (err || !res ? reject(err) : resolve(res.public_id))
      )
      .end(buffer);
  });
}

async function readImage(form: FormData, key: string) {
  const f = form.get(key);
  if (!(f instanceof File) || f.size === 0) return { error: "তিনটি ছবিই দিতে হবে" };
  if (f.size > MAX_SIZE) return { error: "ছবি ৩ MB এর বেশি হওয়া যাবে না" };
  const buf = Buffer.from(await f.arrayBuffer());
  if (!isRealImage(buf)) return { error: "শুধু JPG, PNG বা WEBP ছবি দিন" };
  return { buf };
}

export async function POST(req: Request) {
  try {
    const form = await req.formData();

    // বট ধরার ফাঁদ: মানুষ এই ঘর দেখতে পায় না, তাই ফাঁকা থাকে
    if (form.get("website")) return NextResponse.json({ ok: true });

    const raw: Record<string, unknown> = {};
    for (const key of [
      "name", "phone", "email", "gender", "age", "area", "presentAddress",
      "permanentAddress", "experienceYears", "education", "bio", "availability",
      "nid", "refName", "refPhone", "emergencyName", "emergencyPhone", "consent",
    ]) {
      raw[key] = String(form.get(key) ?? "");
    }
    raw.skills = form.getAll("skills").map(String);

    const parsed = applySchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { message: parsed.error.issues[0]?.message || "তথ্য সঠিক নয়" },
        { status: 400 }
      );
    }
    const d = parsed.data;

    const photo = await readImage(form, "photo");
    const nidFront = await readImage(form, "nidFront");
    const nidBack = await readImage(form, "nidBack");
    for (const r of [photo, nidFront, nidBack]) {
      if ("error" in r) return NextResponse.json({ message: r.error }, { status: 400 });
    }

    await connectDB();

    // একই আইপি থেকে ২৪ ঘণ্টায় ৫টির বেশি আবেদন নয়
    const ip = (req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
    const ipHash = crypto
      .createHash("sha256")
      .update(ip + (process.env.BETTER_AUTH_SECRET || ""))
      .digest("hex");

    const recent = await Caregiver.countDocuments({
      ipHash,
      createdAt: { $gt: new Date(Date.now() - 24 * 60 * 60 * 1000) },
    });
    if (recent >= 5) {
      return NextResponse.json(
        { message: "আজ অনেকগুলো আবেদন হয়ে গেছে, কাল আবার চেষ্টা করুন" },
        { status: 429 }
      );
    }

        const dup = await Caregiver.exists({
      $or: [{ phone: d.phone }, { nid: d.nid }, { email: d.email }],
    });
    if (dup) {
      return NextResponse.json(
        { message: "এই ফোন নম্বর বা NID দিয়ে আগেই আবেদন করা হয়েছে" },
        { status: 409 }
      );
    }

    const [photoId, nidFrontId, nidBackId] = await Promise.all([
      uploadBuffer((photo as { buf: Buffer }).buf),
      uploadBuffer((nidFront as { buf: Buffer }).buf),
      uploadBuffer((nidBack as { buf: Buffer }).buf),
    ]);

    await Caregiver.create({
      name: d.name,
      phone: d.phone,
      email: d.email,
      gender: d.gender,
      age: Number(d.age),
      area: d.area,
      presentAddress: d.presentAddress,
      permanentAddress: d.permanentAddress,
      experienceYears: Number(d.experienceYears),
      skills: d.skills,
      education: d.education,
      bio: d.bio,
      availability: d.availability,
      nid: d.nid,
      photoId,
      nidFrontId,
      nidBackId,
      refName: d.refName,
      refPhone: d.refPhone,
      emergencyName: d.emergencyName,
      emergencyPhone: d.emergencyPhone,
      applicationStatus: "pending",
      verified: false,
      active: false,
      source: "application",
      ipHash,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Caregiver apply error:", error);
    return NextResponse.json(
      { message: "সার্ভারে সমস্যা হয়েছে, আবার চেষ্টা করুন" },
      { status: 500 }
    );
  }
}