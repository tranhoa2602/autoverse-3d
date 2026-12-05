"use client";

import DashboardRoundedIcon from "@mui/icons-material/DashboardRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";

type Labels = { login: string; register: string; logout: string; account: string; myAccount: string };

// Logged out: "Đăng nhập" + "Đăng ký". Logged in: the customer's name, opening a menu in the locale picker's style.
export default function HeaderAuth({ customer, labels }: { customer: { name: string; email: string; staff?: boolean } | null; labels: Labels }) {
  const path = usePathname();
  const search = useSearchParams().toString();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDown); window.removeEventListener("keydown", onKey); };
  }, [open]);

  if (!customer) {
    // Come back to this page after signing in (the auth pages themselves send you home).
    const here = path + (search ? `?${search}` : "");
    const next = path === "/dang-nhap" || path === "/dang-ky" ? "" : `?next=${encodeURIComponent(here)}`;
    return (
      <div className="auth-actions">
        <Link href={`/dang-nhap${next}`} className="auth-btn" aria-label={labels.login}>
          <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} aria-hidden />
          <span>{labels.login}</span>
        </Link>
        <Link href={`/dang-ky${next}`} className="auth-btn auth-btn-primary">{labels.register}</Link>
      </div>
    );
  }

  async function logout() {
    setOpen(false);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => null);
    startTransition(() => router.refresh());
  }

  const first = customer.name.trim().split(/\s+/).at(-1) ?? customer.name; // Vietnamese given name comes last
  return (
    <div ref={wrapRef} className={`locale-picker account${open ? " is-open" : ""}`} data-pending={pending || undefined}>
      <button type="button" className="auth-btn" onClick={() => setOpen((v) => !v)} aria-haspopup="menu" aria-expanded={open}
        aria-label={`${labels.account}: ${customer.name}`}>
        <span className="account-initial" aria-hidden>{first.charAt(0).toUpperCase()}</span>
        <span>{first}</span>
        <KeyboardArrowDownRoundedIcon className="plate-caret" sx={{ fontSize: 16 }} aria-hidden />
      </button>
      {open && (
        <div className="plate-menu account-menu" role="menu" aria-label={labels.account}>
          <div className="plate-menu-head"><span>{labels.account}</span></div>
          <div className="account-who">
            <strong>{customer.name}</strong>
            <span className="muted">{customer.email}</span>
          </div>
          <Link href="/tai-khoan" role="menuitem" className="account-item" onClick={() => setOpen(false)}>
            <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} aria-hidden /> {labels.myAccount}
          </Link>
          {customer.staff && (
            <Link href="/admin" role="menuitem" className="account-item" onClick={() => setOpen(false)}>
              <DashboardRoundedIcon sx={{ fontSize: 18 }} aria-hidden /> Quản trị
            </Link>
          )}
          <button type="button" role="menuitem" className="account-item" onClick={logout}>
            <LogoutRoundedIcon sx={{ fontSize: 18 }} aria-hidden /> {labels.logout}
          </button>
        </div>
      )}
    </div>
  );
}
