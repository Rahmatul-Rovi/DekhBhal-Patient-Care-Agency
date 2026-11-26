import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "সেবাকর্মীরা কি চিকিৎসা দেন?", a: "না। আমাদের সেবাকর্মীরা সহায়তা ও যত্ন দেন, যেমন ডাক্তারের কাছে নেওয়া, খাবার ও ওষুধ মনে করিয়ে দেওয়া। চিকিৎসা শুধু ডাক্তার ও নার্স দেন।" },
  { q: "সেবাকর্মীরা কি বিশ্বস্ত?", a: "প্রত্যেকের NID, ছবি ও রেফারেন্স আমরা যাচাই করি। আপনি বুকিংয়ের আগে তাদের প্রোফাইলও দেখতে পারবেন।" },
  { q: "কত সময়ের জন্য সেবা পাওয়া যায়?", a: "কয়েক ঘণ্টা, একদিন বা একাধিক দিন, আপনার প্রয়োজন অনুযায়ী বেছে নিতে পারবেন।" },
  { q: "খরচ কীভাবে নির্ধারণ হয়?", a: "সেবার ধরন ও সময় অনুযায়ী খরচ ঠিক হয়। কাজ শুরুর আগেই পুরো খরচ আপনাকে জানানো হবে।" },
  { q: "বিদেশে থাকলে কি সেবা নিতে পারব?", a: "অবশ্যই। ওয়েবসাইট থেকে বুক করে সেবার প্রতিটি আপডেট ঘরে বসেই পাবেন।" },
];

export default function Faq() {
  return (
    <section id="faq" className="bg-white py-20">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            প্রশ্নোত্তর
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            যা যা জানতে চান
          </h2>
        </div>

        <div className="mt-12 space-y-4">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-emerald-100 bg-white p-5 open:border-emerald-300 open:bg-emerald-50/40 open:shadow-md"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900">
                {f.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-emerald-600 transition-transform group-open:rotate-180" />
              </summary>
              <p className="mt-3 leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}