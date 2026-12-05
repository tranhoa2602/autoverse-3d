import Link from "next/link";
import DealerForm from "@/components/admin/DealerForm";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";

export default async function DealersPage() {
  await requireStaff(["ADMIN"]);
  const dealers = await db.dealer.findMany({ orderBy: { name: "asc" }, include: { _count: { select: { cars: true } } } });
  return (
    <>
      <header className="admin-head"><h1>Đại lý</h1></header>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead><tr><th>Đại lý</th><th>Tỉnh, thành</th><th>Liên hệ</th><th>Số xe</th></tr></thead>
          <tbody>
            {dealers.map((d) => (
              <tr key={d.id}>
                <td><Link href={`/admin/dealers/${d.id}`}><strong>{d.name}</strong></Link><br /><span className="muted">{d.slug}</span></td>
                <td>{d.city}</td>
                <td>{d.phone}<br /><span className="muted">{d.email}</span></td>
                <td>{d._count.cars}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="admin-sub">Thêm đại lý</h2>
      <DealerForm />
    </>
  );
}
