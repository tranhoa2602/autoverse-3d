"use client";

import { useActionState, useEffect, useRef } from "react";
import { deleteDealer, saveDealer } from "@/app/admin/actions";
import type { FormState } from "@/lib/admin-forms";
import AdminField from "./AdminField";

type Dealer = { id: string; slug: string; name: string; phone: string; email: string; city: string };

export default function DealerForm({ dealer, carCount = 0 }: { dealer?: Dealer; carCount?: number }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveDealer, {});
  const [delState, del, deleting] = useActionState<FormState, FormData>(deleteDealer, {});
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => { if (state.saved && !dealer) formRef.current?.reset(); }, [state, dealer]); // "add" form starts blank again
  const field = (name: keyof Dealer, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <AdminField name={name} label={label} state={state}>
      {(aria) => <input className="input" name={name} defaultValue={dealer?.[name] ?? ""} required {...extra} {...aria} />}
    </AdminField>
  );
  return (
    <>
      <form ref={formRef} action={action} className="admin-form">
        {dealer && <input type="hidden" name="id" value={dealer.id} />}
        <div className="admin-grid">
          {field("name", "Tên đại lý")}
          {field("slug", "Slug", { pattern: "[a-z0-9]+(-[a-z0-9]+)*" })}
          {field("city", "Tỉnh, thành")}
          {field("phone", "Điện thoại", { type: "tel" })}
          {field("email", "Email", { type: "email" })}
        </div>
        <div className="admin-actions">
          <button className="btn btn-primary" disabled={pending}>{pending ? "Đang lưu…" : dealer ? "Lưu thay đổi" : "Thêm đại lý"}</button>
          <p role="status" className={state.error ? "error" : "muted"}>{state.error ?? (state.saved ? "Đã lưu" : "")}</p>
        </div>
      </form>
      {dealer && (
        <form action={del} className="admin-actions admin-danger"
          onSubmit={(e) => { if (!confirm(`Xoá đại lý ${dealer.name}? Không hoàn tác được.`)) e.preventDefault(); }}>
          <input type="hidden" name="id" value={dealer.id} />
          <button className="btn btn-sm" disabled={deleting || carCount > 0}>Xoá đại lý</button>
          <p role="status" className={delState.error ? "error" : "muted"}>
            {delState.error ?? (carCount > 0 ? `Đại lý còn ${carCount} xe nên chưa xoá được. Chuyển hoặc xoá xe trước.` : "Xoá vĩnh viễn, không hoàn tác được.")}
          </p>
        </form>
      )}
    </>
  );
}
