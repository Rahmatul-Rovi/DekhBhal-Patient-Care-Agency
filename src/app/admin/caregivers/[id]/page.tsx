
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import mongoose from "mongoose";
import { notFound, redirect } from "next/navigation";
import {
  ArrowLeft,
  BadgeCheck,
  Download,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";

import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { getCaregiverStats } from "@/lib/caregiverStats";
import {
  appStatusInfo,
  availabilityLabel,
  type AppStatus,
} from "@/lib/caregiverOptions";

import AdminNav from "@/components/admin/AdminNav";
import Stars from "@/components/shared/Stars";
import CaregiverActions from "../../CaregiverActions";

export const metadata = {
  title: "সেবাকর্মীর বিস্তারিত | Admin | Dekhbhal",
};

function Row({
  label,
  value,
}: {
  label: string;
  value?: string | number;
}) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-emerald-50 py-2.5 sm:flex-row sm:gap-4">
      <span className="w-48 shrink-0 text-sm font-semibold text-gray-500">
        {label}
      </span>

      <span className="text-gray-800">
        {value || value === 0 ? value : "—"}
      </span>
    </div>
  );
}

export default async function CaregiverDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const session = await getSession();

  if (!session) {
    redirect(`/login?next=/admin/caregivers/${id}`);
  }

  if (session.user.role !== "admin") {
    redirect("/admin");
  }

  if (!mongoose.isValidObjectId(id)) {
    notFound();
  }

  await connectDB();

  const c: any = await Caregiver.findById(id).lean();

  if (!c) {
    notFound();
  }

  const stat = (await getCaregiverStats([id]))[id];

  const status = (c.applicationStatus as AppStatus) || "pending";
  const st = appStatusInfo[status];

  const fmt = (d: Date) =>
    new Date(d).toLocaleString("bn-BD", {
      timeZone: "Asia/Dhaka",
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  // নিজের ছবি এবং NID-এর ছবি
  const docImages = [
    { label: "নিজের ছবি", id: c.photoId, type: "photo" },
    { label: "NID সামনে", id: c.nidFrontId, type: "nidFront" },
    { label: "NID পেছনে", id: c.nidBackId, type: "nidBack" },
  ].filter((x) => x.id);

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 py-10">
      <div className="mx-auto max-w-4xl px-5">
        <AdminNav />

        <Link
          href="/admin/caregivers"
          className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          সব সেবাকর্মী
        </Link>

        {/* পরিচিতি */}
        <div className="mt-4 flex flex-wrap items-center gap-5 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
            {c.photoId ? (
              <a
                href={signedUrl(c.photoId, 1000)}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src={signedUrl(c.photoId, 400)}
                  alt={c.name}
                  className="h-28 w-28 object-cover"
                />
              </a>
            ) : (
              <UserRound className="h-12 w-12" />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold text-gray-900">
                {c.name}
              </h1>

              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${st.cls}`}
              >
                {st.label}
              </span>

              {c.verified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  ভেরিফাইড
                </span>
              )}

              {status === "approved" && !c.active && (
                <span className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-semibold text-gray-500">
                  নিষ্ক্রিয়
                </span>
              )}
            </div>

            <p className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-gray-700">
              <a
                href={`tel:${c.phone}`}
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
              >
                <Phone className="h-4 w-4" />
                {c.phone}
              </a>

              {c.email && (
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-emerald-600" />
                  {c.email}
                </span>
              )}

              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-emerald-600" />
                {c.area || "—"}
              </span>
            </p>

            {stat && (
              <p className="mt-2 flex items-center gap-2 text-sm">
                <Stars value={stat.avg} />
                {stat.avg} ({stat.count} রিভিউ)
              </p>
            )}

            <p className="mt-2 text-xs text-gray-400">
              আবেদনের সময়: {fmt(c.createdAt)}
            </p>
          </div>
        </div>

        {/* Admin Actions */}
        <div className="mt-6">
          <CaregiverActions
            id={id}
            status={status}
            active={!!c.active}
            adminNote={c.adminNote || ""}
            email={c.email || ""}
          />
        </div>

        {/* ব্যক্তিগত তথ্য */}
        <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <h2 className="mb-2 text-lg font-bold text-emerald-700">
            ব্যক্তিগত তথ্য
          </h2>

          <Row
            label="লিঙ্গ"
            value={c.gender === "female" ? "নারী" : "পুরুষ"}
          />
          <Row
            label="বয়স"
            value={c.age ? `${c.age} বছর` : ""}
          />
          <Row label="শিক্ষাগত যোগ্যতা" value={c.education} />
          <Row label="এলাকা" value={c.area} />
          <Row label="বর্তমান ঠিকানা" value={c.presentAddress} />
          <Row label="স্থায়ী ঠিকানা" value={c.permanentAddress} />
        </div>

        {/* অভিজ্ঞতা ও দক্ষতা */}
        <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <h2 className="mb-2 text-lg font-bold text-emerald-700">
            অভিজ্ঞতা ও দক্ষতা
          </h2>

          <Row
            label="অভিজ্ঞতা"
            value={`${c.experienceYears || 0} বছর`}
          />

          <Row
            label="কাজের সময়"
            value={availabilityLabel(c.availability)}
          />

          <div className="flex flex-col gap-1 border-b border-emerald-50 py-2.5 sm:flex-row sm:gap-4">
            <span className="w-48 shrink-0 text-sm font-semibold text-gray-500">
              দক্ষতা
            </span>

            <div className="flex flex-wrap gap-1.5">
              {(c.skills || []).length === 0 && (
                <span className="text-gray-800">—</span>
              )}

              {(c.skills || []).map((s: string) => (
                <span
                  key={s}
                  className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-sm text-emerald-700"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <Row label="নিজের সম্পর্কে" value={c.bio} />
        </div>

        {/* রেফারেন্স ও জরুরি যোগাযোগ */}
        <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <h2 className="mb-2 text-lg font-bold text-emerald-700">
            রেফারেন্স ও জরুরি যোগাযোগ
          </h2>

          <Row label="রেফারেন্সের নাম" value={c.refName} />
          <Row label="রেফারেন্সের ফোন" value={c.refPhone} />
          <Row label="জরুরি যোগাযোগের নাম" value={c.emergencyName} />
          <Row label="জরুরি যোগাযোগের ফোন" value={c.emergencyPhone} />
        </div>

        {/* পরিচয়পত্র ও ছবি */}
        <div className="mt-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg shadow-emerald-100/50">
          <h2 className="mb-2 text-lg font-bold text-emerald-700">
            পরিচয়পত্র (গোপনীয়)
          </h2>

          <Row label="NID নম্বর" value={c.nid} />

          {docImages.length > 0 && (
            <>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {docImages.map((d) => (
                  <div
                    key={d.type}
                    className="rounded-2xl border border-emerald-100 p-3"
                  >
                    <p className="mb-2 text-sm font-semibold text-gray-600">
                      {d.label}
                    </p>

                    <a
                      href={signedUrl(d.id, 1600)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <img
                        src={signedUrl(d.id, 700)}
                        alt={d.label}
                        className="h-48 w-full rounded-xl bg-gray-50 object-contain"
                      />
                    </a>

                    <a
                      href={`/api/admin/caregivers/${id}/download?type=${d.type}`}
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition hover:-translate-y-0.5"
                    >
                      <Download className="h-4 w-4" />
                      ডাউনলোড
                    </a>
                  </div>
                ))}
              </div>

              {docImages.length > 1 && (
                <p className="mt-4 text-xs text-gray-500">
                  প্রতিটি ছবির নিচের বাটনে চাপলে ফাইল হিসেবে নেমে আসবে।
                </p>
              )}
            </>
          )}

          <p className="mt-4 text-xs text-gray-500">
            এই ছবি ও NID নম্বর অন্য কাউকে দেখাবে না বা শেয়ার করবে না।
          </p>
        </div>
      </div>
    </main>
  );
}
