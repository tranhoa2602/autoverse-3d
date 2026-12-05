import { notFound, redirect } from "next/navigation";
import { currentCustomer } from "./auth";
import type { Role } from "./validation";

// Gate for /admin pages and every admin Server Action (actions are public endpoints, so each one calls this).
// Signed out: go sign in. Signed in without the role: 404, so /admin does not advertise itself.
export async function requireStaff(roles: Role[] = ["SALES", "ADMIN"]) {
  const me = await currentCustomer();
  if (!me) redirect("/dang-nhap?next=/admin");
  if (!roles.includes(me.role)) notFound();
  return me;
}
