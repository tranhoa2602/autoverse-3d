import { getCar, updateCar } from "@/lib/cars";
import { handleDbError } from "@/lib/errors";
import { fail, invalid, isAdmin, json, PUBLIC_CACHE, readJson } from "@/lib/http";
import { carUpdateSchema } from "@/lib/validation";

type Ctx = { params: Promise<{ slug: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { slug } = await params;
  try {
    const car = await getCar(slug);
    if (!car) return fail(404, "NOT_FOUND", "Không tìm thấy xe");
    return json(car, { headers: { "Cache-Control": PUBLIC_CACHE } });
  } catch (err) {
    return handleDbError(err);
  }
}

export async function PATCH(req: Request, { params }: Ctx) {
  if (!isAdmin(req)) return fail(401, "UNAUTHORIZED", "Cần quyền admin");
  const { slug } = await params;
  const parsed = carUpdateSchema.safeParse(await readJson(req));
  if (!parsed.success) return invalid(parsed.error);
  try {
    const car = await updateCar({ slug }, parsed.data);
    if (!car) return fail(400, "UNKNOWN_BRAND", "Hãng xe không có trong danh mục");
    return json(car);
  } catch (err) {
    return handleDbError(err);
  }
}
