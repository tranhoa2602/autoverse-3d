import { db } from "@/lib/db";
import { brandExists, listCars } from "@/lib/cars";
import { handleDbError } from "@/lib/errors";
import { fail, invalid, isAdmin, json, PUBLIC_CACHE, readJson } from "@/lib/http";
import { carCreateSchema, carQuerySchema } from "@/lib/validation";

export async function GET(req: Request) {
  const parsed = carQuerySchema.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return invalid(parsed.error);
  try {
    return json(await listCars(parsed.data), { headers: { "Cache-Control": PUBLIC_CACHE } });
  } catch (err) {
    return handleDbError(err);
  }
}

export async function POST(req: Request) {
  if (!isAdmin(req)) return fail(401, "UNAUTHORIZED", "Cần quyền admin");
  const parsed = carCreateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  try {
    if (!(await brandExists(parsed.data.make))) return fail(400, "UNKNOWN_BRAND", "Hãng xe không có trong danh mục");
    const car = await db.car.create({ data: { ...parsed.data, priceVnd: BigInt(parsed.data.priceVnd) } });
    return json(car, { status: 201 });
  } catch (err) {
    return handleDbError(err);
  }
}
