import type { Metadata } from "next";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import Filters from "@/components/Filters";
import { listBrandNames, listCars } from "@/lib/cars";
import { carQuerySchema } from "@/lib/validation";

export const metadata: Metadata = { title: "Danh sách xe" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CarsPage({ searchParams }: { searchParams: SP }) {
  const raw = { ...(await searchParams) };
  // Without JS the price select arrives as "min-max"; with JS Filters already sends minPrice/maxPrice.
  if (typeof raw.price === "string") {
    const [min, max] = raw.price.split("-");
    raw.minPrice ??= min || undefined;
    raw.maxPrice ??= max || undefined;
    delete raw.price;
  }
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
        <h1>Xe đang bán</h1>
        <p className="muted">Xe có dấu 360° xoay được bằng mô hình 3D thật. Giá lọc theo giá niêm yết, thẻ xe hiện giá lăn bánh tại tỉnh bạn.</p>
      </header>
      <Filters q={q} makes={makes} total={total} />
      {items.length ? (
        <div className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</div>
      ) : (
        <div className="empty">
          <h2>Không có xe khớp bộ lọc này</h2>
          <p className="muted">Nới khoảng giá hoặc bỏ bớt bộ lọc để xem thêm xe.</p>
          <Link href="/cars" className="btn">Xoá bộ lọc</Link>
        </div>
      )}
      {(prevCursor || nextCursor) && (
        <nav className="pager" aria-label="Phân trang">
          {prevCursor
            ? <Link className="btn" href={pageHref("before", prevCursor)} rel="prev">Trang trước</Link>
            : <span className="btn" aria-disabled="true">Trang trước</span>}
          {nextCursor
            ? <Link className="btn btn-primary" href={pageHref("cursor", nextCursor)} rel="next">Trang tiếp</Link>
            : <span className="btn" aria-disabled="true">Trang tiếp</span>}
        </nav>
      )}
    </div>
  );
}
