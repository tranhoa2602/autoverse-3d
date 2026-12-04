import { dummyHash, sameOrigin, startSession, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { handleDbError } from "@/lib/errors";
import { clientIp, fail, invalid, json, rateLimit, readJson } from "@/lib/http";
import { loginSchema } from "@/lib/validation";

const WINDOW = 15 * 60_000;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "FORBIDDEN", "Yêu cầu không hợp lệ");
  const parsed = loginSchema.safeParse(await readJson(req, 4_000));
  if (!parsed.success) return invalid(parsed.error);
  const { email, password } = parsed.data;
  // Per IP, per account (slow guessing from many IPs) and overall.
  if (!rateLimit(`login:${clientIp(req)}`, 10, WINDOW) || !rateLimit(`login:${email}`, 10, WINDOW) || !rateLimit("login:all", 120))
    return fail(429, "RATE_LIMITED", "Đăng nhập sai quá nhiều lần, thử lại sau 15 phút");
  try {
    const customer = await db.customer.findUnique({ where: { email }, select: { id: true, name: true, passwordHash: true } });
    const ok = await verifyPassword(password, customer?.passwordHash ?? (await dummyHash()));
    // One message for both cases, so the form cannot be used to find out who has an account.
    if (!customer || !ok) return fail(401, "BAD_CREDENTIALS", "Email hoặc mật khẩu không đúng");
    await startSession(customer.id);
    return json({ name: customer.name });
  } catch (err) {
    return handleDbError(err);
  }
}
