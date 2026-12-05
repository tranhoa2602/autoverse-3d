import type { Metadata } from "next";
import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";
import AuthPage from "@/components/AuthPage";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).meta.login, robots: { index: false } };
}

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return <AuthPage mode="login" next={next} error={error} />;
}
