import Link from "next/link";
import { notFound } from "next/navigation";
import DealerForm from "@/components/admin/DealerForm";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";

export default async function EditDealerPage({ params }: { params: Promise<{ id: string }> }) {
  await requireStaff(["ADMIN"]);
  const dealer = await db.dealer.findUnique({ where: { id: (await params).id }, include: { _count: { select: { cars: true } } } });
  if (!dealer) notFound();
  return (
    <>
      <header className="admin-head"><h1>{dealer.name}</h1><Link href="/admin/dealers" className="btn btn-sm">Về danh sách</Link></header>
      <DealerForm dealer={dealer} carCount={dealer._count.cars} />
    </>
  );
}
