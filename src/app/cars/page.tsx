import type { Metadata } from "next";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import Filters from "@/components/Filters";
import Reveal from "@/components/motion/Reveal";
import { listBrandNames, listCars } from "@/lib/cars";
import { carQuerySchema } from "@/lib/validation";

export const metadata: Metadata = { title: "Danh sách xe" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CarsPage({ searchParams }: { searchParams: SP }) {
  const raw = await searchParams;
  const parsed = carQuerySchema.safeParse(raw);
  const q = parsed.success ? parsed.data : carQuerySchema.parse({});
  const [{ items, total, nextCursor, prevCursor }, makes] = await Promise.all([listCars(q), listBrandNames()]);

  // Keep the active filters, swap only the paging param.
  const pageHref = (key: "cursor" | "before", id: string) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && v && k !== "cursor" && k !== "before") p.set(k, v);
    p.set(key, id);
    return `/cars?${p}`;
  };

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Showroom</span>
        <h1>Tìm chiếc xe <span className="gradient-text">dành cho bạn</span></h1>
        <p className="muted"><strong className="count">{total.toLocaleString("vi-VN")}</strong> xe phù hợp · xe có nhãn “Xem 3D” xoay được 360° với mô hình thật.</p>
      </header>
      <Filters q={q} makes={makes} />
      {items.length ? (
        // key resets the reveal animation when filters change
        <Reveal key={JSON.stringify(q)} className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</Reveal>
      ) : (
        <div className="empty">
          <h2>Không tìm thấy xe phù hợp</h2>
          <p className="muted">Thử nới khoảng giá hoặc bỏ bớt bộ lọc.</p>
          <Link href="/cars" className="btn">Xoá bộ lọc</Link>
        </div>
      )}
      {(prevCursor || nextCursor) && (
        <nav className="pager" aria-label="Phân trang">
          {prevCursor
            ? <Link className="btn" href={pageHref("before", prevCursor)} rel="prev"><span className="arrow back">←</span> Trang trước</Link>
            : <span className="btn" aria-disabled="true">← Trang trước</span>}
          {nextCursor
            ? <Link className="btn btn-primary" href={pageHref("cursor", nextCursor)} rel="next">Trang tiếp <span className="arrow">→</span></Link>
            : <span className="btn" aria-disabled="true">Trang tiếp →</span>}
        </nav>
      )}
    </div>
  );
}
