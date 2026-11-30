import Link from "next/link";
import { formatVnd, LABELS } from "@/lib/format";
import { BODY_TYPES, CONDITIONS, FUELS, type CarQuery } from "@/lib/validation";

const FILTER_KEYS = ["q", "make", "bodyType", "fuel", "condition", "minPrice", "maxPrice"] as const;
type FilterKey = (typeof FILTER_KEYS)[number];

function chipLabel(k: FilterKey, v: string | number): string {
  if (k === "q") return `“${v}”`;
  if (k === "minPrice") return `Từ ${formatVnd(Number(v))}`;
  if (k === "maxPrice") return `Đến ${formatVnd(Number(v))}`;
  return LABELS[String(v)] ?? String(v);
}

// Plain GET form: filters live in the URL, work without JS, and are cacheable.
// The brand field is a text input + <datalist>: browsers give type-to-search over the 40+ brands natively.
export default function Filters({ q, makes }: { q: CarQuery; makes: string[] }) {
  const active = FILTER_KEYS.filter((k) => q[k] != null && q[k] !== "");
  const without = (drop: FilterKey) => {
    const p = new URLSearchParams();
    for (const k of active) if (k !== drop) p.set(k, String(q[k]));
    return p.size ? `/cars?${p}` : "/cars";
  };

  return (
    <>
      <form className="filters" method="get" action="/cars">
        <label>Tìm kiếm<input className="input" name="q" defaultValue={q.q} placeholder="VD: Camry" /></label>
        <label>Hãng
          <input className="input" name="make" list="make-options" defaultValue={q.make} placeholder="Tất cả" autoComplete="off" />
          <datalist id="make-options">{makes.map((m) => <option key={m} value={m} />)}</datalist>
        </label>
        <label>Kiểu dáng
          <select className="input" name="bodyType" defaultValue={q.bodyType ?? ""}>
            <option value="">Tất cả</option>
            {BODY_TYPES.map((b) => <option key={b} value={b}>{LABELS[b]}</option>)}
          </select>
        </label>
        <label>Nhiên liệu
          <select className="input" name="fuel" defaultValue={q.fuel ?? ""}>
            <option value="">Tất cả</option>
            {FUELS.map((f) => <option key={f} value={f}>{LABELS[f]}</option>)}
          </select>
        </label>
        <label>Tình trạng
          <select className="input" name="condition" defaultValue={q.condition ?? ""}>
            <option value="">Tất cả</option>
            {CONDITIONS.map((c) => <option key={c} value={c}>{LABELS[c]}</option>)}
          </select>
        </label>
        <label>Giá từ (₫)<input className="input" name="minPrice" type="number" min={0} step={10000000} defaultValue={q.minPrice} /></label>
        <label>Giá đến (₫)<input className="input" name="maxPrice" type="number" min={0} step={10000000} defaultValue={q.maxPrice} /></label>
        <button className="btn btn-primary" type="submit">Lọc</button>
      </form>
      {active.length > 0 && (
        <ul className="chips" aria-label="Bộ lọc đang bật">
          {active.map((k) => (
            <li key={k}>
              <Link className="chip" href={without(k)} aria-label={`Bỏ lọc ${chipLabel(k, q[k]!)}`}>
                {chipLabel(k, q[k]!)} <span aria-hidden>×</span>
              </Link>
            </li>
          ))}
          {active.length > 1 && <li><Link className="chip chip-clear" href="/cars">Xoá tất cả</Link></li>}
        </ul>
      )}
    </>
  );
}
