import type { Metadata } from "next";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import Filters from "@/components/Filters";
import { listBrandNames, listCars } from "@/lib/cars";
import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";
import { carQuerySchema } from "@/lib/validation";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).meta.cars };
}

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CarsPage({ searchParams }: { searchParams: SP }) {
  const raw = { ...(await searchParams) };
  // Without JS the price select arrives as "min-max"; with JS Filters already sends minPrice/maxPrice.
  if (typeof raw.price === "string") {
    const [min, max] = raw.price.split("-");
    raw.minPrice ??= min || undefined;
    raw.maxPrice ??= max || undefined;
    delete raw.price;
  }
  const parsed = carQuerySchema.safeParse(raw);
  const q = parsed.success ? parsed.data : carQuerySchema.parse({});
  const [{ items, total, nextCursor, prevCursor }, makes, locale] = await Promise.all([listCars(q), listBrandNames(), currentLocale()]);
  const t = getDict(locale).cars;

  // Keep the active filters, swap only the paging param.
  const pageHref = (key: "cursor" | "before", id: string) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && v && k !== "cursor" && k !== "before") p.set(k, v);
    p.set(key, id);
    return `/cars?${p}`;
  };

  return (
    <div className="container">
      <header className="page-head">
        <h1>{t.heading}</h1>
        <p className="muted">{t.lead}</p>
      </header>
      <Filters q={q} makes={makes} total={total} />
      {items.length ? (
        <div className="grid">{items.map((c, i) => <CarCard key={c.id} car={c} eager={i < 3} />)}</div>
      ) : (
        <div className="empty">
          <h2>{t.emptyTitle}</h2>
          <p className="muted">{t.emptyLead}</p>
          <Link href="/cars" className="btn">{t.clear}</Link>
        </div>
      )}
      {(prevCursor || nextCursor) && (
        <nav className="pager" aria-label={t.pager}>
          {prevCursor
            ? <Link className="btn" href={pageHref("before", prevCursor)} rel="prev">{t.prev}</Link>
            : <span className="btn" aria-disabled="true">{t.prev}</span>}
          {nextCursor
            ? <Link className="btn btn-primary" href={pageHref("cursor", nextCursor)} rel="next">{t.next}</Link>
            : <span className="btn" aria-disabled="true">{t.next}</span>}
        </nav>
      )}
    </div>
  );
}
