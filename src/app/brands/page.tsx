import type { Metadata } from "next";
import { BrandTile } from "@/components/BrandGrid";
import { getCatalog } from "@/lib/cars";
import { currentLocale } from "@/lib/current-locale";
import { getDict, type Locale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = getDict(await currentLocale());
  return { title: meta.brands, description: meta.brandsDesc };
}
export const dynamic = "force-dynamic";

const ORDER = ["Việt Nam", "Nhật Bản", "Hàn Quốc", "Mỹ", "Đức", "Anh", "Ý", "Pháp", "Thuỵ Điển", "Séc", "Trung Quốc"];
const rank = (c: string) => (ORDER.indexOf(c) + 1 || ORDER.length + 1); // unknown countries ("Khác") last
// Brand countries are stored in Vietnamese; other languages get the region name from Intl.
const ISO: Record<string, string> = {
  "Việt Nam": "VN", "Nhật Bản": "JP", "Hàn Quốc": "KR", "Mỹ": "US", "Đức": "DE", "Anh": "GB", "Ý": "IT", "Pháp": "FR", "Thuỵ Điển": "SE", "Séc": "CZ", "Trung Quốc": "CN",
};
const countryName = (c: string, locale: Locale, other: string) =>
  locale === "vi" ? c : ISO[c] ? new Intl.DisplayNames([locale], { type: "region" }).of(ISO[c]) ?? c : other;

export default async function BrandsPage() {
  const [{ brands }, locale] = await Promise.all([getCatalog(), currentLocale()]);
  const t = getDict(locale);
  const groups = Map.groupBy(brands, (b) => b.country);
  const countries = [...groups.keys()].sort((a, b) => rank(a) - rank(b));
  const live = brands.filter((b) => b.listingCount).length;

  return (
    <div className="container">
      <header className="page-head">
        <h1>{t.brands.heading(brands.length, countries.length)}</h1>
        <p className="muted">{t.brands.lead(live)}</p>
      </header>
      {countries.map((c) => (
        <section key={c} className="country">
          <h2>{countryName(c, locale, t.brands.other)}</h2>
          <ul className="brand-grid">
            {groups.get(c)!.map((b) => <li key={b.slug}><BrandTile brand={b} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
}
