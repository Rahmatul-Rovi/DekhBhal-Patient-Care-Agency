import { v2 as cloudinary } from "cloudinary";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});

// প্রাইভেট ছবির সাইন করা লিংক (শুধু সার্ভারে চলবে)
export function signedUrl(publicId: string, width = 1000) {
  return cloudinary.url(publicId, {
    type: "authenticated",
    resource_type: "image",
    sign_url: true,
    secure: true,
    transformation: [{ width, crop: "limit", quality: "auto" }],
  });
}

export { cloudinary };