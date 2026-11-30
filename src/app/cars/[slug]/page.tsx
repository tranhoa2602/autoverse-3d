import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import CarViewer from "@/components/CarViewer";
import LeadForm from "@/components/LeadForm";
import { getCar } from "@/lib/cars";
import { formatKm, formatVnd, LABELS } from "@/lib/format";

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

  const specs: [string, string][] = [
    ["Năm", String(car.year)],
    ["Số km", formatKm(car.mileageKm)],
    ["Kiểu dáng", LABELS[car.bodyType]],
    ["Nhiên liệu", LABELS[car.fuel]],
    ["Hộp số", LABELS[car.transmission]],
    ["Tình trạng", LABELS[car.condition]],
  ];

  return (
    <div className="detail">
      <div>
        <CarViewer colors={car.colors} modelUrl={car.modelUrl} autoRotate={false} />
        <h2>Mô tả</h2>
        <p className="muted" style={{ whiteSpace: "pre-line" }}>{car.description || "Chưa có mô tả."}</p>
      </div>
      <aside>
        <h1>{car.make} {car.model}</h1>
        <p className="price">{formatVnd(car.priceVnd)}</p>
        <dl className="specs">{specs.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <div className="panel" style={{ marginBottom: 16 }}>
          <strong>{car.dealer.name}</strong>
          <p className="muted">{car.dealer.city} · <a href={`tel:${car.dealer.phone}`}>{car.dealer.phone}</a></p>
        </div>
        {car.status === "SOLD" ? <p className="badge">Xe đã bán</p> : <LeadForm carId={car.id} />}
      </aside>
    </div>
  );
}
