import { NextResponse } from "next/server";
import { cloudinary, signedUrl } from "@/lib/cloudinary";
import { getCaregiverContext } from "@/lib/caregiverAuth";

const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export async function POST(req: Request) {
  const { session, caregiver } = await getCaregiverContext();
  const isAdmin = session?.user.role === "admin";

  if (!isAdmin && !caregiver) {
    return NextResponse.json({ message: "অনুমতি নেই" }, { status: 401 });
  }

  const form = await req.formData();
  const file = form.get("file");
  // সেবাকর্মী শুধু আপডেটের ছবি দিতে পারবে
  const folder = isAdmin && form.get("folder") === "caregivers" ? "caregivers" : "updates";

  if (!(file instanceof File)) {
    return NextResponse.json({ message: "ফাইল পাওয়া যায়নি" }, { status: 400 });
  }
  if (!ALLOWED.includes(file.type)) {
    return NextResponse.json({ message: "শুধু JPG, PNG বা WEBP ছবি দিন" }, { status: 400 });
  }
  if (file.size > 4 * 1024 * 1024) {
    return NextResponse.json({ message: "ছবি ৪ MB এর বেশি হওয়া যাবে না" }, { status: 400 });
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const result = await new Promise<{ public_id: string }>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream(
          { folder: `dekhbhal/${folder}`, type: "authenticated", resource_type: "image" },
          (err, res) => (err || !res ? reject(err) : resolve(res))
        )
        .end(buffer);
    });

    return NextResponse.json({
      publicId: result.public_id,
      url: signedUrl(result.public_id, 600),
    });
  } catch (e) {
    console.error("Upload error:", e);
    return NextResponse.json({ message: "আপলোড হয়নি, আবার চেষ্টা করুন" }, { status: 500 });
  }
}