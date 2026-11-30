import { Phone, Mail, MapPin } from "lucide-react";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="border-t border-emerald-100 bg-gradient-to-b from-emerald-50/60 to-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo />
          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            আপনার অনুপস্থিতিতে, আপনার মতো যত্নে। আপনার প্রিয় মানুষের পাশে
            আমরা আছি।
          </p>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-800">সেবাসমূহ</h4>
          <ul className="space-y-2.5 text-sm text-gray-600">
            <li>ডাক্তার ভিজিটে সহায়তা</li>
            <li>টেস্ট ও রিপোর্ট সহায়তা</li>
            <li>হাসপাতাল ভর্তি সহায়তা</li>
            <li>হাসপাতালে অ্যাটেনড্যান্ট</li>
            <li>বাসায় কেয়ার সেবা</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-800">গুরুত্বপূর্ণ লিংক</h4>
          <ul className="space-y-2.5 text-sm text-gray-600">
            <li><a href="/#how" className="hover:text-emerald-600">কীভাবে কাজ করে</a></li>
            <li><a href="/#why" className="hover:text-emerald-600">কেন দেখভাল</a></li>
            <li><a href="/#team" className="hover:text-emerald-600">আমাদের টিম</a></li>
            <li><a href="/join" className="hover:text-emerald-600">সেবাকর্মী হিসেবে যোগ দিন</a></li>
            <li><a href="/#faq" className="hover:text-emerald-600">প্রশ্নোত্তর</a></li>
            <li><a href="/login" className="hover:text-emerald-600">লগইন</a></li>
            <li><a href="/register" className="hover:text-emerald-600">রেজিস্ট্রেশন</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-bold text-gray-800">যোগাযোগ</h4>
          <ul className="space-y-3 text-sm text-gray-600">
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 text-emerald-600" /> 01897601257
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-emerald-600" /> info@dekhbhal.com
            </li>
            <li className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 text-emerald-600" /> ঢাকা, বাংলাদেশ
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-100 px-5 py-5 text-center text-xs text-gray-500">
        <p>
          © {new Date().getFullYear()} Dekhbhal | দেখভাল। সর্বস্বত্ব সংরক্ষিত।
        </p>
        <p className="mt-1">
          দেখভালের সেবাকর্মীরা সহায়তা ও যত্ন প্রদান করেন, চিকিৎসা প্রদান করেন না।
        </p>
      </div>
    </footer>
  );
}