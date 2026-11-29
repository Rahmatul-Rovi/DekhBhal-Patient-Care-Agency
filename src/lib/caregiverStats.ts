import Review from "@/models/Review";

export async function getCaregiverStats(ids: string[]) {
  const map: Record<string, { avg: number; count: number }> = {};
  if (!ids.length) return map;

  const rows = await Review.aggregate([
    { $match: { caregiver: { $in: ids } } },
    { $group: { _id: "$caregiver", avg: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  rows.forEach((r: any) => {
    map[r._id] = { avg: Math.round(r.avg * 10) / 10, count: r.count };
  });
  return map;
}