"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { DEFAULT_LOCALE, getDict, type Locale } from "@/lib/i18n";
import { findProvince, PROVINCE_COOKIE, PROVINCES } from "@/lib/provinces";

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");
}

// Luxury dark-glass province picker styled as a metallic Vietnamese licence plate.
export default function ProvincePlate({ provinceId, size = "sm", serial, locale = DEFAULT_LOCALE }: {
  provinceId: string; size?: "sm" | "lg"; serial?: string; locale?: Locale;
}) {
  const dict = getDict(locale);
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
        aria-label={dict.common.provinceAria(province.name)}
      >
        <span className="plate-face">
          <b>{province.plates[0]}</b>
          <span>{serial ?? "AV"}</span>
          <KeyboardArrowDownRoundedIcon className="plate-caret" sx={{ fontSize: "0.75em" }} aria-hidden />
        </span>
        {size === "lg" && <span className="plate-caption">{dict.province.rollingCaption} <u>{province.name}</u></span>}
      </button>

      {open && (
        <div className={`plate-menu${flipUp ? " is-up" : ""}`} role="dialog" aria-label={dict.province.chooseTitle} data-lenis-prevent>
          <div className="plate-menu-head">
            <span>{dict.province.chooseTitle}</span>
            <div className="plate-search-wrap">
              <SearchRoundedIcon className="plate-search-ico" sx={{ fontSize: 16 }} aria-hidden />
              <input
                ref={searchRef}
                type="text"
                name="province"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.province.searchPlaceholder}
                className="plate-search"
              />
            </div>
          </div>
          <ul className="plate-list" role="listbox" aria-label={dict.common.provinceList}>
            {filtered.map((p) => {
              const active = p.id === province.id;
              return (
                <li key={p.id} role="option" aria-selected={active}>
                  <button type="button" className={active ? "is-active" : ""} onClick={() => pick(p.id)}>
                    <span className="plate-code">{p.plates[0]}</span>
                    <span className="plate-name">{p.name}</span>
                    {active && <CheckRoundedIcon className="plate-check" sx={{ fontSize: 16 }} aria-hidden />}
                  </button>
                </li>
              );
            })}
            {!filtered.length && <li className="plate-empty">{dict.province.empty}</li>}
          </ul>
        </div>
      )}
    </div>
  );
}
