import { CheckCircle2, Phone } from "lucide-react";
import PremiumButton from "@/components/shared/PremiumButton";
import { services } from "@/lib/services";

export const metadata = {
  title: "সেবাসমূহ | Dekhbhal | দেখভাল",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-16">
        <div className="mx-auto max-w-3xl px-5 text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            আমাদের সেবা
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-5xl">
            আপনার প্রয়োজনে যে সেবাগুলো দিই
          </h1>
          <p className="mt-4 text-gray-600">
            বর্তমানে আমরা শুধু ঢাকা শহরে সেবা দিচ্ছি। রোগীর অবস্থা ও সময় অনুযায়ী
            খরচ ঠিক হয়, তাই কাজ শুরুর আগেই ফোনে জানিয়ে দেওয়া হয়।
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.key}
              className="flex flex-col rounded-3xl border border-emerald-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-100"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-md shadow-emerald-300/50">
                <s.icon className="h-7 w-7" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-gray-900">{s.title}</h2>
              <p className="mt-2 text-gray-600">{s.desc}</p>

              <ul className="mt-4 space-y-2 text-sm text-gray-700">
                {s.includes.map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {i}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex-1" />
              <p className="mb-4 flex items-center gap-2 rounded-xl bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
                <Phone className="h-4 w-4" /> খরচ জানতে কল করুন
              </p>
              <PremiumButton href={`/book?service=${s.key}`}>
                এই সেবা বুক করুন
              </PremiumButton>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}