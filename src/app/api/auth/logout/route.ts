import { endSession, sameOrigin } from "@/lib/auth";
import { fail, json } from "@/lib/http";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail(403, "FORBIDDEN", "Yêu cầu không hợp lệ");
  await endSession();
  return json({ ok: true });
}
