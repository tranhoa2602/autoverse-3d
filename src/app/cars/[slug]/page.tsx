import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import BackButton from "@/components/BackButton";
import CarViewer from "@/components/CarViewer";
import CompareToggle from "@/components/CompareToggle";
import FavButton from "@/components/FavButton";
import LoanCalc from "@/components/LoanCalc";
import LeadForm from "@/components/LeadForm";
import { favoriteIds } from "@/lib/favorites";
import { currentCustomer } from "@/lib/auth";
import CarCard from "@/components/CarCard";
import { getCar, listCars } from "@/lib/cars";
import { currentLocale } from "@/lib/current-locale";
import { formatKm } from "@/lib/format";
import { getDict } from "@/lib/i18n";
import { formatPrice, localeTag } from "@/lib/money";
import { currentProvince } from "@/lib/current-province";
import { getVietnamTaxBreakdown, rollingPriceIn } from "@/lib/pricing";
import { localCarPhoto } from "@/lib/thumbs";
import PriceCount from "@/components/PriceCount";

type Params = Promise<{ slug: string }>;

// One DB read shared by generateMetadata and the page.
const load = cache(getCar);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const car = await load((await params).slug);
  if (!car) return {};
  const title = `${car.make} ${car.model} ${car.year}`;
  return { title, description: `${title} — ${formatPrice(car.priceVnd, await currentLocale())}` }; // share image: opengraph-image.tsx
}

export default async function CarPage({ params }: { params: Params }) {
  const car = await load((await params).slug);
  if (!car) notFound();

  const [province, locale] = await Promise.all([currentProvince(), currentLocale()]);
  const t = getDict(locale);
  const d = t.detail;
  const money = (vnd: bigint | number) => formatPrice(vnd, locale);
  const tax = getVietnamTaxBreakdown(car.priceVnd, car);
  const rolling = rollingPriceIn(car.priceVnd, car, province);
  const photoUrl = localCarPhoto(car.slug) ?? car.imageUrl;

  // Groups only show fields the DB actually has; add size / equipment groups here once those columns exist.
  const groups: [title: string, rows: [string, string][]][] = [
    [d.engine, [[t.filters.fuel, t.labels[car.fuel]], [d.transmission, t.labels[car.transmission]]]],
    [d.info, [[d.year, String(car.year)], [t.filters.body, t.labels[car.bodyType]], [t.filters.condition, t.labels[car.condition]], [d.mileage, formatKm(car.mileageKm, localeTag(locale))]]],
    // A used car's price is a resale price: the new-car import/excise breakdown doesn't describe it.
    ...(car.condition === "USED" ? [] : [[d.taxTitle, [
      [d.msrp, money(tax.msrpVnd)],
      [d.importTax, `${tax.importTaxRate} (${d.importKinds[tax.importTaxKind]})`],
      [d.sctVat, `${tax.sctRate}${tax.sctKind ? ` (${d.sctKinds[tax.sctKind]})` : ""} + VAT 10%`],
      [d.regFees(province.name), money(rolling - tax.msrpVnd)],
      [d.rollingHcm, money(car.priceVnd)],
      [d.rollingHanoi, money(tax.showroomHanoiVnd)],
    ]] as [string, [string, string][]]]),
  ];

  // Fills the left column beside the long aside: same body style, closest price first.
  const similar = (await listCars({ bodyType: car.bodyType, limit: 24 })).items
    .filter((c) => c.id !== car.id)
    .sort((a, b) => Math.abs(Number(a.priceVnd - car.priceVnd)) - Math.abs(Number(b.priceVnd - car.priceVnd)))
    .slice(0, 4);

  return (
    <div className="container">
      <div className="detail-top">
        <BackButton />
        <nav className="crumbs" aria-label={d.breadcrumb}>
          <Link href="/cars">{t.cars.heading}</Link><span aria-hidden>/</span>
          <Link href={`/cars?make=${encodeURIComponent(car.make)}`}>{car.make}</Link><span aria-hidden>/</span>
          <span aria-current="page">{car.model}</span>
        </nav>
      </div>
      <div className="detail">
        <div>
          {(car.modelUrl || !photoUrl) && <CarViewer colors={car.colors} modelUrl={car.modelUrl} autoRotate={false} />}
          {car.modelCredit && <p className="credit">{d.model3d}: {car.modelCredit}</p>}
          {photoUrl && (
            <figure className="photo">
              <Image src={photoUrl} alt={`${car.make} ${car.model}`} width={1280} height={720} loading={car.modelUrl ? undefined : "eager"}
                sizes="(max-width: 1000px) 100vw, 60vw" unoptimized={!photoUrl.startsWith("/")} />
              {!photoUrl.startsWith("/images/cars/") && car.imageCredit && <figcaption className="credit">{car.imageCredit}</figcaption>}
            </figure>
          )}
          <section className="section desc-block">
            <h2>{d.about}</h2>
            <p className="desc">{car.description || d.noDesc}</p>
          </section>
        </div>
        <aside className="detail-aside">
          <p className="detail-make">{d.makeYear(car.make, car.year)}</p>
          <div className="detail-title"><h1>{car.model}</h1><FavButton carId={car.id} saved={(await favoriteIds()).has(car.id)} /></div>
          <div className="detail-price">
            <p className="price"><PriceCount value={rolling} /></p>
            <p className="muted">{(car.condition === "USED" ? d.priceNoteUsed : d.priceNote)(province.name)}</p>
            <CompareToggle slug={car.slug} />
          </div>
          {groups.map(([title, rows]) => (
            <section key={title} className="spec-group" aria-label={title}>
              <h2>{title}</h2>
              <dl className="specs">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </section>
          ))}
          <div className="panel dealer">
            <div><Link href={`/dai-ly/${car.dealer.slug}`}><strong>{car.dealer.name}</strong></Link><div className="muted">{car.dealer.city}</div></div>
            <a className="btn btn-sm" href={`tel:${car.dealer.phone}`}>{d.call(car.dealer.phone)}</a>
          </div>
          {car.status !== "SOLD" && <LoanCalc price={rolling} />}
          {car.status === "SOLD" ? <p className="panel">{d.sold}</p> : <div id="dat-lich"><LeadForm carId={car.id} customer={await currentCustomer()} /></div>}
        </aside>
        {similar.length > 0 && (
          <section className="similar">
            <h2>{t.tools.similar}</h2>
            <div className="similar-grid">{similar.map((c) => <CarCard key={c.id} car={c} />)}</div>
          </section>
        )}
      </div>
    </div>
  );
}
