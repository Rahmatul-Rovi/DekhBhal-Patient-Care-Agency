import { z } from "zod";

export const serviceKeys = [
  "doctor_visit",
  "test_assistance",
  "hospital_admission",
  "hospital_attendant",
  "home_care",
  "transport",
] as const;

export type ServiceKey = (typeof serviceKeys)[number];

export const bookingSchema = z.object({
  contactName: z.string().trim().min(2, "আপনার নাম লিখুন"),
  contactPhone: z
    .string()
    .trim()
    .regex(/^01[3-9]\d{8}$/, "সঠিক মোবাইল নম্বর দিন (যেমন 01712345678)"),

  patientName: z.string().trim().min(2, "রোগীর নাম লিখুন"),
  patientAge: z.string().trim().regex(/^\d{1,3}$/, "বয়স সংখ্যায় লিখুন"),
  patientCondition: z.string().trim().max(500, "সর্বোচ্চ ৫০০ অক্ষর").optional(),

  serviceType: z.enum(serviceKeys, { message: "সেবা বেছে নিন" }),
  area: z.string().min(1, "এলাকা বেছে নিন"),
  address: z.string().trim().min(5, "পুরো ঠিকানা লিখুন"),
  startDate: z.string().min(1, "তারিখ বেছে নিন"),
  durationDays: z.string().trim().regex(/^[1-9]\d?$/, "১ থেকে ৯৯ এর মধ্যে সংখ্যা দিন"),
  notes: z.string().trim().max(500, "সর্বোচ্চ ৫০০ অক্ষর").optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;