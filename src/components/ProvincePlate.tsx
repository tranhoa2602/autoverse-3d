"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { findProvince, PROVINCE_COOKIE, PROVINCES } from "@/lib/provinces";

// A Vietnamese licence plate that doubles as the province picker: a real <select> sits over it,
// so keyboard and screen readers get a native control. Picking re-renders prices server-side.
export default function ProvincePlate({ provinceId, size = "sm", serial }: { provinceId: string; size?: "sm" | "lg"; serial?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const province = findProvince(provinceId);

  function pick(id: string) {
    document.cookie = `${PROVINCE_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <label className={`plate plate-${size}`} data-pending={pending || undefined}>
      <span className="plate-face" aria-hidden>
        <b>{province.plates[0]}</b>
        <span>{serial ?? "AV"}</span>
      </span>
      {size === "lg" && <span className="plate-caption">Giá lăn bánh tại <u>{province.name}</u></span>}
      <select value={province.id} onChange={(e) => pick(e.target.value)} aria-label="Tỉnh, thành nơi đăng ký xe (đổi giá lăn bánh)">
        {PROVINCES.map((p) => <option key={p.id} value={p.id}>{p.plates[0]} · {p.name}</option>)}
      </select>
    </label>
  );
}
