import { ClipboardList, UserCheck, HeartPulse, BellRing } from "lucide-react";

const steps = [
  { icon: ClipboardList, title: "সেবা বুক করুন", desc: "ওয়েবসাইটে রোগীর তথ্য, কী সেবা লাগবে, কোথায় ও কখন লাগবে তা জানান।" },
  { icon: UserCheck, title: "সেবাকর্মী নির্ধারণ", desc: "আমরা আপনার প্রয়োজন অনুযায়ী যাচাইকৃত ও অভিজ্ঞ একজন সেবাকর্মী ঠিক করি।" },
  { icon: HeartPulse, title: "যত্ন ও সেবা শুরু", desc: "সেবাকর্মী রোগীর কাছে পৌঁছে ডাক্তার, টেস্ট বা হাসপাতালের সব কাজ করেন।" },
  { icon: BellRing, title: "আপডেট পান", desc: "প্রতিটি ধাপের খবর, ছবি ও রিপোর্ট আপনি যেখানেই থাকুন সেখানেই পাবেন।" },
];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-gradient-to-b from-emerald-50/70 to-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            সহজ প্রক্রিয়া
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            মাত্র ৪ ধাপে সেবা
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.title} className="relative rounded-3xl bg-white p-7 text-center shadow-lg shadow-emerald-100/60">
              <span className="absolute -top-4 left-1/2 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-green-600 text-sm font-bold text-white shadow-md">
                {["১", "২", "৩", "৪"][i]}
              </span>
              <div className="mx-auto mt-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <s.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}