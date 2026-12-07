/* eslint-disable @next/next/no-img-element */
import { kindLabel } from "@/lib/updateKinds";
import DeleteUpdateButton from "@/components/admin/DeleteUpdateButton";

export type TimelineItem = {
  id: string;
  kind: string;
  message: string;
  images: string[];
  createdAt: string;
  by?: string;
  byRole?: string;
};

const fmt = (iso: string) =>
  new Date(iso).toLocaleString("bn-BD", {
    timeZone: "Asia/Dhaka",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  });

export default function Timeline({
  items,
  canDelete = false,
}: {
  items: TimelineItem[];
  canDelete?: boolean;
}) {
  if (items.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-emerald-200 bg-white p-8 text-center text-gray-500">
        এখনো কোনো আপডেট নেই। সেবা শুরু হলে এখানে দেখা যাবে।
      </div>
    );
  }

  return (
    <ol className="space-y-6 border-l-2 border-emerald-200 pl-6">
      {items.map((u) => (
        <li key={u.id} className="relative">
          <span className="absolute -left-[33px] top-1.5 h-4 w-4 rounded-full border-4 border-white bg-emerald-500 shadow" />
          <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  u.kind === "emergency"
                    ? "bg-red-100 text-red-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {kindLabel(u.kind)}
              </span>
              <span className="text-xs text-gray-400">{fmt(u.createdAt)}</span>
            </div>

            <p className="mt-3 whitespace-pre-line leading-relaxed text-gray-800">
              {u.message}
            </p>

            {u.images.length > 0 && (
              <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {u.images.map((src, i) => (
                  <a key={i} href={src} target="_blank" rel="noreferrer">
                    <img
                      src={src}
                      alt="আপডেটের ছবি"
                      className="h-32 w-full rounded-xl border border-emerald-100 object-cover"
                    />
                  </a>
                ))}
              </div>
            )}

            <p className="mt-3 text-xs text-gray-400">
              {u.byRole === "caregiver" && u.by
                ? `আপডেট দিয়েছেন: ${u.by} (সেবাকর্মী)`
                : "আপডেট দিয়েছেন: দেখভাল টিম"}
            </p>

            {canDelete && (
              <div className="mt-2 text-right">
                <DeleteUpdateButton id={u.id} />
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}