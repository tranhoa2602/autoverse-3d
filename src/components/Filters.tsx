"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import FilterSelect from "./FilterSelect";
import { formatVnd, LABELS } from "@/lib/format";
import { BODY_TYPES, CONDITIONS, FUELS, type CarQuery } from "@/lib/validation";

const FILTER_KEYS = ["q", "make", "bodyType", "fuel", "condition", "minPrice", "maxPrice"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

// List-price bands; the value "min-max" is split into minPrice/maxPrice (here, or on the server without JS).
export const PRICE_BANDS: [string, string][] = [
  ["0-500000000", "Dưới 500 triệu"],
  ["500000000-1000000000", "500 triệu – 1 tỷ"],
  ["1000000000-2000000000", "1 – 2 tỷ"],
  ["2000000000-5000000000", "2 – 5 tỷ"],
  ["5000000000-10000000000", "5 – 10 tỷ"],
  ["10000000000-", "Trên 10 tỷ"],
];

function chipLabel(k: FilterKey, v: string | number): string {
  if (k === "q") return `“${v}”`;
  if (k === "minPrice") return `Từ ${formatVnd(Number(v))}`;
  if (k === "maxPrice") return `Đến ${formatVnd(Number(v))}`;
  return LABELS[String(v)] ?? String(v);
}

// GET form: the search works without JS (submit button + server-side price split). Every dropdown applies at once
// and only filled fields reach the URL.
export default function Filters({ q, makes, total }: { q: CarQuery; makes: string[]; total: number }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false); // phones only: the selects fold under one button
  const active = FILTER_KEYS.filter((k) => q[k] != null && q[k] !== "");
  const without = (...drop: FilterKey[]) => {
    const p = new URLSearchParams();
    for (const k of active) if (!drop.includes(k)) p.set(k, String(q[k]));
    return p.size ? `/cars?${p}` : "/cars";
  };
  const band = `${q.minPrice ?? ""}-${q.maxPrice ?? ""}`;
  const customBand = band !== "-" && !PRICE_BANDS.some(([v]) => v === band);
  const bandLabel = PRICE_BANDS.find(([v]) => v === band)?.[1]
    ?? [q.minPrice && chipLabel("minPrice", q.minPrice), q.maxPrice && chipLabel("maxPrice", q.maxPrice)].filter(Boolean).join(" ");
  // One chip per filter; the two price bounds share one.
  const chips: [string, string][] = [
    ...active.filter((k) => k !== "minPrice" && k !== "maxPrice").map((k): [string, string] => [chipLabel(k, q[k]!), without(k)]),
    ...(band !== "-" ? [[bandLabel, without("minPrice", "maxPrice")] as [string, string]] : []),
  ];

  const formRef = useRef<HTMLFormElement>(null);
  // `set` overrides one field: a dropdown's hidden input has not re-rendered yet when it calls back.
  const apply = (form: HTMLFormElement, set?: [string, string]) => {
    const p = new URLSearchParams();
    const data = new FormData(form);
    if (set) data.set(set[0], set[1]);
    for (const [k, v] of data) {
      const s = String(v).trim();
      if (!s) continue;
      if (k === "price") {
        const [min, max] = s.split("-");
        if (min) p.set("minPrice", min);
        if (max) p.set("maxPrice", max);
      } else p.set(k, s);
    }
    startTransition(() => router.push(p.size ? `/cars?${p}` : "/cars", { scroll: false }));
  };
  const onSubmit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); apply(e.currentTarget); };

  const pickFilter = (name: string, value: string) => { if (formRef.current) apply(formRef.current, [name, value]); };
  const selects = (
    <div className="filter-row">
      <FilterSelect name="make" label="Hãng" value={q.make ?? ""} onPick={pickFilter}
        options={[{ value: "", label: "Tất cả hãng" }, ...makes.map((m) => ({ value: m, label: m }))]} />
      <FilterSelect name="bodyType" label="Kiểu dáng" value={q.bodyType ?? ""} onPick={pickFilter}
        options={[{ value: "", label: "Tất cả kiểu" }, ...BODY_TYPES.map((b) => ({ value: b, label: LABELS[b] }))]} />
      <FilterSelect name="fuel" label="Nhiên liệu" value={q.fuel ?? ""} onPick={pickFilter}
        options={[{ value: "", label: "Tất cả" }, ...FUELS.map((f) => ({ value: f, label: LABELS[f] }))]} />
      <FilterSelect name="condition" label="Tình trạng" value={q.condition ?? ""} onPick={pickFilter}
        options={[{ value: "", label: "Mới và cũ" }, ...CONDITIONS.map((c) => ({ value: c, label: LABELS[c] }))]} />
      <FilterSelect name="price" label="Giá niêm yết" value={band === "-" ? "" : band} onPick={pickFilter}
        options={[{ value: "", label: "Mọi mức giá" }, ...PRICE_BANDS.map(([value, label]) => ({ value, label })),
          ...(customBand ? [{ value: band, label: bandLabel }] : [])]} />
    </div>
  );

  return (
    // key: remount when the URL changes, so uncontrolled fields show what a chip just removed.
    <form key={JSON.stringify(active.map((k) => q[k]))} className="filters" method="get" action="/cars"
      ref={formRef} onSubmit={onSubmit}
      data-pending={pending || undefined} aria-busy={pending}>
      <div className="filter-search">
        <input className="input" type="search" name="q" defaultValue={q.q} placeholder="Tìm theo tên xe, ví dụ Camry, VF 8, Ranger" aria-label="Tìm xe" />
        <button className="btn btn-primary" type="submit">Tìm xe</button>
      </div>

      <button type="button" className="btn filter-toggle" aria-expanded={open} aria-controls="filter-row" onClick={() => setOpen((o) => !o)}>
        Bộ lọc{chips.length ? ` (${chips.length})` : ""}
      </button>
      <div id="filter-row" className="filter-panel" data-open={open || undefined}>{selects}</div>
      <noscript><style>{".filter-panel { display: block !important } .filter-toggle { display: none !important }"}</style></noscript>

      <div className="filter-status">
        <p className="muted" aria-live="polite"><strong className="count">{total.toLocaleString("vi-VN")} xe</strong> {pending ? "đang lọc…" : "phù hợp"}</p>
        {chips.length > 0 && (
          <ul className="chips" aria-label="Bộ lọc đang bật">
            {chips.map(([label, href]) => (
              <li key={label}>
                <Link className="chip" href={href} scroll={false} aria-label={`Bỏ lọc ${label}`}>
                  {label} <span aria-hidden>×</span>
                </Link>
              </li>
            ))}
            {chips.length > 1 && <li><Link className="chip chip-clear" href="/cars" scroll={false}>Xoá tất cả</Link></li>}
          </ul>
        )}
      </div>
    </form>
  );
}
