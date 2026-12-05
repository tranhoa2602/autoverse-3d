import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/staff";

export const metadata: Metadata = { title: "Quản trị", robots: { index: false, follow: false } };

// Staff-only area, Vietnamese only. Each page and action checks the role again (layouts are not a security boundary).
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const me = await requireStaff();
  return (
    <div className="container admin">
      <nav className="admin-nav" aria-label="Quản trị">
        <Link href="/admin/leads">Khách liên hệ</Link>
        {me.role === "ADMIN" && <><Link href="/admin/cars">Xe</Link><Link href="/admin/dealers">Đại lý</Link></>}
        <span className="muted admin-who">{me.name} · {me.role === "ADMIN" ? "Quản trị viên" : "Sale"}</span>
      </nav>
      {children}
    </div>
  );
}
