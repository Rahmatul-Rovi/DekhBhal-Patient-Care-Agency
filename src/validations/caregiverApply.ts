import { z } from "zod";
import { skillOptions } from "@/lib/caregiverOptions";

const phone = z
  .string()
  .trim()
  .regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)");

export const applySchema = z.object({
  name: z.string().trim().min(2, "আপনার নাম লিখুন").max(80),
  phone,
  email: z.string().trim().email("সঠিক ইমেইল দিন").or(z.literal("")),
  gender: z.enum(["male", "female"], { message: "লিঙ্গ বেছে নিন" }),
  age: z
    .string()
    .regex(/^\d{2}$/, "বয়স সংখ্যায় লিখুন")
    .refine((v) => Number(v) >= 18 && Number(v) <= 65, "বয়স ১৮ থেকে ৬৫ এর মধ্যে হতে হবে"),

  area: z.string().min(1, "এলাকা বেছে নিন").max(60),
  presentAddress: z.string().trim().min(5, "বর্তমান ঠিকানা লিখুন").max(200),
  permanentAddress: z.string().trim().min(5, "স্থায়ী ঠিকানা লিখুন").max(200),

  experienceYears: z.string().regex(/^\d{1,2}$/, "অভিজ্ঞতা সংখ্যায় লিখুন (নতুন হলে 0)"),
  skills: z.array(z.enum(skillOptions)).max(12),
  education: z.string().trim().max(100),
  bio: z.string().trim().max(500, "পরিচিতি সর্বোচ্চ ৫০০ অক্ষর"),
  availability: z.enum(["day", "night", "full", "any"], { message: "কাজের সময় বেছে নিন" }),

  nid: z
    .string()
    .trim()
    .regex(/^(\d{10}|\d{13}|\d{17})$/, "NID নম্বর ১০, ১৩ বা ১৭ সংখ্যার হতে হবে"),

  refName: z.string().trim().min(2, "রেফারেন্স ব্যক্তির নাম লিখুন").max(80),
  refPhone: phone,
  emergencyName: z.string().trim().min(2, "জরুরি যোগাযোগের নাম লিখুন").max(80),
  emergencyPhone: phone,

  consent: z.literal("true", { message: "সম্মতি দিতে হবে" }),
});