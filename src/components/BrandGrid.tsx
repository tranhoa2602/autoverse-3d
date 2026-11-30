"use client";

import Link from "next/link";
import { useState } from "react";

export type CatalogBrand = { slug: string; name: string; country: string; listingCount: number };

// Brands with listings first; empty query shows `limit` of them, typing searches all.
export default function BrandGrid({ brands, limit }: { brands: CatalogBrand[]; limit?: number }) {
  const [q, setQ] = useState("");
  const needle = q.trim().toLowerCase();
  const sorted = [...brands].sort((a, b) => b.listingCount - a.listingCount || a.name.localeCompare(b.name));
  const shown = needle ? sorted.filter((b) => b.name.toLowerCase().includes(needle)) : sorted.slice(0, limit ?? sorted.length);

  return (
    <div className="brands">
      <input className="input brand-search" type="search" value={q} onChange={(e) => setQ(e.target.value)}
        placeholder={`Tìm trong ${brands.length} hãng xe…`} aria-label="Tìm hãng xe" />
      <ul className="brand-grid">
        {shown.map((b) => <li key={b.slug}><BrandTile brand={b} /></li>)}
      </ul>
      {needle && !shown.length && <p className="muted">Không có hãng nào tên “{q}”.</p>}
    </div>
  );
}

export function BrandTile({ brand: b }: { brand: CatalogBrand }) {
  const body = (
    <>
      <span className="brand-name">{b.name}</span>
      <span className="brand-meta">{b.listingCount ? `${b.listingCount} xe đang bán` : "Sắp có"}</span>
    </>
  );
  // No logos on purpose: brand marks are registered trademarks.
  return b.listingCount
    ? <Link className="brand-tile" href={`/cars?make=${encodeURIComponent(b.name)}`}>{body}</Link>
    : <span className="brand-tile is-empty" aria-disabled="true">{body}</span>;
}
