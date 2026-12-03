import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import BackButton from "@/components/BackButton";
import CarViewer from "@/components/CarViewer";
import LeadForm from "@/components/LeadForm";
import Reveal from "@/components/motion/Reveal";
import { getCar } from "@/lib/cars";
import { formatKm, formatVnd, LABELS } from "@/lib/format";
import { getVietnamTaxBreakdown } from "@/lib/pricing";
import { localCarPhoto } from "@/lib/thumbs";

type Params = Promise<{ slug: string }>;

// One DB read shared by generateMetadata and the page.
const load = cache(getCar);

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const car = await load((await params).slug);
  if (!car) return {};
  const title = `${car.make} ${car.model} ${car.year}`;
  return { title, description: `${title} — ${formatVnd(car.priceVnd)}`, openGraph: { images: car.imageUrl ? [car.imageUrl] : [] } };
}

export default async function CarPage({ params }: { params: Params }) {
  const car = await load((await params).slug);
  if (!car) notFound();

  const tax = getVietnamTaxBreakdown(car.priceVnd, car);
  const photoUrl = localCarPhoto(car.slug) ?? car.imageUrl;

  // Groups only show fields the DB actually has; add Kích thước / Tiện nghi here once those columns exist.
  const groups: [title: string, rows: [string, string][]][] = [
    ["Động cơ & vận hành", [["Nhiên liệu", LABELS[car.fuel]], ["Hộp số", LABELS[car.transmission]]]],
    ["Thông tin xe", [["Năm", String(car.year)], ["Kiểu dáng", LABELS[car.bodyType]], ["Tình trạng", LABELS[car.condition]], ["Số km", formatKm(car.mileageKm)]]],
    ["Thuế nhập khẩu & Giá showroom tại Việt Nam", [
      ["Giá niêm yết gốc", formatVnd(tax.msrpVnd)],
      ["Thuế NK (trong giá VN)", tax.importTaxNote],
      ["Thuế TTĐB & VAT", tax.sctNote],
      [`Lệ phí trước bạ (${Math.round(tax.regTaxRateHcm * 100)}%)`, formatVnd(tax.regTaxHcmVnd)],
      ["Biển số & đăng kiểm", formatVnd(tax.plateAndRegFeeVnd)],
      ["Lăn bánh Hà Nội", formatVnd(tax.showroomHanoiVnd)],
    ]],
  ];

  return (
    <div className="container">
      <div className="detail-top">
        <BackButton />
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link href="/cars">Xe đang bán</Link><span aria-hidden>/</span>
          <Link href={`/cars?make=${encodeURIComponent(car.make)}`}>{car.make}</Link><span aria-hidden>/</span>
          <span aria-current="page">{car.model}</span>
        </nav>
      </div>
      <div className="detail">
        <div>
          <CarViewer colors={car.colors} modelUrl={car.modelUrl} autoRotate={false} />
          {car.modelCredit && <p className="credit">Mô hình 3D: {car.modelCredit}</p>}
          {photoUrl && (
            <figure className="photo">
              <img src={photoUrl} alt={`${car.make} ${car.model}`} loading="lazy" />
              {!photoUrl.startsWith("/images/cars/") && car.imageCredit && <figcaption className="credit">{car.imageCredit}</figcaption>}
            </figure>
          )}
          <Reveal as="section" className="section" y={24}>
            <span className="eyebrow">Mô tả</span>
            <p className="muted desc">{car.description || "Chưa có mô tả."}</p>
          </Reveal>
        </div>
        <Reveal as="aside" className="detail-aside" y={24}>
          <span className="eyebrow">{car.make} · {car.year}</span>
          <h1>{car.model}</h1>
          <div>
            <p className="price" style={{ fontSize: "2rem", margin: 0 }}>{formatVnd(car.priceVnd)}</p>
            <p className="muted" style={{ fontSize: "13px", margin: "4px 0 0" }}>
              Giá showroom lăn bánh (TP.HCM) · đã gồm thuế NK, TTĐB, VAT &amp; trước bạ
            </p>
          </div>
          {groups.map(([title, rows]) => (
            <section key={title} className="spec-group" aria-label={title}>
              <h2>{title}</h2>
              <dl className="specs">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </section>
          ))}
          <div className="panel dealer">
            <div><strong>{car.dealer.name}</strong><div className="muted">{car.dealer.city}</div></div>
            <a className="btn btn-sm" href={`tel:${car.dealer.phone}`}>Gọi {car.dealer.phone}</a>
          </div>
          {car.status === "SOLD" ? <p className="panel">Xe này đã bán.</p> : <LeadForm carId={car.id} />}
        </Reveal>
      </div>
    </div>
  );
}
