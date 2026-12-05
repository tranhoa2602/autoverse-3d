import { hashPassword, sameOrigin, startSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { handleDbError } from "@/lib/errors";
import { clientIp, fail, invalid, json, rateLimit, readJson } from "@/lib/http";
import { registerSchema } from "@/lib/validation";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "FORBIDDEN", "Yêu cầu không hợp lệ");
  if (!rateLimit(`register:${clientIp(req)}`, 5, 60 * 60_000) || !rateLimit("register:all", 30))
    return fail(429, "RATE_LIMITED", "Bạn tạo tài khoản quá nhanh, thử lại sau");
  const parsed = registerSchema.safeParse(await readJson(req, 4_000));
  if (!parsed.success) return invalid(parsed.error);
  const { password, consent: _consent, ...data } = parsed.data;
  try {
    if (await db.customer.findUnique({ where: { email: data.email }, select: { id: true } }))
      return fail(409, "EMAIL_TAKEN", "Email này đã có tài khoản", { email: ["Email này đã có tài khoản, hãy đăng nhập"] });
    const customer = await db.customer.create({ data: { ...data, passwordHash: await hashPassword(password) }, select: { id: true, name: true } });
    await startSession(customer.id);
    return json({ name: customer.name }, { status: 201 });
  } catch (err) {
    return handleDbError(err); // P2002: two sign-ups with one email at once
  }
}
