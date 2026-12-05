import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { currentLocale } from "@/lib/current-locale";
import { legalDoc } from "@/lib/legal";

export async function generateMetadata(): Promise<Metadata> {
  return { title: legalDoc("privacy", await currentLocale()).title };
}

export default function Page() {
  return <LegalPage kind="privacy" />;
}
