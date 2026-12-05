import Link from "next/link";
import AutoSubmitSelect from "@/components/admin/AutoSubmitSelect";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";
import { leadQuerySchema, LEAD_STATUSES } from "@/lib/validation";
import { setLeadStatus } from "../actions";

const STATUS: Record<(typeof LEAD_STATUSES)[number], string> = { NEW: "Mới", CONTACTED: "Đã liên hệ", CLOSED: "Đã chốt / đóng" };
const when = (d: Date) => d.toLocaleString("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", dateStyle: "short", timeStyle: "short" });

type SP = Promise<Record<string, string | string[] | undefined>>;

export default async function LeadsPage({ searchParams }: { searchParams: SP }) {
  await requireStaff();
  const parsed = leadQuerySchema.safeParse(await searchParams);
  const { status, cursor, limit } = parsed.success ? parsed.data : leadQuerySchema.parse({});
  const [rows, counts] = await Promise.all([
    db.lead.findMany({
      where: { status },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      include: { car: { select: { slug: true, make: true, model: true, year: true } } },
    }),
    db.lead.groupBy({ by: ["status"], _count: { _all: true } }),
  ]);
  const items = rows.slice(0, limit);
  const next = rows.length > limit ? items.at(-1)!.id : null;
  const count = (s?: string) => counts.filter((c) => !s || c.status === s).reduce((n, c) => n + c._count._all, 0);
  const tab = (s?: string) => (s ? `/admin/leads?status=${s}` : "/admin/leads");

  return (
    <>
      <header className="admin-head"><h1>Khách liên hệ</h1></header>
      <nav className="admin-tabs" aria-label="Lọc theo trạng thái">
        {[undefined, ...LEAD_STATUSES].map((s) => (
          <Link key={s ?? "all"} href={tab(s)} aria-current={status === s ? "page" : undefined}>
            {s ? STATUS[s] : "Tất cả"} <span className="muted">{count(s)}</span>
          </Link>
        ))}
      </nav>
      {items.length ? (
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead><tr><th>Gửi lúc</th><th>Khách</th><th>Yêu cầu</th><th>Xe</th><th>Lời nhắn</th><th>Trạng thái</th></tr></thead>
            <tbody>
              {items.map((l) => (
                <tr key={l.id}>
                  <td>{when(l.createdAt)}</td>
                  <td><strong>{l.name}</strong><br /><a href={`tel:${l.phone}`}>{l.phone}</a>{l.email && <><br /><a href={`mailto:${l.email}`}>{l.email}</a></>}</td>
                  <td>{l.type === "TEST_DRIVE" ? "Lái thử" : "Liên hệ"}{l.preferredAt && <><br /><span className="muted">hẹn {when(l.preferredAt)}</span></>}</td>
                  <td><Link href={`/cars/${l.car.slug}`}>{l.car.make} {l.car.model} {l.car.year}</Link></td>
                  <td className="admin-msg">{l.message}</td>
                  <td>
                    <form action={setLeadStatus}>
                      <input type="hidden" name="id" value={l.id} />
                      <AutoSubmitSelect name="status" value={l.status} label={`Trạng thái của ${l.name}`} options={LEAD_STATUSES.map((s) => [s, STATUS[s]])} />
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : <p className="muted admin-empty">Chưa có khách nào ở mục này.</p>}
      <nav className="pager" aria-label="Phân trang">
        {cursor && <Link className="btn btn-sm" href={tab(status)}>Về trang đầu</Link>}
        {next && <Link className="btn btn-sm btn-primary" href={`${tab(status)}${status ? "&" : "?"}cursor=${next}`}>Trang sau</Link>}
      </nav>
    </>
  );
}
