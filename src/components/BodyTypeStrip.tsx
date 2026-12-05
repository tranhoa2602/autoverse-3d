import Image from "next/image";
import Link from "next/link";
import { currentLocale } from "@/lib/current-locale";
import { getDict } from "@/lib/i18n";
import Silhouette from "./Silhouette";

type BodyType = { key: string; label: string; listingCount: number; photo: string | null };

// Each body type is a real photograph of a car of that type; the drawn outline only when none exists.
export default async function BodyTypeStrip({ bodyTypes }: { bodyTypes: BodyType[] }) {
  const t = getDict(await currentLocale());
  return (
    <ul className="body-strip">
      {bodyTypes.map((b) => (
        <li key={b.key}>
          <Link className="body-tile" href={`/cars?bodyType=${b.key}`}>
            <span className="body-media">
              {b.photo
                ? <Image src={b.photo} alt="" fill sizes="(max-width: 700px) 50vw, 240px" />
                : <Silhouette type={b.key} />}
            </span>
            <span className="body-name">{t.labels[b.key] ?? b.label}</span>
            <span className="brand-meta">{t.common.carsCount(String(b.listingCount))}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
