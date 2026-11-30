import Link from "next/link";
import { formatKm, formatVnd, LABELS } from "@/lib/format";

type Props = {
  car: { slug: string; make: string; model: string; year: number; priceVnd: bigint; mileageKm: number;
    condition: string; status: string; imageUrl: string | null; dealer: { city: string } };
};

export default function CarCard({ car }: Props) {
  const title = `${car.make} ${car.model} ${car.year}`;
  return (
    <Link href={`/cars/${car.slug}`} className="card">
      {car.imageUrl ? <img src={car.imageUrl} alt={title} loading="lazy" /> : <div className="ph" aria-hidden />}
      <div className="card-body">
        <span className="badge">{LABELS[car.status === "SOLD" ? "SOLD" : car.condition]}</span>
        <strong>{title}</strong>
        <span className="price">{formatVnd(car.priceVnd)}</span>
        <span className="muted">{formatKm(car.mileageKm)} · {car.dealer.city}</span>
      </div>
    </Link>
  );
}
