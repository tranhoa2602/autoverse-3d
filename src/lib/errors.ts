import { Prisma } from "@/generated/prisma/client";
import { fail } from "./http";

// Maps known Prisma errors to API errors; anything else is logged and hidden from the client.
export function handleDbError(err: unknown) {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") return fail(409, "CONFLICT", "Bản ghi đã tồn tại");
    if (err.code === "P2003") return fail(400, "INVALID_REFERENCE", "Liên kết không tồn tại");
    if (err.code === "P2025") return fail(404, "NOT_FOUND", "Không tìm thấy");
  }
  console.error(JSON.stringify({ level: "error", msg: "db_error", err: String(err) }));
  return fail(500, "INTERNAL", "Lỗi hệ thống");
}
