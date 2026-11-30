import type { Metadata } from "next";
import Link from "next/link";
import CarCard from "@/components/CarCard";
import Filters from "@/components/Filters";
import { listCars, listMakes } from "@/lib/cars";
import { carQuerySchema } from "@/lib/validation";

export const metadata: Metadata = { title: "Danh sách xe" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function CarsPage({ searchParams }: { searchParams: SP }) {
  const raw = await searchParams;
  const parsed = carQuerySchema.safeParse(raw);
  const q = parsed.success ? parsed.data : carQuerySchema.parse({});
  const [{ items, nextCursor }, makes] = await Promise.all([listCars(q), listMakes()]);

  const next = new URLSearchParams();
  for (const [k, v] of Object.entries(raw)) if (typeof v === "string" && v && k !== "cursor") next.set(k, v);
  if (nextCursor) next.set("cursor", nextCursor);

  return (
    <>
      <h1>Danh sách xe</h1>
      <Filters q={q} makes={makes} />
      {items.length ? (
        <div className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</div>
      ) : (
        <p className="muted">Không tìm thấy xe phù hợp. <Link href="/cars">Xoá bộ lọc</Link></p>
      )}
      {nextCursor && (
        <p style={{ textAlign: "center", marginTop: 24 }}>
          <Link className="btn" href={`/cars?${next}`}>Trang tiếp</Link>
        </p>
      )}
    </>
  );
}
