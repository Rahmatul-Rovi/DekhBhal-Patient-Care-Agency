import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { safeNext } from "@/lib/safe-next";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata = { title: "রেজিস্ট্রেশন | Dekhbhal | দেখভাল" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const target = safeNext(next);

  const session = await getSession();
  if (session) redirect(target);

  return <RegisterForm next={target} />;
}