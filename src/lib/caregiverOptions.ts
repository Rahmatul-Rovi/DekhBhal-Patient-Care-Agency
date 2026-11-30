export const skillOptions = [
  "বয়স্ক সেবা",
  "হুইলচেয়ার চালানো",
  "রোগী ওঠানো-নামানো",
  "খাবার খাওয়ানো",
  "ওষুধ মনে করানো",
  "ইনজেকশন সহায়তা",
  "স্যালাইন পর্যবেক্ষণ",
  "ডায়াবেটিস রোগীর যত্ন",
  "বিছানায় থাকা রোগীর যত্ন",
  "হাসপাতালের কাগজপত্র সামলানো",
  "ডায়াগনস্টিক সেন্টারের কাজ",
] as const;

export const availabilityOptions = [
  { key: "day", label: "শুধু দিনে" },
  { key: "night", label: "শুধু রাতে" },
  { key: "full", label: "২৪ ঘণ্টা (থেকে সেবা)" },
  { key: "any", label: "যেকোনো সময়" },
] as const;

export const availabilityLabel = (k: string) =>
  availabilityOptions.find((a) => a.key === k)?.label || "যেকোনো সময়";

export const appStatusList = ["pending", "approved", "rejected"] as const;
export type AppStatus = (typeof appStatusList)[number];

export const appStatusInfo: Record<AppStatus, { label: string; cls: string }> = {
  pending: { label: "যাচাই বাকি", cls: "bg-amber-100 text-amber-700" },
  approved: { label: "অনুমোদিত", cls: "bg-emerald-100 text-emerald-700" },
  rejected: { label: "বাতিল", cls: "bg-red-100 text-red-700" },
};