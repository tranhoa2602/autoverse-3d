"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { compareHref, compareServerSnapshot, compareSnapshot, parseCompare, subscribeCompare, writeCompare } from "@/lib/compare";
import { useDict } from "./LocaleProvider";

// Floating reminder (bottom-left, clear of the chat mascot) once at least one car is picked.
export default function CompareBar() {
  const t = useDict().tools.compare;
  const path = usePathname();
  // Parse the snapshot, not localStorage: hydration must match the server's empty list.
  const list = parseCompare(useSyncExternalStore(subscribeCompare, compareSnapshot, compareServerSnapshot));
  if (!list.length || path.startsWith("/so-sanh") || path.startsWith("/admin")) return null;
  return (
    <div className="compare-bar" role="region" aria-label={t.title}>
      <span>{t.bar(list.length)}</span>
      <Link className="btn btn-primary btn-sm" href={compareHref(list)}>{t.open} ({list.length})</Link>
      <button type="button" className="compare-clear" onClick={() => writeCompare([])}>{t.clear}</button>
    </div>
  );
}
