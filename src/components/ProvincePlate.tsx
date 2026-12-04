"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { findProvince, PROVINCE_COOKIE, PROVINCES } from "@/lib/provinces";

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

// Luxury dark-glass province picker styled as a metallic Vietnamese licence plate.
export default function ProvincePlate({ provinceId, size = "sm", serial }: { provinceId: string; size?: "sm" | "lg"; serial?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const [query, setQuery] = useState("");
  const wrapRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const province = findProvince(provinceId);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    if (!q) return PROVINCES;
    return PROVINCES.filter((p) => norm(p.name).includes(q) || p.plates.some((code) => code.includes(q)));
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) {
      setFlipUp(window.innerHeight - rect.bottom < 340 && rect.top > 300);
    }
    setTimeout(() => searchRef.current?.focus(), 10);

    const onDown = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function pick(id: string) {
    setOpen(false);
    setQuery("");
    if (id === province.id) return;
    document.cookie = `${PROVINCE_COOKIE}=${id}; path=/; max-age=31536000; samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <div ref={wrapRef} className={`plate plate-${size}${open ? " is-open" : ""}`} data-pending={pending || undefined}>
      <button
        type="button"
        className="plate-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Tỉnh, thành nơi đăng ký xe: ${province.name}. Bấm để đổi tỉnh`}
      >
        <span className="plate-face">
          <b>{province.plates[0]}</b>
          <span>{serial ?? "AV"}</span>
          <i className="plate-caret" aria-hidden>▾</i>
        </span>
        {size === "lg" && <span className="plate-caption">Giá lăn bánh tại <u>{province.name}</u></span>}
      </button>

      {open && (
        <div className={`plate-menu${flipUp ? " is-up" : ""}`} role="dialog" aria-label="Chọn tỉnh, thành đăng ký xe" data-lenis-prevent>
          <div className="plate-menu-head">
            <span>Chọn tỉnh · thành phố</span>
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm tên tỉnh hoặc mã biển (vd: 51, Hà Nội)..."
              className="plate-search"
            />
          </div>
          <ul className="plate-list" role="listbox" aria-label="34 tỉnh thành">
            {filtered.map((p) => {
              const active = p.id === province.id;
              return (
                <li key={p.id} role="option" aria-selected={active}>
                  <button type="button" className={active ? "is-active" : ""} onClick={() => pick(p.id)}>
                    <span className="plate-code">{p.plates[0]}</span>
                    <span className="plate-name">{p.name}</span>
                    {active && <span className="plate-check" aria-hidden>✓</span>}
                  </button>
                </li>
              );
            })}
            {!filtered.length && <li className="plate-empty">Không tìm thấy tỉnh phù hợp</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
