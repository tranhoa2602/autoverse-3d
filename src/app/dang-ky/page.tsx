import type { Metadata } from "next";
import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";
import AuthPage from "@/components/AuthPage";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).meta.register, robots: { index: false } };
}

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return <AuthPage mode="register" next={next} error={error} />;
}
