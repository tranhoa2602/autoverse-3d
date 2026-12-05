"use client";

import VisibilityOffRoundedIcon from "@mui/icons-material/VisibilityOffRounded";
import VisibilityRoundedIcon from "@mui/icons-material/VisibilityRounded";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { fieldErrorText, formErrorText, readApiError, type ApiError } from "@/lib/i18n-ui";
import ConsentCheck from "./ConsentCheck";
import { useDict } from "./LocaleProvider";

export default function AuthForm({ mode, next }: { mode: "login" | "register"; next: string }) {
  const router = useRouter();
  const [sending, setSending] = useState(false);
  const t = useDict();
  const a = t.auth;
  const [apiErr, setApiErr] = useState<ApiError>(null);
  const [offline, setOffline] = useState(false);
  const [show, setShow] = useState(false);
  const register = mode === "register";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSending(true);
    setApiErr(null);
    setOffline(false);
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
      setApiErr(readApiError(body));
    } catch {
      setOffline(true);
    }
    setSending(false);
  }

  const err = (k: string) => { const m = fieldErrorText(t, apiErr, k); return m && <span className="error" id={`${k}-err`}>{m}</span>; };
  const aria = (k: string) => (fieldErrorText(t, apiErr, k) ? { "aria-invalid": true, "aria-describedby": `${k}-err` } : {});
  const message = offline ? t.errors.network : formErrorText(t, apiErr);
  const q = next !== "/" ? `?next=${encodeURIComponent(next)}` : "";

  return (
    <form className="form auth-form" onSubmit={onSubmit} noValidate>
      {register && (
        <label htmlFor="auth-name"><span className="auth-label">{a.name}</span><input className="input" name="name" id="auth-name" required autoComplete="name" {...aria("name")} />{err("name")}</label>
      )}
      <label htmlFor="auth-email"><span className="auth-label">{a.email}</span><input className="input" name="email" id="auth-email" type="email" required autoComplete="email" inputMode="email" {...aria("email")} />{err("email")}</label>
      {register && (
        <label htmlFor="auth-phone"><span className="auth-label">{a.phone}</span>
          <input className="input" name="phone" id="auth-phone" type="tel" autoComplete="tel" {...aria("phone")} />{err("phone")}</label>
      )}
      <label htmlFor="auth-password"><span className="auth-label">{a.password}</span>
        <span className="pw-field">
          <input className="input" name="password" id="auth-password" type={show ? "text" : "password"} required minLength={register ? 8 : undefined}
            autoComplete={register ? "new-password" : "current-password"} {...aria("password")} />
          <button type="button" className="pw-toggle" onClick={() => setShow((v) => !v)} aria-label={show ? a.hide : a.show} aria-pressed={show}>
            {show ? <VisibilityOffRoundedIcon sx={{ fontSize: 20 }} aria-hidden /> : <VisibilityRoundedIcon sx={{ fontSize: 20 }} aria-hidden />}
          </button>
        </span>
        {register && !fieldErrorText(t, apiErr, "password") && <span className="muted hint">{a.minHint}</span>}
        {err("password")}
      </label>
      {register && <ConsentCheck error={err("consent")} />}
      {message && <p className="error" role="alert">{message}</p>}
      <button className="btn btn-primary" type="submit" disabled={sending}>
        {sending ? t.lead.sending : register ? a.create : a.login}
      </button>
      <p className="muted auth-switch">
        {register ? a.haveAccount : a.noAccount}{" "}
        <Link href={`${register ? "/dang-nhap" : "/dang-ky"}${q}`}>{register ? a.login : a.create}</Link>
      </p>
    </form>
  );
}
