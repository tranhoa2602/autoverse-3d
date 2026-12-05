import Link from "next/link";
import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";

export default async function NotFound() {
  const t = getDict(await currentLocale()).common;
  return (
    <div className="container empty">
      <h1>{t.notFound}</h1>
      <Link href="/cars" className="btn">{t.backToList}</Link>
    </div>
  );
}
