import BookingForm from "@/components/book/BookingForm";
import { serviceKeys, type ServiceKey } from "@/validations/booking";

export const metadata = {
  title: "সেবা বুক করুন | Dekhbhal | দেখভাল",
};

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const defaultService = serviceKeys.includes(service as ServiceKey)
    ? (service as ServiceKey)
    : "";

  return (
    <main className="bg-gradient-to-br from-emerald-50 via-white to-green-50 py-14">
      <div className="mx-auto max-w-3xl px-5">
        <div className="text-center">
          <span className="rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-700">
            সেবা বুকিং
          </span>
          <h1 className="mt-4 text-3xl font-bold text-gray-900 md:text-4xl">
            ফর্মটি পূরণ করুন
          </h1>
          <p className="mt-3 text-gray-600">
            আমরা ফর্ম পাওয়ার পর আপনাকে ফোন করে সব নিশ্চিত করব এবং খরচ জানাব।
            বর্তমানে শুধু ঢাকায় সেবা দিচ্ছি।
          </p>
        </div>

        <BookingForm defaultService={defaultService} />
      </div>
    </main>
  );
}