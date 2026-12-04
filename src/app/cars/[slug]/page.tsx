import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import BackButton from "@/components/BackButton";
import CarViewer from "@/components/CarViewer";
import LeadForm from "@/components/LeadForm";
import { currentCustomer } from "@/lib/auth";
import { getCar } from "@/lib/cars";
import { formatKm, formatVnd, LABELS } from "@/lib/format";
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
  return { title, description: `${title} — ${formatVnd(car.priceVnd)}`, openGraph: { images: car.imageUrl ? [car.imageUrl] : [] } };
}

export default async function CarPage({ params }: { params: Params }) {
  const car = await load((await params).slug);
  if (!car) notFound();

  const province = await currentProvince();
  const tax = getVietnamTaxBreakdown(car.priceVnd, car);
  const rolling = rollingPriceIn(car.priceVnd, car, province);
  const photoUrl = localCarPhoto(car.slug) ?? car.imageUrl;

  // Groups only show fields the DB actually has; add Kích thước / Tiện nghi here once those columns exist.
  const groups: [title: string, rows: [string, string][]][] = [
    ["Động cơ & vận hành", [["Nhiên liệu", LABELS[car.fuel]], ["Hộp số", LABELS[car.transmission]]]],
    ["Thông tin xe", [["Năm", String(car.year)], ["Kiểu dáng", LABELS[car.bodyType]], ["Tình trạng", LABELS[car.condition]], ["Số km", formatKm(car.mileageKm)]]],
    ["Thuế nhập khẩu & Giá showroom tại Việt Nam", [
      ["Giá niêm yết gốc", formatVnd(tax.msrpVnd)],
      ["Thuế NK (trong giá VN)", tax.importTaxNote],
      ["Thuế TTĐB & VAT", tax.sctNote],
      ["Thuế, phí đăng ký tại " + province.name, formatVnd(rolling - tax.msrpVnd)],
      ["Lăn bánh TP.HCM", formatVnd(car.priceVnd)],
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
              <Image src={photoUrl} alt={`${car.make} ${car.model}`} width={1280} height={720}
                sizes="(max-width: 1000px) 100vw, 60vw" unoptimized={!photoUrl.startsWith("/")} />
              {!photoUrl.startsWith("/images/cars/") && car.imageCredit && <figcaption className="credit">{car.imageCredit}</figcaption>}
            </figure>
          )}
          <section className="section desc-block">
            <h2>Về chiếc xe này</h2>
            <p className="desc">{car.description || "Đại lý chưa thêm mô tả cho xe này."}</p>
          </section>
        </div>
        <aside className="detail-aside">
          <p className="detail-make">{car.make}, đời {car.year}</p>
          <h1>{car.model}</h1>
          <div className="detail-price">
            <p className="price"><PriceCount value={rolling} /></p>
            <p className="muted">Giá lăn bánh ước tính tại {province.name}, đã gồm thuế nhập khẩu, TTĐB, VAT, trước bạ và biển số.</p>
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
          {car.status === "SOLD" ? <p className="panel">Xe này đã bán.</p> : <div id="dat-lich"><LeadForm carId={car.id} customer={await currentCustomer()} /></div>}
        </aside>
      </div>
    </div>
  );
}
