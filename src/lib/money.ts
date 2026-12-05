import { getLocaleOption, type Locale } from "./i18n.ts";

// Prices are stored in VND; each language shows its country's currency.
// shortcut: fixed reference rates (VND per 1 unit, Dec 2026), not live; swap for a rates feed before quoting real deals.
const CURRENCY: Record<Locale, { code: string; vndPer: number }> = {
  vi: { code: "VND", vndPer: 1 },
  en: { code: "USD", vndPer: 26_300 },
  ja: { code: "JPY", vndPer: 172 },
  ko: { code: "KRW", vndPer: 18.6 },
  zh: { code: "CNY", vndPer: 3_640 },
  fr: { code: "EUR", vndPer: 30_400 },
  de: { code: "EUR", vndPer: 30_400 },
  th: { code: "THB", vndPer: 805 },
};

export const localeTag = (locale: Locale) => `${locale}-${getLocaleOption(locale).countryCode}`;
export const currencyOf = (locale: Locale) => CURRENCY[locale].code;
export const toLocalAmount = (vnd: bigint | number, locale: Locale) => Math.round(Number(vnd) / CURRENCY[locale].vndPer);

const fmt = (locale: Locale, compact = false) =>
  new Intl.NumberFormat(localeTag(locale), {
    style: "currency", currency: CURRENCY[locale].code,
    ...(compact ? { notation: "compact" as const, maximumSignificantDigits: 2 } : { maximumFractionDigits: 0 }),
  });

export const formatPrice = (vnd: bigint | number, locale: Locale) => fmt(locale).format(toLocalAmount(vnd, locale));

// Short form for ranges and filter bands: "1,2 tỷ" in Vietnamese (how VN buyers say it), compact currency elsewhere.
export function formatPriceShort(vnd: bigint | number, locale: Locale) {
  if (locale === "vi") {
    const n = Number(vnd);
    const nf = (x: number) => x.toLocaleString("vi-VN", { maximumFractionDigits: 2 });
    return n >= 1e9 ? `${nf(n / 1e9)} tỷ` : `${nf(n / 1e6)} triệu`;
  }
  return fmt(locale, true).format(toLocalAmount(vnd, locale));
}

// Pieces for the digit-rolling counter: symbol before/after the digits and the group separator.
export function priceParts(locale: Locale) {
  const parts = fmt(locale).formatToParts(1234567);
  const first = parts.findIndex((p) => p.type === "integer");
  const last = parts.findLastIndex((p) => p.type === "integer" || p.type === "fraction");
  const text = (ps: Intl.NumberFormatPart[]) => ps.map((p) => p.value).join("");
  return {
    prefix: text(parts.slice(0, first)),
    suffix: text(parts.slice(last + 1)),
    separator: parts.find((p) => p.type === "group")?.value ?? "",
  };
}
