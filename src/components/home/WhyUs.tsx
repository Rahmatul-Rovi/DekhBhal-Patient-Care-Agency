import { ShieldCheck, Camera, Clock, Wallet, Users, FileText } from "lucide-react";

const items = [
  { icon: ShieldCheck, title: "যাচাইকৃত সেবাকর্মী", desc: "NID, ছবি ও রেফারেন্স যাচাই করেই কাউকে কাজে নেওয়া হয়।" },
  { icon: Camera, title: "রিয়েল-টাইম আপডেট", desc: "সেবার প্রতিটি ধাপের খবর ও ছবি পরিবার সরাসরি দেখতে পায়।" },
  { icon: FileText, title: "রিপোর্ট ও প্রেসক্রিপশন", desc: "ডাক্তারের প্রেসক্রিপশন ও টেস্ট রিপোর্ট অনলাইনে সংরক্ষিত থাকে।" },
  { icon: Clock, title: "২৪/৭ সহায়তা", desc: "দিন বা রাত, জরুরি প্রয়োজনে আমরা যোগাযোগের জন্য প্রস্তুত।" },
  { icon: Wallet, title: "স্বচ্ছ খরচ", desc: "আগে থেকেই খরচ জানানো হয়, লুকানো কোনো চার্জ নেই।" },
  { icon: Users, title: "পরিবারের মতো যত্ন", desc: "রোগীকে আপন মানুষের মতো সম্মান ও ভালোবাসা দিয়ে দেখা হয়।" },
];

export default function WhyUs() {
  return (
    <section id="why" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            কেন আমরা
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            কেন দেখভালকে বিশ্বাস করবেন
          </h2>
        </div>

        <div className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-md shadow-emerald-300/50">
                <it.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">{it.title}</h3>
                <p className="mt-1 leading-relaxed text-gray-600">{it.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}