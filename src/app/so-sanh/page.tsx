import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CompareToggle from "@/components/CompareToggle";
import { getCar } from "@/lib/cars";
import { currentLocale } from "@/lib/current-locale";
import { currentProvince } from "@/lib/current-province";
import { formatKm } from "@/lib/format";
import { getDict } from "@/lib/i18n";
import { formatPrice, localeTag } from "@/lib/money";
import { rollingPriceIn } from "@/lib/pricing";
import { localCarPhoto, thumbFor } from "@/lib/thumbs";

export async function generateMetadata(): Promise<Metadata> {
  return { title: getDict(await currentLocale()).tools.compare.title, robots: { index: false } };
}

type SP = Promise<{ cars?: string | string[] }>;

// Side-by-side table for up to 3 cars from ?cars=slug,slug. The pick itself lives in localStorage (CompareBar).
export default async function ComparePage({ searchParams }: { searchParams: SP }) {
  const raw = (await searchParams).cars;
  const slugs = [...new Set((typeof raw === "string" ? raw : "").split(","))].filter((s) => /^[a-z0-9-]{1,80}$/.test(s)).slice(0, 3);
  const [locale, province, ...found] = await Promise.all([currentLocale(), currentProvince(), ...slugs.map(getCar)]);
  const cars = found.filter((c) => c !== null);
  const t = getDict(locale);
  const c = t.tools.compare;
  const money = (v: bigint | number) => formatPrice(v, locale);

  const rows: [string, (car: (typeof cars)[number]) => React.ReactNode][] = [
    [c.rows.rolling(province.name), (car) => <strong className="price">{money(rollingPriceIn(car.priceVnd, car, province))}</strong>],
    [t.detail.year, (car) => car.year],
    [t.filters.condition, (car) => t.labels[car.condition]],
    [t.detail.mileage, (car) => formatKm(car.mileageKm, localeTag(locale))],
    [t.filters.body, (car) => t.labels[car.bodyType]],
    [t.filters.fuel, (car) => t.labels[car.fuel]],
    [t.detail.transmission, (car) => t.labels[car.transmission]],
    [t.common.choosePaint, (car) => <span className="dots compare-dots" aria-label={t.common.colorsCount(car.colors.length)}>{car.colors.map((col) => <i key={col} style={{ background: col }} />)}</span>],
    [c.rows.dealer, (car) => <Link href={`/dai-ly/${car.dealer.slug}`}>{car.dealer.name}<br /><span className="muted">{car.dealer.city}</span></Link>],
    [c.rows.model3d, (car) => (car.modelUrl ? c.rows.yes : c.rows.no)],
  ];

  const room = cars.length < 3; // an extra column that leads back to the list to pick another car
  return (
    <div className="container">
      <header className="page-head">
        <h1>{c.title}</h1>
        {cars.length > 0 && <p className="muted">{c.lead(province.name)}</p>}
      </header>
      {cars.length ? (
        <div className="compare-wrap">
          <table className="compare" style={{ "--cols": cars.length + (room ? 1 : 0) } as React.CSSProperties}>
            <colgroup><col className="compare-label-col" />{cars.map((car) => <col key={car.id} />)}{room && <col />}</colgroup>
            <thead>
              <tr>
                <td />
                {cars.map((car) => {
                  const img = localCarPhoto(car.slug) ?? car.imageUrl ?? thumbFor(car.slug);
                  return (
                    <th key={car.id} scope="col">
                      {img && <Image src={img} alt="" width={480} height={300} sizes="(max-width: 700px) 60vw, 320px" unoptimized={!img.startsWith("/")} />}
                      <Link href={`/cars/${car.slug}`} className="compare-name">{car.make} {car.model}</Link>
                      <CompareToggle slug={car.slug} syncUrl className="btn btn-sm compare-remove" />
                    </th>
                  );
                })}
                {room && <th scope="col"><Link href="/cars" className="compare-more">{c.more}</Link></th>}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, cell]) => (
                <tr key={label}><th scope="row">{label}</th>{cars.map((car) => <td key={car.id}>{cell(car)}</td>)}{room && <td />}</tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty">
          <p className="muted">{c.empty}</p>
          <Link href="/cars" className="btn btn-primary">{c.browse}</Link>
        </div>
      )}
    </div>
  );
}
