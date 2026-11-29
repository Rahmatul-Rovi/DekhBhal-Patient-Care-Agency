import { z } from "zod";
import { kindKeys } from "@/lib/updateKinds";

export const updateSchema = z.object({
  kind: z.string().refine((k) => kindKeys.includes(k), "ধরন সঠিক নয়"),
  message: z.string().trim().min(2, "আপডেটের লেখা দিন").max(1000, "সর্বোচ্চ ১০০০ অক্ষর"),
  images: z
    .array(z.string().startsWith("dekhbhal/updates/"))
    .max(6, "সর্বোচ্চ ৬টি ছবি"),
});