import { z } from "zod";

export const patientSchema = z.object({
  name: z.string().trim().min(2, "রোগীর নাম লিখুন").max(100),
  age: z.number("বয়স সংখ্যায় দিন").int().min(0).max(120),
  condition: z.string().trim().max(500).default(""),
  allergies: z.string().trim().max(300).default(""),
  medicines: z.string().trim().max(500).default(""),
  notes: z.string().trim().max(500).default(""),
});