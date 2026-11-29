import { z } from "zod";

export const caregiverSchema = z.object({
  name: z.string().trim().min(2, "নাম লিখুন").max(80),
  phone: z.string().trim().regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন"),
  gender: z.enum(["male", "female"], { message: "লিঙ্গ বেছে নিন" }),
  area: z.string().trim().max(100),
  experienceYears: z.number().int().min(0).max(60),
  skills: z.array(z.string().trim().min(1).max(40)).max(12),
  bio: z.string().trim().max(500),
  nid: z.string().trim().max(20),
  photoId: z
    .string()
    .refine((v) => v === "" || v.startsWith("dekhbhal/caregivers/"), "ছবি সঠিক নয়"),
  verified: z.boolean(),
  active: z.boolean(),
});