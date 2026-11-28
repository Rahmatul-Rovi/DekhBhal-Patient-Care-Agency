"use client";

import { useState, ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Send } from "lucide-react";
import {
  bookingSchema,
  type BookingFormData,
} from "@/validations/booking";
import { services, dhakaAreas } from "@/lib/services";
import { showError } from "@/lib/alert";
import Swal from "sweetalert2";

const inputCls =
  "w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-gray-800 placeholder:text-gray-400 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100";

function Field({
  label,
  error,
  required,
  children,
}: {
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-gray-700">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

export default function BookingForm({
  defaultService,
  defaultName,
}: {
  defaultService: string;
  defaultName: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      contactName: defaultName,
      contactPhone: "",
      patientName: "",
      patientAge: "",
      patientCondition: "",
      serviceType: defaultService as BookingFormData["serviceType"],
      area: "",
      address: "",
      startDate: "",
      durationDays: "1",
      notes: "",
    },
  });

  const onSubmit = async (data: BookingFormData) => {
    setLoading(true);
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        showError("বুকিং হয়নি", json.message || "আবার চেষ্টা করুন");
        return;
      }

      await Swal.fire({
        icon: "success",
        title: "বুকিং গ্রহণ করা হয়েছে!",
        html: `<p>আপনার বুকিং আইডি</p>
               <p style="font-size:26px;font-weight:700;color:#059669;margin:8px 0">${json.bookingId}</p>
               <p style="color:#6b7280">আইডিটি সংরক্ষণ করুন। আমরা শীঘ্রই আপনাকে ফোন করে নিশ্চিত করব।</p>`,
        confirmButtonColor: "#059669",
        confirmButtonText: "ঠিক আছে",
      });
      router.push("/dashboard");
    } catch {
      showError("ইন্টারনেট সমস্যা", "সংযোগ পরীক্ষা করে আবার চেষ্টা করুন");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-10 space-y-8 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-100/60 md:p-9"
    >
      {/* সেবা */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">১. কী সেবা লাগবে</h2>
        <Field label="সেবার ধরন" required error={errors.serviceType?.message}>
          <select {...register("serviceType")} className={inputCls}>
            <option value="">-- সেবা বেছে নিন --</option>
            {services.map((s) => (
              <option key={s.key} value={s.key}>
                {s.title}
              </option>
            ))}
          </select>
        </Field>
      </div>

      {/* রোগী */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">২. রোগীর তথ্য</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="রোগীর নাম" required error={errors.patientName?.message}>
            <input {...register("patientName")} className={inputCls} placeholder="যেমন: আব্দুল করিম" />
          </Field>
          <Field label="রোগীর বয়স" required error={errors.patientAge?.message}>
            <input {...register("patientAge")} inputMode="numeric" className={inputCls} placeholder="যেমন: 72" />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="রোগীর সমস্যা / অসুখ" error={errors.patientCondition?.message}>
            <textarea
              {...register("patientCondition")}
              rows={3}
              className={inputCls}
              placeholder="যেমন: ডায়াবেটিস, হাঁটতে কষ্ট হয়, হুইলচেয়ার লাগে..."
            />
          </Field>
        </div>
      </div>

      {/* স্থান ও সময় */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">৩. কোথায় ও কখন</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="এলাকা (ঢাকা)" required error={errors.area?.message}>
            <select {...register("area")} className={inputCls}>
              <option value="">-- এলাকা বেছে নিন --</option>
              {dhakaAreas.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </Field>
          <Field label="শুরুর তারিখ" required error={errors.startDate?.message}>
            <input type="date" min={today} {...register("startDate")} className={inputCls} />
          </Field>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <Field label="পুরো ঠিকানা" required error={errors.address?.message}>
            <input {...register("address")} className={inputCls} placeholder="বাসা/রোড/ব্লক/ল্যান্ডমার্ক" />
          </Field>
          <Field label="কত দিনের জন্য" required error={errors.durationDays?.message}>
            <input {...register("durationDays")} inputMode="numeric" className={inputCls} placeholder="যেমন: 1" />
          </Field>
        </div>
      </div>

      {/* যোগাযোগ */}
      <div>
        <h2 className="mb-4 text-lg font-bold text-emerald-700">৪. আপনার যোগাযোগ</h2>
        <div className="grid gap-5 md:grid-cols-2">
          <Field label="আপনার নাম" required error={errors.contactName?.message}>
            <input {...register("contactName")} className={inputCls} placeholder="বুকিংদাতার নাম" />
          </Field>
          <Field label="মোবাইল নম্বর" required error={errors.contactPhone?.message}>
            <input {...register("contactPhone")} inputMode="tel" className={inputCls} placeholder="01XXXXXXXXX" />
          </Field>
        </div>
        <div className="mt-5">
          <Field label="অন্য কিছু জানাতে চান?" error={errors.notes?.message}>
            <textarea {...register("notes")} rows={3} className={inputCls} placeholder="বিশেষ কোনো প্রয়োজন থাকলে লিখুন" />
          </Field>
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-emerald-500/30 transition-all hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> পাঠানো হচ্ছে...
          </>
        ) : (
          <>
            বুকিং জমা দিন <Send className="h-5 w-5" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-gray-500">
        জমা দেওয়ার পর আমাদের টিম আপনাকে ফোন করবে। এখন কোনো টাকা দিতে হবে না।
      </p>
    </form>
  );
}