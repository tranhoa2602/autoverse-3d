import Image from "next/image";
import Link from "next/link";
import { currentProvince } from "@/lib/current-province";
import { formatKm, LABELS, segment } from "@/lib/format";
import { rollingPriceIn } from "@/lib/pricing";
import { localCarPhoto, thumbFor } from "@/lib/thumbs";
import PriceCount from "./PriceCount";
import Silhouette from "./Silhouette";

type Props = {
  car: { slug: string; make: string; model: string; year: number; priceVnd: bigint; mileageKm: number; colors: string[];
    condition: string; status: string; bodyType: string; fuel: string; imageUrl: string | null; modelUrl: string | null; dealer: { city: string } };
};

export default async function CarCard({ car }: Props) {
  const province = await currentProvince();
  const title = `${car.make} ${car.model}`;
  const sold = car.status === "SOLD";
  // Local photo in public/images/cars/ first, then DB imageUrl, then 3D render thumb, then placeholder.
  const localPhoto = localCarPhoto(car.slug);
  const image = localPhoto ?? car.imageUrl ?? thumbFor(car.slug);
  return (
    <Link href={`/cars/${car.slug}`} className="card-link card">
      <div className="card-media">
        {image ? (
          // Local files get resized WebP per screen; remote (Wikimedia) URLs pass through untouched.
          <Image src={image} alt={`${title} ${car.year}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
            unoptimized={!image.startsWith("/")} className={localPhoto || car.imageUrl ? "" : "is-render"} />
        ) : (
          // No photo/render yet: body-style silhouette lit in the car’s first paint colour.
          <div className="card-ph" style={{ "--tone": car.colors[0] } as React.CSSProperties} aria-hidden>
            <Silhouette type={car.bodyType} className="card-ph-car" />
          </div>
        )}
        {sold && <span className="card-sold">{LABELS.SOLD}</span>}
        <span className="dots" aria-label={`${car.colors.length} màu sơn`}>
          {car.colors.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}
        </span>
      </div>
      <div className="card-body">
        <span className="card-title"><span>{title}</span></span>
        <ul className="card-specs" aria-label="Thông số">
          <li>{car.condition === "NEW" ? "Mới" : "Xe cũ"}</li>
          <li>{car.year}</li>
          <li>{car.condition === "NEW" ? segment(car.priceVnd) : formatKm(car.mileageKm)}</li>
          {car.modelUrl && <li className="card-3d">360°</li>}
        </ul>
        <div className="card-price">
          <PriceCount className="price" mode="count" value={rollingPriceIn(car.priceVnd, car, province)} />
          <span className="muted">lăn bánh {province.name}</span>
        </div>
      </div>
    </Link>
  );
}
