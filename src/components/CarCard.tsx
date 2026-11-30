import Link from "next/link";
import { formatKm, formatVnd, LABELS } from "@/lib/format";

type Props = {
  car: { slug: string; make: string; model: string; year: number; priceVnd: bigint; mileageKm: number; colors: string[];
    condition: string; status: string; imageUrl: string | null; dealer: { city: string } };
};

export default function CarCard({ car }: Props) {
  const title = `${car.make} ${car.model}`;
  const sold = car.status === "SOLD";
  return (
    <Link href={`/cars/${car.slug}`} className="card">
      <div className="card-media">
        {car.imageUrl ? (
          <img src={car.imageUrl} alt={`${title} ${car.year}`} loading="lazy" />
        ) : (
          // No photo yet: tint with the car's first paint color.
          <div className="card-ph" style={{ "--tone": car.colors[0] } as React.CSSProperties} aria-hidden>
            <span>{car.make}</span>
          </div>
        )}
        <span className={`badge ${sold ? "badge-sold" : ""}`}>{LABELS[sold ? "SOLD" : car.condition]}</span>
        <span className="dots" aria-label={`${car.colors.length} màu`}>
          {car.colors.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}
        </span>
      </div>
      <div className="card-body">
        <span className="muted">{car.year} · {formatKm(car.mileageKm)} · {car.dealer.city}</span>
        <span className="card-title">{title}</span>
        <div className="card-meta">
          <span className="price">{formatVnd(car.priceVnd)}</span>
          <span className="card-cta">Xem 3D <span className="arrow">→</span></span>
        </div>
      </div>
    </Link>
  );
}
