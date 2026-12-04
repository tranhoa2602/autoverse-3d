import Image from "next/image";
import Link from "next/link";
import Silhouette from "./Silhouette";

type BodyType = { key: string; label: string; listingCount: number; photo: string | null };

// Each body type is a real photograph of a car of that type; the drawn outline only when none exists.
export default function BodyTypeStrip({ bodyTypes }: { bodyTypes: BodyType[] }) {
  return (
    <ul className="body-strip">
      {bodyTypes.map((t) => (
        <li key={t.key}>
          <Link className="body-tile" href={`/cars?bodyType=${t.key}`}>
            <span className="body-media">
              {t.photo
                ? <Image src={t.photo} alt="" fill sizes="(max-width: 700px) 50vw, 240px" />
                : <Silhouette type={t.key} />}
            </span>
            <span className="body-name">{t.label}</span>
            <span className="brand-meta">{t.listingCount} xe</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
