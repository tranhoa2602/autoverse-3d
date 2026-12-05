"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { currentCustomer, endOtherSessions, hashPassword, verifyPassword } from "@/lib/auth";
import { db } from "@/lib/db";
import { rateLimit } from "@/lib/http";
import { passwordSchema, profileSchema } from "@/lib/validation";

// Field names map to t.errors.fields on the client; codes to t.acct / t.errors.
export type AcctState = { fields?: string[]; code?: "WRONG_PASSWORD" | "RATE_LIMITED" | "UNAUTHORIZED" | "ERROR"; saved?: boolean };
const fieldsOf = (e: z.ZodError) => Object.keys(z.flattenError(e).fieldErrors);

export async function updateProfile(_prev: AcctState, fd: FormData): Promise<AcctState> {
  const me = await currentCustomer();
  if (!me) return { code: "UNAUTHORIZED" };
  const parsed = profileSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: fieldsOf(parsed.error) };
  await db.customer.update({ where: { id: me.id }, data: { name: parsed.data.name, phone: parsed.data.phone ?? null } });
  revalidatePath("/", "layout"); // header shows the name
  return { saved: true };
}

export async function changePassword(_prev: AcctState, fd: FormData): Promise<AcctState> {
  const me = await currentCustomer();
  if (!me) return { code: "UNAUTHORIZED" };
  const parsed = passwordSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { fields: fieldsOf(parsed.error).map((k) => (k === "current" ? "password" : k)) };
  // Same budget as sign-in: a stolen session cannot be used to brute-force the current password.
  if (!rateLimit(`pwchange:${me.id}`, 5, 15 * 60_000)) return { code: "RATE_LIMITED" };
  const { passwordHash } = await db.customer.findUniqueOrThrow({ where: { id: me.id }, select: { passwordHash: true } });
  // Google-only accounts have no password yet and may set one.
  if (passwordHash && !(parsed.data.current && (await verifyPassword(parsed.data.current, passwordHash)))) return { code: "WRONG_PASSWORD" };
  await db.customer.update({ where: { id: me.id }, data: { passwordHash: await hashPassword(parsed.data.password) } });
  await endOtherSessions(me.id);
  revalidatePath("/tai-khoan");
  return { saved: true };
}

// Returns the new state, or null when signed out (the button then sends the visitor to sign in).
export async function toggleFavorite(carId: string): Promise<boolean | null> {
  const me = await currentCustomer();
  if (!me) return null;
  const id = z.string().min(1).max(40).parse(carId);
  const key = { customerId_carId: { customerId: me.id, carId: id } };
  if (await db.favorite.findUnique({ where: key })) {
    await db.favorite.delete({ where: key }).catch(() => null);
    revalidatePath("/tai-khoan");
    return false;
  }
  // Only cars a visitor can see may be saved; a race with another tab is a harmless duplicate (P2002).
  const car = await db.car.findFirst({ where: { id, status: { in: ["PUBLISHED", "SOLD"] } }, select: { id: true } });
  if (!car) return false;
  await db.favorite.create({ data: { customerId: me.id, carId: id } }).catch(() => null);
  revalidatePath("/tai-khoan");
  return true;
}
