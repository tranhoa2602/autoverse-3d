import Link from "next/link";
import type { Prisma } from "@/generated/prisma/client";
import AutoSubmitSelect from "@/components/admin/AutoSubmitSelect";
import { db } from "@/lib/db";
import { formatVnd } from "@/lib/format";
import { requireStaff } from "@/lib/staff";
import { CAR_STATUSES } from "@/lib/validation";
import { setCarStatus } from "../actions";

const STATUS: Record<string, string> = { DRAFT: "Nháp", PUBLISHED: "Đang bán", SOLD: "Đã bán" };
const PAGE = 30;
type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function AdminCarsPage({ searchParams }: { searchParams: SP }) {
  await requireStaff(["ADMIN"]);
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const status = CAR_STATUSES.find((s) => s === sp.status);
  const cursor = typeof sp.cursor === "string" ? sp.cursor.slice(0, 40) : undefined;
  const where: Prisma.CarWhereInput = {
    status,
    ...(q ? { OR: [{ make: { contains: q, mode: "insensitive" } }, { model: { contains: q, mode: "insensitive" } }, { slug: { contains: q.toLowerCase() } }] } : {}),
  };
  const rows = await db.car.findMany({
    where, orderBy: [{ updatedAt: "desc" }, { id: "desc" }], take: PAGE + 1, ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
    select: { id: true, slug: true, make: true, model: true, year: true, priceVnd: true, condition: true, status: true, modelUrl: true, dealer: { select: { name: true } } },
  });
  const items = rows.slice(0, PAGE);
  const next = rows.length > PAGE ? items.at(-1)!.id : null;
  const keep = new URLSearchParams({ ...(q && { q }), ...(status && { status }) });

  return (
    <>
      <header className="admin-head">
        <h1>Xe</h1>
        <Link className="btn btn-primary btn-sm" href="/admin/cars/new">Thêm xe</Link>
      </header>
      <form className="admin-filter" action="/admin/cars">
        <input className="input" type="search" name="q" defaultValue={q} placeholder="Tìm theo hãng, mẫu xe hoặc slug" aria-label="Tìm xe" />
        <select className="input" name="status" defaultValue={status ?? ""} aria-label="Trạng thái">
          <option value="">Mọi trạng thái</option>
          {CAR_STATUSES.map((s) => <option key={s} value={s}>{STATUS[s]}</option>)}
        </select>
        <button className="btn btn-sm">Lọc</button>
      </form>
      {items.length ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Xe</th><th>Giá niêm yết</th><th>Tình trạng</th><th>Đại lý</th><th>3D</th><th>Trạng thái</th></tr></thead>
            <tbody>
              {items.map((c) => (
                <tr key={c.id}>
                  <td><Link href={`/admin/cars/${c.id}`}><strong>{c.make} {c.model}</strong></Link> {c.year}<br /><span className="muted">{c.slug}</span></td>
                  <td>{formatVnd(c.priceVnd)}</td>
                  <td>{c.condition === "NEW" ? "Mới" : "Đã dùng"}</td>
                  <td>{c.dealer.name}</td>
                  <td>{c.modelUrl ? "Có" : <span className="muted">Không</span>}</td>
                  <td>
                    <form action={setCarStatus}>
                      <input type="hidden" name="id" value={c.id} />
                      <AutoSubmitSelect name="status" value={c.status} label={`Trạng thái ${c.make} ${c.model}`} options={CAR_STATUSES.map((s) => [s, STATUS[s]])} />
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="muted admin-empty">Không có xe nào khớp.</p>}
      <nav className="pager" aria-label="Phân trang">
        {cursor && <Link className="btn btn-sm" href={`/admin/cars?${keep}`}>Về trang đầu</Link>}
        {next && <Link className="btn btn-sm btn-primary" href={`/admin/cars?${new URLSearchParams({ ...Object.fromEntries(keep), cursor: next })}`}>Trang sau</Link>}
      </nav>
    </>
  );
}
