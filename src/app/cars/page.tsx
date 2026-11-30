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
  const [{ items, nextCursor }, makes] = await Promise.all([listCars(q), listBrandNames()]);

  const next = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && v && k !== "cursor") next.set(k, v);
  if (nextCursor) next.set("cursor", nextCursor);

  return (
    <div className="container">
      <header className="page-head">
        <span className="eyebrow">Showroom</span>
        <h1>Tìm chiếc xe <span className="gradient-text">dành cho bạn</span></h1>
        <p className="muted">Mỗi mẫu xe đều xem được 3D 360° và đổi màu sơn.</p>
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
      {nextCursor && (
        <p style={{ textAlign: "center", marginTop: 40 }}>
          <Link className="btn" href={`/cars?${next}`}>Trang tiếp <span className="arrow">→</span></Link>
        </p>
      )}
    </div>
  );
}
