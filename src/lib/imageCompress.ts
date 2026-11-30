export async function compressImage(file: File, maxSide = 1400, quality = 0.8): Promise<File> {
  if (!file.type.startsWith("image/")) throw new Error("শুধু ছবি দিন");

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("ছবিটি পড়া যায়নি। JPG বা PNG ছবি দিন");
  }

  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);

  const blob: Blob | null = await new Promise((res) =>
    canvas.toBlob(res, "image/jpeg", quality)
  );
  if (!blob) throw new Error("ছবি প্রসেস করা যায়নি");

  return new File([blob], "photo.jpg", { type: "image/jpeg" });
}