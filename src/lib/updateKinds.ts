export const updateKinds = [
  { key: "general", label: "সাধারণ আপডেট" },
  { key: "arrived", label: "সেবাকর্মী পৌঁছেছেন" },
  { key: "on_way", label: "রোগীকে নিয়ে রওনা" },
  { key: "admission", label: "হাসপাতাল ভর্তি" },
  { key: "doctor", label: "ডাক্তার দেখানো" },
  { key: "test", label: "টেস্ট" },
  { key: "report", label: "রিপোর্ট / প্রেসক্রিপশন" },
  { key: "medicine", label: "ওষুধ / খাবার" },
  { key: "emergency", label: "জরুরি" },
] as const;

export const kindKeys: string[] = updateKinds.map((k) => k.key);

export const kindLabel = (key: string) =>
  updateKinds.find((k) => k.key === key)?.label || "আপডেট";