/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { redirect } from "next/navigation";
import { BadgeCheck, MapPin, Phone, Search, UserRound } from "lucide-react";
import { connectDB } from "@/lib/db";
import Caregiver from "@/models/Caregiver";
import { getSession } from "@/lib/session";
import { signedUrl } from "@/lib/cloudinary";
import { appStatusInfo, appStatusList, type AppStatus } from "@/lib/caregiverOptions";
import AdminNav from "@/components/admin/AdminNav";

export const metadata = { title: "সেবাকর্মী | Admin | Dekhbhal" };

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const fmt = (d: Date) =>
  new Date(d).toLocaleDateString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default async function AdminCaregiversPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; status?: string }>;
}) {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin/caregivers");
  if (session.user.role !== "admin") redirect("/admin");

  const sp = await searchParams;
  const q = (sp.q || "").trim().slice(0, 60);
  const status = appStatusList.includes(sp.status as AppStatus) ? (sp.status as AppStatus) : "all";

  await connectDB();

  const filter: any = {};
  if (status !== "all") filter.applicationStatus = status;
  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    filter.$or = [
      { name: rx },
      { phone: rx },
      { area: rx },
      { presentAddress: rx },
      { permanentAddress: rx },
    ];
  }

  const [docs, total, ...counts] = await Promise.all([
    Caregiver.find(filter).sort({ createdAt: -1 }).limit(100).lean() as Promise<any[]>,
    Caregiver.countDocuments({}),
    ...appStatusList.map((s) => Caregiver.countDocuments({ applicationStatus: s })),
  ]);

  const countMap: Record<string, number> = { all: total };
  appStatusList.forEach((s, i) => (countMap[s] = counts[i] as number));

  const href = (s: string) =>
    `/admin/caregivers?${new URLSearchParams({
      ...(s !== "all" ? { status: s } : {}),
      ...(q ? { q } : {}),
    }).toString()}`;

  const tabs = [
    { key: "all", label: "সব" },
    ...appStatusList.map((s) => ({ key: s, label: appStatusInfo[s].label })),
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-green-50 py-10">
      <div className="mx-auto max-w-6xl px-5">
        <AdminNav />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">সেবাকর্মী</h1>
            <p className="mt-1 text-gray-600">
              আবেদন যাচাই করে অনুমোদন দিলে তবেই বুকিংয়ে বসানো যাবে।
            </p>
          </div>
          <Link
            href="/join"
            target="_blank"
            className="rounded-full border-2 border-emerald-200 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
          >
            আবেদন পেজ দেখুন
          </Link>
        </div>

        {/* সার্চ */}
        <form method="GET" className="relative mt-6">
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
          <input
            name="q"
            defaultValue={q}
            placeholder="নাম, ফোন নম্বর বা এলাকা/ঠিকানা দিয়ে খুঁজুন"
            className="w-full rounded-full border border-emerald-200 bg-white py-3 pl-12 pr-28 outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-5 py-2 text-sm font-semibold text-white"
          >
            খুঁজুন
          </button>
        </form>

        {/* ফিল্টার */}
        <div className="mt-4 flex flex-wrap gap-2">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={href(t.key)}
              className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                status === t.key
                  ? "bg-emerald-600 text-white shadow"
                  : "border border-emerald-200 bg-white text-emerald-700 hover:bg-emerald-50"
              }`}
            >
              {t.label} ({countMap[t.key]})
            </Link>
          ))}
        </div>

        {q && (
          <p className="mt-4 text-sm text-gray-600">
            &ldquo;{q}&rdquo; এর জন্য {docs.length}টি ফলাফল
          </p>
        )}

        {/* তালিকা */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {docs.length === 0 && (
            <div className="rounded-3xl border border-dashed border-emerald-200 bg-white p-12 text-center text-gray-500 md:col-span-2">
              কোনো সেবাকর্মী পাওয়া যায়নি
            </div>
          )}

          {docs.map((c) => {
            const st = appStatusInfo[(c.applicationStatus as AppStatus) || "pending"];
            return (
              <Link
                key={String(c._id)}
                href={`/admin/caregivers/${c._id}`}
                className="group flex gap-4 rounded-3xl border border-emerald-100 bg-white p-5 shadow-md shadow-emerald-100/50 transition hover:-translate-y-1 hover:border-emerald-300"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full bg-emerald-50 text-emerald-500">
                  {c.photoId ? (
                    <img src={signedUrl(c.photoId, 200)} alt={c.name} className="h-full w-full object-cover" />
                  ) : (
                    <UserRound className="h-9 w-9" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-gray-900">{c.name}</h3>
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.cls}`}>
                      {st.label}
                    </span>
                    {c.verified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                        <BadgeCheck className="h-4 w-4" /> ভেরিফাইড
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm text-gray-600">
                    <Phone className="h-3.5 w-3.5 text-emerald-600" /> {c.phone}
                  </p>
                  <p className="flex items-center gap-1.5 text-sm text-gray-600">
                    <MapPin className="h-3.5 w-3.5 text-emerald-600" /> {c.area || "এলাকা নেই"}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    অভিজ্ঞতা {c.experienceYears || 0} বছর · আবেদন {fmt(c.createdAt)}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {total > 100 && (
          <p className="mt-6 text-center text-sm text-gray-500">
            সর্বশেষ ১০০টি দেখানো হচ্ছে, বাকিগুলো সার্চ করে পাবেন।
          </p>
        )}
      </div>
    </main>
  );
}