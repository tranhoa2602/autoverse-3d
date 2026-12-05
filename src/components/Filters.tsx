"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition, type FormEvent } from "react";
import FilterSelect from "./FilterSelect";
import type { Dict } from "@/lib/i18n";
import type { UiDict } from "@/lib/i18n-ui";
import { formatPrice, formatPriceShort, localeTag } from "@/lib/money";
import { useDict, useLocale } from "./LocaleProvider";
import { BODY_TYPES, CONDITIONS, FUELS, SORTS, type CarQuery } from "@/lib/validation";

const FILTER_KEYS = ["q", "make", "bodyType", "fuel", "condition", "minPrice", "maxPrice"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

// List-price bands in VND; the value "min-max" is split into minPrice/maxPrice (here, or on the server without JS).
const PRICE_BANDS = ["0-500000000", "500000000-1000000000", "1000000000-2000000000", "2000000000-5000000000", "5000000000-10000000000", "10000000000-"];

type T = Dict & UiDict;
type L = Parameters<typeof formatPrice>[1];

// "Under 19K US$", "1 – 2 tỷ": labels follow the visitor's currency, the values stay VND.
function bandText(band: string, t: T, locale: L) {
  const [min, max] = band.split("-").map((x) => (x ? formatPriceShort(Number(x), locale) : ""));
  return !Number(band.split("-")[0]) ? t.filters.under(max) : !max ? t.filters.over(min) : t.filters.range(min, max);
}

function chipLabel(k: FilterKey, v: string | number, t: T, locale: L): string {
  if (k === "q") return `“${v}”`;
  if (k === "minPrice") return t.filters.from(formatPrice(Number(v), locale));
  if (k === "maxPrice") return t.filters.to(formatPrice(Number(v), locale));
  return t.labels[String(v)] ?? String(v);
}

// GET form: the search works without JS (submit button + server-side price split). Every dropdown applies at once
// and only filled fields reach the URL.
export default function Filters({ q, makes, total }: { q: CarQuery; makes: string[]; total: number }) {
  const router = useRouter();
  const t = useDict();
  const locale = useLocale();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false); // phones only: the selects fold under one button
  const active = FILTER_KEYS.filter((k) => q[k] != null && q[k] !== "");
  const without = (...drop: FilterKey[]) => {
    const p = new URLSearchParams();
    for (const k of active) if (!drop.includes(k)) p.set(k, String(q[k]));
    if (q.sort) p.set("sort", q.sort); // sorting is not a filter: removing a chip keeps it
    return p.size ? `/cars?${p}` : "/cars";
  };
  const band = `${q.minPrice ?? ""}-${q.maxPrice ?? ""}`;
  const customBand = band !== "-" && !PRICE_BANDS.includes(band);
  const bandLabel = PRICE_BANDS.includes(band) ? bandText(band, t, locale)
    : [q.minPrice && chipLabel("minPrice", q.minPrice, t, locale), q.maxPrice && chipLabel("maxPrice", q.maxPrice, t, locale)].filter(Boolean).join(" ");
  // One chip per filter; the two price bounds share one.
  const chips: [string, string][] = [
    ...active.filter((k) => k !== "minPrice" && k !== "maxPrice").map((k): [string, string] => [chipLabel(k, q[k]!, t, locale), without(k)]),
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
      <FilterSelect name="make" label={t.filters.make} value={q.make ?? ""} onPick={pickFilter}
        options={[{ value: "", label: t.filters.allMakes }, ...makes.map((m) => ({ value: m, label: m }))]} />
      <FilterSelect name="bodyType" label={t.filters.body} value={q.bodyType ?? ""} onPick={pickFilter}
        options={[{ value: "", label: t.filters.allBodies }, ...BODY_TYPES.map((b) => ({ value: b, label: t.labels[b] }))]} />
      <FilterSelect name="fuel" label={t.filters.fuel} value={q.fuel ?? ""} onPick={pickFilter}
        options={[{ value: "", label: t.filters.all }, ...FUELS.map((f) => ({ value: f, label: t.labels[f] }))]} />
      <FilterSelect name="condition" label={t.filters.condition} value={q.condition ?? ""} onPick={pickFilter}
        options={[{ value: "", label: t.filters.newAndUsed }, ...CONDITIONS.map((c) => ({ value: c, label: t.labels[c] }))]} />
      <FilterSelect name="price" label={t.filters.price} value={band === "-" ? "" : band} onPick={pickFilter}
        options={[{ value: "", label: t.filters.anyPrice }, ...PRICE_BANDS.map((value) => ({ value, label: bandText(value, t, locale) })),
          ...(customBand ? [{ value: band, label: bandLabel }] : [])]} />
    </div>
  );

  return (
    // key: remount when the URL changes, so uncontrolled fields show what a chip just removed.
    <form key={JSON.stringify([q.sort, ...active.map((k) => q[k])])} className="filters" method="get" action="/cars"
      ref={formRef} onSubmit={onSubmit}
      data-pending={pending || undefined} aria-busy={pending}>
      <div className="filter-search">
        <input className="input" type="search" name="q" defaultValue={q.q} placeholder={t.filters.searchPlaceholder} aria-label={t.filters.searchLabel} />
        <button className="btn btn-primary" type="submit">{t.filters.search}</button>
      </div>

      <button type="button" className="btn filter-toggle" aria-expanded={open} aria-controls="filter-row" onClick={() => setOpen((o) => !o)}>
        {t.filters.toggle}{chips.length ? ` (${chips.length})` : ""}
      </button>
      <div id="filter-row" className="filter-panel" data-open={open || undefined}>{selects}</div>
      <noscript><style>{".filter-panel { display: block !important } .filter-toggle { display: none !important }"}</style></noscript>

      <div className="filter-status">
        <FilterSelect name="sort" label={t.filters.sort} value={q.sort ?? ""} onPick={pickFilter}
          options={[{ value: "", label: t.filters.sorts.new }, ...SORTS.slice(1).map((s) => ({ value: s, label: t.filters.sorts[s] }))]} />
        <p className="muted" aria-live="polite"><strong className="count">{t.common.carsCount(total.toLocaleString(localeTag(locale)))}</strong> {pending ? t.filters.filtering : t.filters.matching}</p>
        {chips.length > 0 && (
          <ul className="chips" aria-label={t.filters.active}>
            {chips.map(([label, href]) => (
              <li key={label}>
                <Link className="chip" href={href} scroll={false} aria-label={t.filters.remove(label)}>
                  {label} <span aria-hidden>×</span>
                </Link>
              </li>
            ))}
            {chips.length > 1 && <li><Link className="chip chip-clear" href={q.sort ? `/cars?sort=${q.sort}` : "/cars"} scroll={false}>{t.filters.clearAll}</Link></li>}
          </ul>
        )}
      </div>
    </form>
  );
}
