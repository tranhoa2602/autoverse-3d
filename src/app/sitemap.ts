import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-dynamic"; // listings change; the DB is not reachable at build time

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const cars = await db.car.findMany({ where: { status: "PUBLISHED" }, select: { slug: true, updatedAt: true }, orderBy: { updatedAt: "desc" } });
  const pages = ["", "/cars", "/brands", "/dai-ly", "/chinh-sach", "/dieu-khoan"].map((p) => ({ url: `${SITE_URL}${p}` }));
  return [...pages, ...cars.map((c) => ({ url: `${SITE_URL}/cars/${c.slug}`, lastModified: c.updatedAt }))];
}
