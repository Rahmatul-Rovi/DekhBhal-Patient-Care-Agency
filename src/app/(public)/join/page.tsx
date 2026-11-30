import ApplyForm from "@/components/caregiver/ApplyForm";

export const metadata = {
  title: "সেবাকর্মী হিসেবে যোগ দিন | Dekhbhal | দেখভাল",
};

export default function JoinPage() {
  return (
    <main className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-14">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            সেবাকর্মী নিবন্ধন
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            আমাদের টিমের অংশ হোন
          </h1>
          <p className="mt-3 text-gray-600">
            রোগী ও বয়স্কদের সেবায় যুক্ত হতে চাইলে ফর্মটি পূরণ করুন। আমরা সব তথ্য ও
            কাগজপত্র যাচাই করে আপনার সাথে যোগাযোগ করব।
          </p>
        </div>
        <ApplyForm />
      </div>
    </main>
  );
}