import Link from "next/link";
import CarCard from "@/components/CarCard";
import CarViewer from "@/components/CarViewer";
import { listCars } from "@/lib/cars";

// shortcut: renders per request (DB needed at runtime, not build); at scale enable cacheComponents + "use cache".
export const dynamic = "force-dynamic";

export default async function Home() {
  const { items } = await listCars({ limit: 6 });
  return (
    <>
      <section className="hero">
        <div>
          <h1>Chọn xe như đang ở showroom.</h1>
          <p className="muted">Xoay 360°, đổi màu sơn, đặt lịch lái thử — tất cả trên trình duyệt.</p>
          <Link href="/cars" className="btn btn-primary">Xem tất cả xe</Link>
        </div>
        <CarViewer colors={["#e8b04b", "#c0c0c0", "#1f3a93", "#b3121b"]} />
      </section>
      <h2>Xe mới đăng</h2>
      {items.length ? (
        <div className="grid">{items.map((c) => <CarCard key={c.id} car={c} />)}</div>
      ) : (
        <p className="muted">Chưa có xe nào.</p>
      )}
    </>
  );
}
