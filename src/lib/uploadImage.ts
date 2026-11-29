export async function uploadImage(file: File, folder: "updates" | "caregivers") {
  const fd = new FormData();
  fd.append("file", file);
  fd.append("folder", folder);

  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "আপলোড হয়নি");
  return json as { publicId: string; url: string };
}