"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { Prisma } from "@/generated/prisma/client";
import { CLEARABLE, carFromForm, dealerFromForm, type FormState } from "@/lib/admin-forms";
import { createCar, updateCar } from "@/lib/cars";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/staff";
import { saveModel } from "@/lib/uploads";
import { CAR_STATUSES, LEAD_STATUSES, carCreateSchema, carUpdateSchema, dealerSchema } from "@/lib/validation";
import { z } from "zod";

// Every action re-checks the role: a Server Action is a public POST endpoint, whatever page rendered it.

const id = z.string().min(1).max(40);
const dbError = (err: unknown): FormState => {
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") return { error: "Slug đã được dùng", fields: { slug: ["Slug đã được dùng"] } };
    if (err.code === "P2003") return { error: "Liên kết không hợp lệ: đại lý không tồn tại, hoặc còn xe gắn với đại lý" };
    if (err.code === "P2025") return { error: "Không tìm thấy bản ghi" };
  }
  console.error(JSON.stringify({ level: "error", msg: "admin_db_error", err: String(err) }));
  return { error: "Lỗi hệ thống, thử lại" };
};

export async function setLeadStatus(fd: FormData) {
  await requireStaff();
  const p = z.object({ id, status: z.enum(LEAD_STATUSES) }).safeParse(Object.fromEntries(fd));
  if (!p.success) return;
  await db.lead.update({ where: { id: p.data.id }, data: { status: p.data.status } }).catch(() => null);
  revalidatePath("/admin/leads");
}

export async function setCarStatus(fd: FormData) {
  await requireStaff(["ADMIN"]);
  const p = z.object({ id, status: z.enum(CAR_STATUSES) }).safeParse(Object.fromEntries(fd));
  if (!p.success) return;
  await db.car.update({ where: { id: p.data.id }, data: { status: p.data.status } }).catch(() => null);
  revalidatePath("/admin/cars");
}

// Create when there is no id, else update. An uploaded .glb replaces the model URL field.
export async function saveCar(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireStaff(["ADMIN"]);
  const carId = fd.get("id");
  const input: Record<string, unknown> = carFromForm(fd);
  const isNew = typeof carId !== "string" || !carId;
  if (isNew) Object.assign(input, { slug: fd.get("slug"), dealerId: fd.get("dealerId") });
  const parsed = (isNew ? carCreateSchema : carUpdateSchema).safeParse(input);
  if (!parsed.success) return { error: "Kiểm tra lại các ô báo lỗi", fields: z.flattenError(parsed.error).fieldErrors };

  const file = fd.get("modelFile");
  let modelUrl = parsed.data.modelUrl;
  if (file instanceof File && file.size > 0) {
    const slug = isNew ? (parsed.data as { slug: string }).slug : String(fd.get("currentSlug") ?? "car");
    const saved = await saveModel(file, slug);
    if ("error" in saved) return { error: saved.error, fields: { modelFile: [saved.error] } };
    modelUrl = saved.url;
  }

  let newId: string | undefined;
  try {
    if (isNew) {
      const car = await createCar({ ...(parsed.data as z.infer<typeof carCreateSchema>), modelUrl });
      if (!car) return { error: "Hãng xe không có trong danh mục", fields: { make: ["Không có trong danh mục"] } };
      newId = car.id;
    } else {
      // A blank optional field on the edit form means "remove it".
      const clear = Object.fromEntries(CLEARABLE.map((k) => [k, (parsed.data as Record<string, string | undefined>)[k] ?? null]));
      const car = await updateCar({ id: carId as string }, { ...parsed.data, ...clear, modelUrl: modelUrl ?? null });
      if (!car) return { error: "Hãng xe không có trong danh mục", fields: { make: ["Không có trong danh mục"] } };
    }
  } catch (err) {
    return dbError(err);
  }
  revalidatePath("/admin/cars");
  if (newId) redirect(`/admin/cars/${newId}?saved=1`);
  return { saved: true };
}

export async function saveDealer(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireStaff(["ADMIN"]);
  const parsed = dealerSchema.safeParse(dealerFromForm(fd));
  if (!parsed.success) return { error: "Kiểm tra lại các ô báo lỗi", fields: z.flattenError(parsed.error).fieldErrors };
  const dealerId = fd.get("id");
  try {
    if (typeof dealerId === "string" && dealerId) await db.dealer.update({ where: { id: dealerId }, data: parsed.data });
    else await db.dealer.create({ data: parsed.data });
  } catch (err) {
    return dbError(err);
  }
  revalidatePath("/admin/dealers");
  return { saved: true };
}

// onDelete: Restrict on Car.dealer, so a dealer with cars cannot be removed (P2003).
export async function deleteDealer(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireStaff(["ADMIN"]);
  const p = id.safeParse(fd.get("id"));
  if (!p.success) return { error: "Thiếu mã đại lý" };
  try {
    await db.dealer.delete({ where: { id: p.data } });
  } catch (err) {
    return dbError(err);
  }
  revalidatePath("/admin/dealers");
  redirect("/admin/dealers");
}
