export const STATUS_LIST = [
  "pending",
  "confirmed",
  "ongoing",
  "completed",
  "cancelled",
] as const;

export type Status = (typeof STATUS_LIST)[number];

export const statusInfo: Record<Status, { label: string; cls: string }> = {
  pending: { label: "অপেক্ষমাণ", cls: "bg-amber-100 text-amber-700" },
  confirmed: { label: "নিশ্চিত", cls: "bg-sky-100 text-sky-700" },
  ongoing: { label: "সেবা চলছে", cls: "bg-emerald-100 text-emerald-700" },
  completed: { label: "সম্পন্ন", cls: "bg-green-100 text-green-800" },
  cancelled: { label: "বাতিল", cls: "bg-red-100 text-red-700" },
};