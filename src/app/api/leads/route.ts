import { currentCustomer } from "@/lib/auth";
import { db } from "@/lib/db";
import { handleDbError } from "@/lib/errors";
import { clientIp, fail, invalid, isAdmin, json, rateLimit, readJson } from "@/lib/http";
import { leadCreateSchema, leadQuerySchema } from "@/lib/validation";

export async function POST(req: Request) {
  // lead:all caps spam sent with forged X-Forwarded-For values.
  if (!rateLimit(`lead:${clientIp(req)}`) || !rateLimit("lead:all", 60)) return fail(429, "RATE_LIMITED", "Bạn gửi quá nhanh, thử lại sau 1 phút");
  const parsed = leadCreateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  const { consent: _consent, ...data } = parsed.data;
  try {
    const car = await db.car.findUnique({ where: { id: data.carId }, select: { status: true } });
    if (!car || car.status !== "PUBLISHED") return fail(404, "NOT_FOUND", "Xe không còn nhận liên hệ");
    // Signed in: the request also shows up in the customer's /tai-khoan history.
    const lead = await db.lead.create({ data: { ...data, customerId: (await currentCustomer())?.id }, select: { id: true, createdAt: true } });
    return json(lead, { status: 201 });
  } catch (err) {
    return handleDbError(err);
  }
}

export async function GET(req: Request) {
  if (!isAdmin(req)) return fail(401, "UNAUTHORIZED", "Cần quyền admin");
  const parsed = leadQuerySchema.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return invalid(parsed.error);
  const { status, cursor, limit } = parsed.data;
  try {
    const rows = await db.lead.findMany({
      where: { status },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      include: { car: { select: { slug: true, make: true, model: true } } },
    });
    const hasMore = rows.length > limit;
    const items = hasMore ? rows.slice(0, limit) : rows;
    return json({ items, nextCursor: hasMore ? items[items.length - 1].id : null });
  } catch (err) {
    return handleDbError(err);
  }
}
