import { cookies } from "next/headers";
import { findProvince, PROVINCE_COOKIE } from "./provinces";

// Server-only: the province the visitor picked on the plate (cookie), TP.HCM until they pick one.
export async function currentProvince() {
  return findProvince((await cookies()).get(PROVINCE_COOKIE)?.value);
}
