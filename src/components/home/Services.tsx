import { Stethoscope, FlaskConical, Hospital, BedDouble, House, Ambulance } from "lucide-react";

const services = [
  { icon: Stethoscope, title: "ডাক্তার ভিজিটে সহায়তা", desc: "রোগীকে বাসা থেকে ডাক্তারের চেম্বারে নেওয়া, সিরিয়াল ধরা, ডাক্তারের কথা বুঝে পরিবারকে জানানো।" },
  { icon: FlaskConical, title: "টেস্ট ও রিপোর্ট সহায়তা", desc: "রক্ত, এক্স-রে, আলট্রাসনো সহ সব টেস্ট করানো এবং রিপোর্ট সংগ্রহ করে পৌঁছে দেওয়া।" },
  { icon: Hospital, title: "হাসপাতাল ভর্তি সহায়তা", desc: "ভর্তির ফর্ম, কাগজপত্র, কেবিন বা বেডের ব্যবস্থায় সম্পূর্ণ সহযোগিতা।" },
  { icon: BedDouble, title: "হাসপাতালে অ্যাটেনড্যান্ট", desc: "ভর্তি রোগীর পাশে দিনে বা রাতে সার্বক্ষণিক থেকে সেবা, খাবার ও ওষুধের দেখভাল।" },
  { icon: House, title: "বাসায় কেয়ার সেবা", desc: "বয়স্ক বা অসুস্থ রোগীর বাসায় নিয়মিত যত্ন, সঙ্গ ও দৈনন্দিন কাজে সহায়তা।" },
  { icon: Ambulance, title: "যাতায়াত সহায়তা", desc: "হাসপাতালে আসা-যাওয়া, হুইলচেয়ার ও নিরাপদ পরিবহনের ব্যবস্থায় সাহায্য।" },
];

export default function Services() {
  return (
    <section id="services" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            আমাদের সেবা
          </span>
          <h2 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            রোগীর প্রয়োজনে যা যা লাগে
          </h2>
          <p className="mt-4 text-gray-600">
            ডাক্তারের কাছে যাওয়া থেকে হাসপাতালে থাকা পর্যন্ত, পুরো পথে আমরা সঙ্গে আছি।
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-3xl border border-emerald-100 bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-emerald-300 hover:shadow-2xl hover:shadow-emerald-100"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition-colors group-hover:bg-gradient-to-br group-hover:from-emerald-500 group-hover:to-green-600 group-hover:text-white">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-gray-900">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}