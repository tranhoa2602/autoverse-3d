"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export type Option = { value: string; label: string };

// Dropdown in the language picker's style (gold trigger, dark menu, check on the chosen item).
// The value travels in a hidden input so the surrounding GET form still carries it.
export default function FilterSelect({ name, label, value, options, onPick }: {
  name: string; label: string; value: string; options: Option[]; onPick: (name: string, value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const id = useId();
  const current = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;
    // Focus the chosen item so arrows start from it.
    listRef.current?.querySelector<HTMLButtonElement>('[aria-selected="true"] button, button')?.focus();
    const onDown = (e: MouseEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [open]);

  const close = () => { setOpen(false); triggerRef.current?.focus(); };
  const pick = (v: string) => { close(); if (v !== value) onPick(name, v); };

  const onListKey = (e: KeyboardEvent<HTMLUListElement>) => {
    const items = [...(listRef.current?.querySelectorAll<HTMLButtonElement>("button") ?? [])];
    const i = items.indexOf(document.activeElement as HTMLButtonElement);
    const go = (n: number) => { e.preventDefault(); items[Math.max(0, Math.min(items.length - 1, n))]?.focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
    else if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); close(); }
  };

  return (
    <div ref={wrapRef} className={`fsel${open ? " is-open" : ""}`}>
      <span className="fsel-label" id={`${id}-l`}>{label}</span>
      <input type="hidden" name={name} value={value} />
      <button ref={triggerRef} type="button" className="fsel-trigger" aria-haspopup="listbox" aria-expanded={open}
        aria-labelledby={`${id}-l ${id}-v`} onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setOpen(true); } }}>
        <span id={`${id}-v`} className="fsel-value">{current.label}</span>
        <KeyboardArrowDownRoundedIcon className="plate-caret" sx={{ fontSize: 18 }} aria-hidden />
      </button>
      {open && (
        <div className="plate-menu fsel-menu" data-lenis-prevent>
          <div className="plate-menu-head"><span>{label}</span></div>
          <ul ref={listRef} className="plate-list" role="listbox" aria-labelledby={`${id}-l`} onKeyDown={onListKey}>
            {options.map((o) => {
              const active = o.value === value;
              return (
                <li key={o.value} role="option" aria-selected={active}>
                  <button type="button" className={active ? "is-active" : ""} onClick={() => pick(o.value)}>
                    <span className="plate-name">{o.label}</span>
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
