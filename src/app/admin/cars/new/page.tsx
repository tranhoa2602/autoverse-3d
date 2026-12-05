import Link from "next/link";
import CarForm from "@/components/admin/CarForm";
import { listBrandNames } from "@/lib/cars";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";

export default async function NewCarPage() {
  await requireStaff(["ADMIN"]);
  const [brands, dealers] = await Promise.all([listBrandNames(), db.dealer.findMany({ select: { id: true, name: true, city: true }, orderBy: { name: "asc" } })]);
  return (
    <>
      <header className="admin-head"><h1>Thêm xe</h1><Link href="/admin/cars" className="btn btn-sm">Về danh sách</Link></header>
      {dealers.length ? <CarForm brands={brands} dealers={dealers} />
        : <p className="muted">Cần tạo ít nhất một <Link href="/admin/dealers">đại lý</Link> trước khi thêm xe.</p>}
    </>
  );
}
