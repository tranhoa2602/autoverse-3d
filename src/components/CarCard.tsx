import Image from "next/image";
import Link from "next/link";
import { currentProvince } from "@/lib/current-province";
import { currentLocale } from "@/lib/current-locale";
import { formatKm, segment } from "@/lib/format";
import { getDict } from "@/lib/i18n";
import { localeTag } from "@/lib/money";
import { rollingPriceIn } from "@/lib/pricing";
import { localCarPhoto, thumbFor } from "@/lib/thumbs";
import { favoriteIds } from "@/lib/favorites";
import CompareToggle from "./CompareToggle";
import FavButton from "./FavButton";
import PriceCount from "./PriceCount";
import Silhouette from "./Silhouette";

type Props = {
  car: { id: string; slug: string; make: string; model: string; year: number; priceVnd: bigint; mileageKm: number; colors: string[];
    condition: string; status: string; bodyType: string; fuel: string; imageUrl: string | null; modelUrl: string | null; dealer: { city: string } };
};

// eager: cards in the first row of a list page, where the first photo is the LCP.
export default async function CarCard({ car, eager = false }: Props & { eager?: boolean }) {
  const [province, locale, favs] = await Promise.all([currentProvince(), currentLocale(), favoriteIds()]);
  const t = getDict(locale);
  const title = `${car.make} ${car.model}`;
  const sold = car.status === "SOLD";
  // Local photo in public/images/cars/ first, then DB imageUrl, then 3D render thumb, then placeholder.
  const localPhoto = localCarPhoto(car.slug);
  const image = localPhoto ?? car.imageUrl ?? thumbFor(car.slug);
  return (
    // The heart is a sibling of the link: a button inside <a> is invalid HTML.
    <div className="card-wrap">
    <Link href={`/cars/${car.slug}`} className="card-link card">
      <div className="card-media">
        {image ? (
          // Local files get resized WebP per screen; remote (Wikimedia) URLs pass through untouched.
          <Image src={image} alt={`${title} ${car.year}`} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 400px"
            unoptimized={!image.startsWith("/")} loading={eager ? "eager" : undefined} className={localPhoto || car.imageUrl ? "" : "is-render"} />
        ) : (
          // No photo/render yet: body-style silhouette lit in the car’s first paint colour.
          <div className="card-ph" style={{ "--tone": car.colors[0] } as React.CSSProperties} aria-hidden>
            <Silhouette type={car.bodyType} className="card-ph-car" />
          </div>
        )}
        {sold && <span className="card-sold">{t.labels.SOLD}</span>}
        <span className="dots" aria-label={t.common.colorsCount(car.colors.length)}>
          {car.colors.slice(0, 4).map((c) => <i key={c} style={{ background: c }} />)}
        </span>
      </div>
      <div className="card-body">
        <span className="card-title"><span>{title}</span></span>
        <ul className="card-specs" aria-label={t.common.specs}>
          <li>{car.condition === "NEW" ? t.common.newShort : t.common.usedShort}</li>
          <li>{car.year}</li>
          <li>{car.condition === "NEW" ? t.segments[segment(car.priceVnd)] : formatKm(car.mileageKm, localeTag(locale))}</li>
          {car.modelUrl && <li className="card-3d">360°</li>}
        </ul>
        <div className="card-price">
          <PriceCount className="price" mode="count" value={rollingPriceIn(car.priceVnd, car, province)} />
          <span className="muted">{t.common.rollingIn(province.name)}</span>
        </div>
      </div>
    </Link>
    <div className="card-actions">
      <CompareToggle slug={car.slug} iconOnly className="fav-btn compare-on-card" />
      <FavButton carId={car.id} saved={favs.has(car.id)} />
    </div>
    </div>
  );
}
