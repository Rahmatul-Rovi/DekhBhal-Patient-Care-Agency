import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import { safeNext } from "@/lib/safe-next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata = { title: "লগইন | Dekhbhal | দেখভাল" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const target = safeNext(next);

  const session = await getSession();
  if (session) redirect(target);

  return <LoginForm next={target} />;
}