

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-6 text-center">
      <h1 className="text-5xl font-bold">
        Dekhbhal <span className="text-teal-600">| দেখভাল</span>
      </h1>
      <p className="text-lg text-gray-600 max-w-xl">
        আপনার অনুপস্থিতিতে, আপনার মতো যত্নে। ডাক্তার ভিজিট, টেস্ট, হাসপাতাল
        ভর্তি ও সেবা, সবকিছুতে আমরা আছি।
      </p>
      <div className="flex gap-3">
        <button className="bg-teal-600 text-white hover:bg-teal-700 text-lg font-semibold py-3 px-6 rounded-md">
          সার্ভিস বুক করুন
        </button>
        <button className="border border-teal-600 text-teal-600 hover:bg-teal-100 text-lg font-semibold py-3 px-6 rounded-md">
          লগইন
        </button>
      </div>
    </main>
  );
}