import type { Metadata } from "next";
import Link from "next/link";
import { currentLocale } from "@/lib/current-locale";
import { db } from "@/lib/db";
import { getDict } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).tools.dealers.title };
}

export default async function DealersPage() {
  const t = getDict(await currentLocale()).tools.dealers;
  const dealers = await db.dealer.findMany({
    orderBy: [{ city: "asc" }, { name: "asc" }],
    select: { slug: true, name: true, city: true, phone: true, email: true, _count: { select: { cars: { where: { status: "PUBLISHED" } } } } },
  });
  const cities = [...new Set(dealers.map((d) => d.city))];
  return (
    <div className="container">
      <header className="page-head">
        <h1>{t.title}</h1>
        <p className="muted">{t.lead}</p>
      </header>
      {cities.map((city) => (
        <section key={city} className="dealer-city" aria-labelledby={`city-${city}`}>
          <h2 id={`city-${city}`}>{city}</h2>
          <ul className="dealer-list">
            {dealers.filter((d) => d.city === city).map((d) => (
              <li key={d.slug} className="panel">
                <Link href={`/dai-ly/${d.slug}`} className="dealer-name">{d.name}</Link>
                <span className="muted">{t.cars(d._count.cars)}</span>
                <span className="dealer-contact"><a href={`tel:${d.phone}`}>{d.phone}</a><a href={`mailto:${d.email}`}>{d.email}</a></span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
