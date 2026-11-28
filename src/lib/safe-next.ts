// শুধু নিজের সাইটের ভেতরের পাথ অনুমতি দেয়
export function safeNext(next?: string, fallback = "/dashboard") {
  if (!next || !next.startsWith("/") || next.startsWith("//")) return fallback;
  return next;
}