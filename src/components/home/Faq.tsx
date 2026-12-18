
import { ChevronDown, MessageCircleQuestion } from "lucide-react";

const faqs = [
  {
    q: "সেবাকর্মীরা কি চিকিৎসা দেন?",
    a: "না। আমাদের সেবাকর্মীরা সহায়তা ও যত্ন দেন, যেমন ডাক্তারের কাছে নেওয়া, খাবার ও ওষুধ মনে করিয়ে দেওয়া। চিকিৎসা শুধু ডাক্তার ও নার্স দেন।",
  },
  {
    q: "সেবাকর্মীরা কি বিশ্বস্ত?",
    a: "প্রত্যেকের NID, ছবি ও রেফারেন্স আমরা যাচাই করি। আপনি বুকিংয়ের আগে তাদের প্রোফাইলও দেখতে পারবেন।",
  },
  {
    q: "কত সময়ের জন্য সেবা পাওয়া যায়?",
    a: "কয়েক ঘণ্টা, একদিন বা একাধিক দিন, আপনার প্রয়োজন অনুযায়ী বেছে নিতে পারবেন।",
  },
  {
    q: "খরচ কীভাবে নির্ধারণ হয়?",
    a: "সেবার ধরন ও সময় অনুযায়ী খরচ ঠিক হয়। কাজ শুরুর আগেই পুরো খরচ আপনাকে জানানো হবে।",
  },
  {
    q: "বিদেশে থাকলে কি সেবা নিতে পারব?",
    a: "অবশ্যই। ওয়েবসাইট থেকে বুক করে সেবার প্রতিটি আপডেট ঘরে বসেই পাবেন।",
  },
];

export default function Faq() {
  return (
    <section
      id="faq"
      className="relative isolate overflow-hidden bg-gradient-to-b from-emerald-50 via-teal-50/70 to-white py-20 sm:py-24"
    >
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-teal-200/40 blur-[110px]" />

      <div className="relative mx-auto max-w-3xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-sm font-bold text-emerald-700 shadow-sm">
            <MessageCircleQuestion className="h-4 w-4" />
            প্রশ্নোত্তর
          </span>

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-gray-900 md:text-4xl">
            যা যা জানতে চান
            <span className="mt-2 block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              সব প্রশ্নের উত্তর একসাথে
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
            আমাদের সেবা সম্পর্কে আপনার মনে থাকা সাধারণ প্রশ্নগুলোর
            উত্তর এখানে সহজভাবে তুলে ধরা হয়েছে।
          </p>
        </div>

        {/* FAQ Items */}
        <div className="mt-12 space-y-4">
          {faqs.map((f, index) => (
            <details
              key={f.q}
              className="group overflow-hidden rounded-2xl border border-emerald-100/90 bg-white/85 shadow-[0_5px_25px_-15px_rgba(5,150,105,0.2)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:bg-white hover:shadow-[0_15px_35px_-18px_rgba(5,150,105,0.3)] open:border-emerald-300 open:bg-white open:shadow-[0_12px_30px_-15px_rgba(5,150,105,0.25)]"
            >
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6">
                {/* Number */}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-100 to-teal-100 text-sm font-extrabold text-emerald-700 transition-colors duration-300 group-open:from-emerald-600 group-open:to-teal-600 group-open:text-white">
                  {String(index + 1).padStart(2, "0")}
                </span>

                {/* Question */}
                <span className="flex-1 text-sm font-bold leading-7 text-gray-800 transition-colors group-hover:text-emerald-700 group-open:text-emerald-700 sm:text-base">
                  {f.q}
                </span>

                {/* Arrow */}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 transition-all duration-300 group-hover:bg-emerald-100 group-open:rotate-180 group-open:bg-emerald-600 group-open:text-white">
                  <ChevronDown className="h-5 w-5" />
                </span>
              </summary>

              {/* Answer */}
              <div className="px-5 pb-5 pl-[4.75rem] sm:px-6 sm:pb-6 sm:pl-[5.5rem]">
                <div className="h-px w-full bg-gradient-to-r from-emerald-200 via-teal-100 to-transparent" />
                <p className="pt-4 text-sm leading-7 text-gray-600 sm:text-base">
                  {f.a}
                </p>
              </div>
            </details>
          ))}
        </div>

        {/* Bottom Highlight */}
        <div className="mt-10 rounded-2xl border border-emerald-100 bg-gradient-to-r from-emerald-100/70 via-teal-50 to-emerald-100/70 p-5 text-center sm:p-6">
          <p className="text-sm font-semibold text-emerald-800 sm:text-base">
            আপনার আরও কিছু জানার আছে?
          </p>
          <p className="mt-2 text-sm leading-6 text-gray-600">
            যেকোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন।
          </p>
        </div>
      </div>
    </section>
  );
}
