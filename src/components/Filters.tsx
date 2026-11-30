import { LABELS } from "@/lib/format";
import { BODY_TYPES, CONDITIONS, FUELS, type CarQuery } from "@/lib/validation";

// Plain GET form: filters live in the URL, work without JS, and are cacheable.
export default function Filters({ q, makes }: { q: CarQuery; makes: string[] }) {
  return (
    <form className="filters" method="get" action="/cars">
      <label>Tìm kiếm<input className="input" name="q" defaultValue={q.q} placeholder="VD: Camry" /></label>
      <label>Hãng
        <select className="input" name="make" defaultValue={q.make ?? ""}>
          <option value="">Tất cả</option>
          {makes.map((m) => <option key={m}>{m}</option>)}
        </select>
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
  );
}
