import Link from "next/link";
import Silhouette from "./Silhouette";

export default function BodyTypeStrip({ bodyTypes }: { bodyTypes: { key: string; label: string; listingCount: number }[] }) {
  return (
    <ul className="body-strip">
      {bodyTypes.map((t) => (
        <li key={t.key}>
          <Link className="body-tile" href={`/cars?bodyType=${t.key}`}>
            <Silhouette type={t.key} />
            <span className="brand-name">{t.label}</span>
            <span className="brand-meta">{t.listingCount} xe</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
