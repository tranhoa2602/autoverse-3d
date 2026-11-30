import Link from "next/link";

// Side silhouettes (viewBox 120×48), wheels drawn separately at x=30 and x=92.
const SHAPES: Record<string, string> = {
  SEDAN: "M6 36 L10 28 Q14 26 26 25 L40 16 Q46 13 60 13 L76 14 Q84 15 92 24 L108 27 Q114 29 114 36 Z",
  SUV: "M6 36 L6 26 Q8 22 18 21 L28 12 Q30 10 40 10 L88 10 Q94 10 100 20 L110 23 Q114 25 114 36 Z",
  HATCHBACK: "M10 36 L11 27 Q14 24 26 23 L38 13 Q42 11 52 11 L86 12 Q92 13 98 24 L102 36 Z",
  PICKUP: "M6 36 L6 26 Q8 22 18 21 L26 12 Q28 10 36 10 L58 10 Q62 10 64 20 L114 20 L114 36 Z",
  COUPE: "M6 36 L10 29 Q16 26 32 24 L48 15 Q56 12 66 13 Q82 15 96 25 L110 28 Q114 30 114 36 Z",
  MPV: "M6 36 L6 24 Q8 20 16 19 L24 11 Q26 9 34 9 L98 9 Q106 9 110 20 L114 26 L114 36 Z",
};

export default function BodyTypeStrip({ bodyTypes }: { bodyTypes: { key: string; label: string; listingCount: number }[] }) {
  return (
    <ul className="body-strip">
      {bodyTypes.map((t) => (
        <li key={t.key}>
          <Link className="body-tile" href={`/cars?bodyType=${t.key}`}>
            <svg viewBox="0 0 120 48" aria-hidden>
              <path d={SHAPES[t.key]} />
              <circle cx="30" cy="36" r="7" /><circle cx="92" cy="36" r="7" />
            </svg>
            <span className="brand-name">{t.label}</span>
            <span className="brand-meta">{t.listingCount} xe</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
