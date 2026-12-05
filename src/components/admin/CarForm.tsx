"use client";

import { useActionState } from "react";
import { saveCar } from "@/app/admin/actions";
import type { FormState } from "@/lib/admin-forms";
import { LABELS } from "@/lib/format";
import { BODY_TYPES, CAR_STATUSES, CONDITIONS, FUELS, TRANSMISSIONS } from "@/lib/validation";
import AdminField from "./AdminField";

const STATUS: Record<string, string> = { DRAFT: "Nháp (ẩn)", PUBLISHED: "Đang bán", SOLD: "Đã bán" };

type Car = {
  id: string; slug: string; make: string; model: string; year: number; priceVnd: string; mileageKm: number; bodyType: string; fuel: string;
  transmission: string; condition: string; status: string; colors: string[]; modelUrl: string | null; imageUrl: string | null;
  imageCredit: string | null; modelCredit: string | null; description: string;
};

export default function CarForm({ car, brands, dealers, justCreated }: {
  car?: Car; brands: string[]; dealers: { id: string; name: string; city: string }[]; justCreated?: boolean;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveCar, {});
  const sel = (name: string, label: string, values: readonly string[], value?: string, names: Record<string, string> = LABELS) => (
    <AdminField name={name} label={label} state={state}>
      {(aria) => <select className="input" name={name} defaultValue={value} required {...aria}>{values.map((v) => <option key={v} value={v}>{names[v] ?? v}</option>)}</select>}
    </AdminField>
  );
  const text = (name: string, label: string, value?: string | number | null, extra: React.InputHTMLAttributes<HTMLInputElement> = {}, hint?: string) => (
    <AdminField name={name} label={label} state={state} hint={hint}>
      {(aria) => <input className="input" name={name} defaultValue={value ?? ""} {...extra} {...aria} />}
    </AdminField>
  );

  return (
    <form action={action} className="admin-form">
      {car && <><input type="hidden" name="id" value={car.id} /><input type="hidden" name="currentSlug" value={car.slug} /></>}
      <div className="admin-grid">
        {!car && text("slug", "Slug (đường dẫn)", "", { required: true, pattern: "[a-z0-9]+(-[a-z0-9]+)*" }, "Ví dụ toyota-camry-2-5hv-2025. Không đổi được sau khi tạo.")}
        {!car && sel("dealerId", "Đại lý", dealers.map((d) => d.id), undefined, Object.fromEntries(dealers.map((d) => [d.id, `${d.name} (${d.city})`])))}
        {sel("make", "Hãng", brands, car?.make, {})}
        {text("model", "Mẫu xe, phiên bản", car?.model, { required: true })}
        {text("year", "Năm sản xuất", car?.year, { required: true, inputMode: "numeric" })}
        {text("priceVnd", "Giá niêm yết (VND)", car?.priceVnd, { required: true, inputMode: "numeric" }, "Ví dụ 961.000.000")}
        {text("mileageKm", "Số km đã đi", car?.mileageKm ?? 0, { inputMode: "numeric" })}
        {sel("condition", "Tình trạng", CONDITIONS, car?.condition)}
        {sel("bodyType", "Kiểu dáng", BODY_TYPES, car?.bodyType)}
        {sel("fuel", "Nhiên liệu", FUELS, car?.fuel)}
        {sel("transmission", "Hộp số", TRANSMISSIONS, car?.transmission)}
        {sel("status", "Trạng thái", CAR_STATUSES, car?.status ?? "DRAFT", STATUS)}
        {text("colors", "Màu sơn", car?.colors.join(" "), { required: true }, "Mã màu cách nhau bởi dấu cách, ví dụ #ffffff #1b1d22")}
        {text("imageUrl", "Ảnh (URL https)", car?.imageUrl, { type: "url" })}
        {text("imageCredit", "Ghi công ảnh", car?.imageCredit)}
        {text("modelUrl", "Mô hình 3D (URL .glb)", car?.modelUrl, {}, "Để trống nếu tải file lên bên dưới")}
        <AdminField name="modelFile" label="Tải file .glb (tối đa 50 MB)" state={state}>
          {(aria) => <input className="input" type="file" name="modelFile" accept=".glb,model/gltf-binary" {...aria} />}
        </AdminField>
        {text("modelCredit", "Ghi công mô hình 3D (giấy phép CC)", car?.modelCredit)}
      </div>
      <AdminField name="description" label="Mô tả" state={state}>
        {(aria) => <textarea className="input" name="description" rows={5} defaultValue={car?.description} {...aria} />}
      </AdminField>
      <div className="admin-actions">
        <button className="btn btn-primary" disabled={pending}>{pending ? "Đang lưu…" : car ? "Lưu thay đổi" : "Tạo xe"}</button>
        <p role="status" className={state.error ? "error" : "muted"}>
          {state.error ?? (state.saved || justCreated ? "Đã lưu" : "")}
        </p>
      </div>
    </form>
  );
}
