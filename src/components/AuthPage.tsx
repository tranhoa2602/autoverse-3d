import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import AuthForm from "./AuthForm";
import { currentCustomer, googleConfig, safeNext } from "@/lib/auth";
import { currentLocale } from "@/lib/current-locale";
import { frameUrl, HERO } from "@/lib/hero";
import { getDict } from "@/lib/i18n";

// Shared shell for /dang-nhap and /dang-ky: the hero car lit on a dark stage, the form beside it.

export default async function AuthPage({ mode, next: rawNext, error }: { mode: "login" | "register"; next: unknown; error?: unknown }) {
  const next = safeNext(rawNext);
  if (await currentCustomer()) redirect(next);
  const register = mode === "register";
  const dict = getDict(await currentLocale());
  const a = dict.auth;
  const g = dict.acct.googleNote; // Google can create an account, so it carries the consent line the email form has as a checkbox
  const googleError = typeof error === "string" && error in a.googleErrors ? a.googleErrors[error as keyof typeof a.googleErrors] : null;
  return (
    <div className="auth-page">
      <div className="auth-stage" aria-hidden>
        <span className="auth-ghost">{HERO.name}</span>
        {/* Per-frame fit: frame 23 has the car at 44% across and 71% wide, frame 19 at 43% and 68%.
            The frames only turn front -> left, so register mirrors 19 for a right-side view. */}
        <div className="auth-car-wrap" style={(register ? { "--car-w": "118%", "--car-x": "-7%", "--car-flip": "-1" } : { "--car-w": "113%", "--car-x": "5.6%", "--car-flip": "1" }) as React.CSSProperties}>
          <Image className="auth-car" src={frameUrl(register ? 19 : 23)} alt="" width={HERO.frames.width} height={HERO.frames.height}
            sizes="(max-width: 900px) 100vw, 58vw" priority unoptimized />
        </div>
      </div>
      <section className="auth-panel" aria-labelledby="auth-title">
        <div className="auth-card">
          <Link href="/" className="auth-back">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            {a.backHome}
          </Link>
          <h1 id="auth-title">{register ? a.create : a.login}</h1>
          <p className="auth-lead">
            {register ? a.registerLead : a.loginLead}
          </p>
          {/* Shown in dev without keys so the design can be checked; hidden in production until configured. */}
          {(googleConfig() || process.env.NODE_ENV !== "production") && (
            <>
              <a className="google-btn" href={`/api/auth/google${next !== "/" ? `?next=${encodeURIComponent(next)}` : ""}`}>
                <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                </svg>
                {a.google}
              </a>
              <p className="muted auth-google-note">{g[0]}<Link href="/dieu-khoan">{g[1]}</Link>{g[2]}<Link href="/chinh-sach">{g[3]}</Link>{g[4]}</p>
              <p className="auth-or"><span>{a.orEmail}</span></p>
            </>
          )}
          {googleError && <p className="error" role="alert">{googleError}</p>}
          <AuthForm mode={mode} next={next} />
        </div>
      </section>
    </div>
  );
}
