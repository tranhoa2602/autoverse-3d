"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import PublicRoundedIcon from "@mui/icons-material/PublicRounded";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { getDict, getLocaleOption, LOCALE_COOKIE, LOCALES, type Locale } from "@/lib/i18n";

export default function LocaleSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const current = getLocaleOption(locale);
  const dict = getDict(locale);

  useEffect(() => {
    if (!open) return;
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

  function pick(code: Locale) {
    setOpen(false);
    if (code === locale) return;
    document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
    window.dispatchEvent(new CustomEvent("autoverse:locale", { detail: code }));
    startTransition(() => router.refresh());
  }

  return (
    <div ref={wrapRef} className={`locale-picker${open ? " is-open" : ""}`} data-pending={pending || undefined}>
      <button
        type="button"
        className="locale-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${dict.nav.selectCountry}: ${current.country} (${current.nativeName})`}
        title={`${current.country} · ${current.nativeName}`}
      >
        <PublicRoundedIcon className="locale-globe" sx={{ fontSize: 16 }} aria-hidden />
        <b>{current.countryCode}</b>
        <KeyboardArrowDownRoundedIcon className="plate-caret" sx={{ fontSize: 16 }} aria-hidden />
      </button>

      {open && (
        <div className="plate-menu locale-menu" role="dialog" aria-label={dict.nav.selectCountry} data-lenis-prevent>
          <div className="plate-menu-head">
            <span>{dict.nav.countryMenuTitle}</span>
          </div>
          <ul className="plate-list" role="listbox" aria-label={dict.nav.selectCountry}>
            {LOCALES.map((item) => {
              const active = item.code === locale;
              return (
                <li key={item.code} role="option" aria-selected={active}>
                  <button type="button" className={active ? "is-active" : ""} onClick={() => pick(item.code)}>
                    <span className="plate-code">{item.countryCode}</span>
                    <span className="plate-name">
                      {item.country} <small className="locale-native">· {item.nativeName}</small>
                    </span>
                    {active && <CheckRoundedIcon className="plate-check" sx={{ fontSize: 16 }} aria-hidden />}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
