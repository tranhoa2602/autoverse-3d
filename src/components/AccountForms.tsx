"use client";

import { useActionState } from "react";
import { changePassword, updateProfile, type AcctState } from "@/app/tai-khoan/actions";
import { fieldErrorText } from "@/lib/i18n-ui";
import { useDict } from "./LocaleProvider";

function useMessages(state: AcctState) {
  const t = useDict();
  const err = { code: state.code, fields: state.fields ?? [] };
  const field = (k: string) => {
    const m = fieldErrorText(t, err, k);
    return m && <span className="error" id={`acct-${k}-err`}>{m}</span>;
  };
  const form = state.code === "WRONG_PASSWORD" ? t.acct.wrong : state.code ? (t.errors.codes[state.code] ?? t.errors.generic) : "";
  return { t, field, form };
}

export function ProfileForm({ name, phone, email }: { name: string; phone: string | null; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, {});
  const { t, field, form } = useMessages(state);
  return (
    <form action={action} className="form acct-form">
      <label htmlFor="acct-email">{t.auth.email}<input className="input" id="acct-email" value={email} readOnly disabled /></label>
      <label htmlFor="acct-name">{t.auth.name}<input className="input" id="acct-name" name="name" defaultValue={name} required autoComplete="name" />{field("name")}</label>
      <label htmlFor="acct-phone">{t.auth.phone}<input className="input" id="acct-phone" name="phone" type="tel" defaultValue={phone ?? ""} autoComplete="tel" />{field("phone")}</label>
      <div className="acct-actions">
        <button className="btn btn-primary" disabled={pending}>{pending ? t.lead.sending : t.acct.save}</button>
        <p role="status" className={form ? "error" : "muted"}>{form || (state.saved ? t.acct.saved : "")}</p>
      </div>
    </form>
  );
}

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, action, pending] = useActionState(changePassword, {});
  const { t, field, form } = useMessages(state);
  return (
    <form action={action} className="form acct-form" key={state.saved ? "done" : "edit"}>
      {!hasPassword && <p className="muted">{t.acct.noPassword}</p>}
      {hasPassword && (
        <label htmlFor="acct-current">{t.acct.current}<input className="input" id="acct-current" name="current" type="password" required autoComplete="current-password" /></label>
      )}
      <label htmlFor="acct-password">{t.acct.next}<input className="input" id="acct-password" name="password" type="password" required minLength={8} autoComplete="new-password" />
        {field("password") ?? <span className="muted hint">{t.auth.minHint}</span>}</label>
      <div className="acct-actions">
        <button className="btn" disabled={pending}>{pending ? t.lead.sending : hasPassword ? t.acct.change : t.acct.setPw}</button>
        <p role="status" className={form ? "error" : "muted"}>{form || (state.saved ? t.acct.changed : "")}</p>
      </div>
    </form>
  );
}
