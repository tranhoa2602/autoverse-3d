import Link from "next/link";
import { formatKm, formatVnd, LABELS, segment } from "@/lib/format";
import { localCarPhoto, thumbFor } from "@/lib/thumbs";
import Silhouette from "./Silhouette";

type Props = {
  car: { slug: string; make: string; model: string; year: number; priceVnd: bigint; mileageKm: number; colors: string[];
    condition: string; status: string; bodyType: string; imageUrl: string | null; modelUrl: string | null; dealer: { city: string } };
};

export default function CarCard({ car }: Props) {
  const title = `${car.make} ${car.model}`;
  const sold = car.status === "SOLD";
  // Local photo in public/images/cars/ first, then DB imageUrl, then 3D render thumb, then placeholder.
  const localPhoto = localCarPhoto(car.slug);
  const image = localPhoto ?? car.imageUrl ?? thumbFor(car.slug);
  return (
    <Link href={`/cars/${car.slug}`} className="card">
      <div className="card-media">
        {image ? (
          <img src={image} alt={`${title} ${car.year}`} loading="lazy" className={localPhoto || car.imageUrl ? "" : "is-render"} />
        ) : (
          // No photo/render yet: body-style silhouette lit in the car’s first paint colour.
          <div className="card-ph" style={{ "--tone": car.colors[0] } as React.CSSProperties} aria-hidden>
            <span className="card-ph-brand">{car.make}</span>
            <Silhouette type={car.bodyType} className="card-ph-car" />
          </div>
        )}
        <span className="badges">
          <span className={`badge ${sold ? "badge-sold" : ""}`}>{LABELS[sold ? "SOLD" : car.condition]}</span>
          {car.modelUrl && <span className="badge badge-3d">Xem 3D</span>}
        </span>
        <span className="badge badge-seg">{segment(car.priceVnd)}</span>
        <span className="dots" aria-label={`${car.colors.length} màu`}>
          {car.colors.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}
        </span>
      </div>
      <div className="card-body">
        <span className="muted">{car.year} · {formatKm(car.mileageKm)} · {car.dealer.city}</span>
        <span className="card-title">{title}</span>
        <div className="card-meta">
          <span className="price">{formatVnd(car.priceVnd)}</span>
          <span className="card-cta">{car.modelUrl ? "Xem 3D" : "Chi tiết"} <span className="arrow">→</span></span>
        </div>
      </div>
    </Link>
  );
}
