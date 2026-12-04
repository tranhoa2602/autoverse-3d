"use client";

import { useState } from "react";

type Errors = Record<string, string[] | undefined>;

type Prefill = { name: string; phone: string | null; email: string } | null;

// A logged-in customer's details are filled in; they can still edit them for this request.
export default function LeadForm({ carId, customer }: { carId: string; customer?: Prefill }) {
  const [type, setType] = useState<"CONTACT" | "TEST_DRIVE">("TEST_DRIVE");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setErrors({});
    setMessage("");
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
      setErrors(body?.error?.details ?? {});
      setMessage(body?.error?.message ?? "Gửi thất bại");
    } catch {
      setMessage("Mất kết nối, vui lòng thử lại");
    }
    setState("idle");
  }

  if (state === "done") {
    return <div className="panel" role="status"><h2>Đã gửi!</h2><p className="muted">Đại lý sẽ liên hệ bạn sớm.</p></div>;
  }

  const err = (k: string) => errors[k]?.[0] && <span className="error">{errors[k]![0]}</span>;

  return (
    <form className="panel form" onSubmit={onSubmit} noValidate>
      <div className="tabs" role="group" aria-label="Loại yêu cầu">
        <button type="button" className="btn"
          aria-pressed={type === "TEST_DRIVE"} onClick={() => setType("TEST_DRIVE")}>Đặt lái thử</button>
        <button type="button" className="btn"
          aria-pressed={type === "CONTACT"} onClick={() => setType("CONTACT")}>Liên hệ</button>
      </div>
      <label>Họ tên<input className="input" name="name" required autoComplete="name" defaultValue={customer?.name} />{err("name")}</label>
      <label>Số điện thoại<input className="input" name="phone" required type="tel" autoComplete="tel" defaultValue={customer?.phone ?? undefined} />{err("phone")}</label>
      <label>Email (tuỳ chọn)<input className="input" name="email" type="email" autoComplete="email" defaultValue={customer?.email} />{err("email")}</label>
      {type === "TEST_DRIVE" && (
        <label>Thời gian mong muốn<input className="input" name="preferredAt" type="datetime-local" required />{err("preferredAt")}</label>
      )}
      <label>Lời nhắn<textarea className="input" name="message" rows={3} />{err("message")}</label>
      {message && <p className="error" role="alert">{message}</p>}
      <button className="btn btn-primary" disabled={state === "sending"}>
        {state === "sending" ? "Đang gửi…" : "Gửi yêu cầu"}
      </button>
    </form>
  );
}
