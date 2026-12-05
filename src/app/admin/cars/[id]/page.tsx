import Link from "next/link";
import { notFound } from "next/navigation";
import CarForm from "@/components/admin/CarForm";
import { listBrandNames } from "@/lib/cars";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";

type Props = { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> };

export default async function EditCarPage({ params, searchParams }: Props) {
  await requireStaff(["ADMIN"]);
  const { id } = await params;
  const [car, brands] = await Promise.all([db.car.findUnique({ where: { id }, include: { dealer: { select: { name: true } } } }), listBrandNames()]);
  if (!car) notFound();
  return (
    <>
      <header className="admin-head">
        <h1>{car.make} {car.model} {car.year}</h1>
        <Link href="/admin/cars" className="btn btn-sm">Về danh sách</Link>
        {car.status !== "DRAFT" && <Link href={`/cars/${car.slug}`} className="btn btn-sm">Xem trang xe</Link>}
      </header>
      <p className="muted">Slug {car.slug}, đại lý {car.dealer.name}</p>
      {/* priceVnd is a BigInt, which cannot cross into a client component. */}
      <CarForm car={{ ...car, priceVnd: car.priceVnd.toString() }} brands={brands} dealers={[]} justCreated={(await searchParams).saved === "1"} />
    </>
  );
}
