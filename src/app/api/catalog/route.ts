import { getCatalog } from "@/lib/cars";
import { handleDbError } from "@/lib/errors";
import { json } from "@/lib/http";

// Changes only when listings are added or sold, so a 5-minute CDN cache is plenty.
export async function GET() {
  try {
    return json(await getCatalog(), { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" } });
  } catch (err) {
    return handleDbError(err);
  }
}
