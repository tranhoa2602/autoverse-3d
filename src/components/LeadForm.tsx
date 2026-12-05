"use client";

import { useState } from "react";
import { fieldErrorText, formErrorText, readApiError, type ApiError } from "@/lib/i18n-ui";
import ConsentCheck from "./ConsentCheck";
import { useDict } from "./LocaleProvider";

type Prefill = { name: string; phone: string | null; email: string } | null;

// A logged-in customer's details are filled in; they can still edit them for this request.
export default function LeadForm({ carId, customer }: { carId: string; customer?: Prefill }) {
  const [type, setType] = useState<"CONTACT" | "TEST_DRIVE">("TEST_DRIVE");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const t = useDict();
  const l = t.lead;
  const [apiErr, setApiErr] = useState<ApiError>(null);
  const [offline, setOffline] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setApiErr(null);
    setOffline(false);
    const f = Object.fromEntries(new FormData(e.currentTarget));
    const preferredAt = f.preferredAt ? new Date(String(f.preferredAt)).toISOString() : undefined;
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...f, carId, type, preferredAt }),
      });
      if (res.ok) return setState("done");
      const body = await res.json().catch(() => null);
      setApiErr(readApiError(body));
    } catch {
      setOffline(true);
    }
    setState("idle");
  }

  if (state === "done") {
    return <div className="panel" role="status"><h2>{l.sentTitle}</h2><p className="muted">{l.sentLead}</p></div>;
  }

  const err = (k: string) => { const m = fieldErrorText(t, apiErr, k); return m && <span className="error">{m}</span>; };
  const message = offline ? t.errors.network : formErrorText(t, apiErr);

  return (
    <form className="panel form" onSubmit={onSubmit} noValidate>
      <div className="tabs" role="group" aria-label={l.kind}>
        <button type="button" className="btn"
          aria-pressed={type === "TEST_DRIVE"} onClick={() => setType("TEST_DRIVE")}>{l.testDrive}</button>
        <button type="button" className="btn"
          aria-pressed={type === "CONTACT"} onClick={() => setType("CONTACT")}>{l.contact}</button>
      </div>
      <label>{l.name}<input className="input" name="name" required autoComplete="name" defaultValue={customer?.name} />{err("name")}</label>
      <label>{l.phone}<input className="input" name="phone" required type="tel" autoComplete="tel" defaultValue={customer?.phone ?? undefined} />{err("phone")}</label>
      <label>{l.emailOpt}<input className="input" name="email" type="email" autoComplete="email" defaultValue={customer?.email} />{err("email")}</label>
      {type === "TEST_DRIVE" && (
        <label>{l.when}<input className="input" name="preferredAt" type="datetime-local" required />{err("preferredAt")}</label>
      )}
      <label>{l.message}<textarea className="input" name="message" rows={3} />{err("message")}</label>
      <ConsentCheck error={err("consent")} />
      {message && <p className="error" role="alert">{message}</p>}
      <button className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? l.sending : l.submit}
      </button>
    </form>
  );
}
