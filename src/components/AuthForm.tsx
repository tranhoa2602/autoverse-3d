"use client";

import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Errors = Record<string, string[] | undefined>;

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);
  const register = mode === "register";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setErrors({});
    setMessage("");
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (res.ok) {
        router.replace(next);
        router.refresh(); // header picks up the new session
        return;
      }
      const body = await res.json().catch(() => null);
      setErrors(body?.error?.details ?? {});
      setMessage(body?.error?.details ? "" : (body?.error?.message ?? "Không gửi được, thử lại"));
    } catch {
      setMessage("Mất kết nối, vui lòng thử lại");
    }
    setSending(false);
  }

  const err = (k: string) => errors[k]?.[0] && <span className="error" id={`${k}-err`}>{errors[k]![0]}</span>;
  const aria = (k: string) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});
  const q = next !== "/" ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <form className="form auth-form" onSubmit={onSubmit} noValidate>
      {register && (
        <label><span className="auth-label">Họ tên</span><input className="input" name="name" required autoComplete="name" {...aria("name")} />{err("name")}</label>
      )}
      <label><span className="auth-label">Email</span><input className="input" name="email" type="email" required autoComplete="email" inputMode="email" {...aria("email")} />{err("email")}</label>
      {register && (
        <label><span className="auth-label">Số điện thoại</span>
          <input className="input" name="phone" type="tel" autoComplete="tel" {...aria("phone")} />{err("phone")}</label>
      )}
      <label><span className="auth-label">Mật khẩu</span>
        <span className="pw-field">
          <input className="input" name="password" type={show ? "text" : "password"} required minLength={register ? 8 : undefined}
            autoComplete={register ? "new-password" : "current-password"} {...aria("password")} />
          <button type="button" className="pw-toggle" onClick={() => setShow((v) => !v)} aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"} aria-pressed={show}>
            {show ? <VisibilityOffRoundedIcon sx={{ fontSize: 20 }} aria-hidden /> : <VisibilityRoundedIcon sx={{ fontSize: 20 }} aria-hidden />}
          </button>
        </span>
        {register && !errors.password && <span className="muted hint">Tối thiểu 8 ký tự</span>}
        {err("password")}
      </label>
      {message && <p className="error" role="alert">{message}</p>}
      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? "Đang gửi…" : register ? "Tạo tài khoản" : "Đăng nhập"}
      </button>
      <p className="muted auth-switch">
        {register ? "Đã có tài khoản? " : "Chưa có tài khoản? "}
        <Link href={`${register ? "/dang-nhap" : "/dang-ky"}${q}`}>{register ? "Đăng nhập" : "Tạo tài khoản"}</Link>
      </p>
    </form>
  );
}
