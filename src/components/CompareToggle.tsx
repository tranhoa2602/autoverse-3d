"use client";

import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { COMPARE_MAX, compareHref, compareServerSnapshot, compareSnapshot, parseCompare, subscribeCompare, writeCompare } from "@/lib/compare";
import { useDict } from "./LocaleProvider";

// Add/remove a car from the comparison. On /so-sanh (syncUrl) removing also updates the page.
export default function CompareToggle({ slug, syncUrl = false, className = "btn btn-sm" }: { slug: string; syncUrl?: boolean; className?: string }) {
  const t = useDict().tools.compare;
  const router = useRouter();
  // Parse the snapshot, not localStorage: hydration must match the server's empty list.
  const list = parseCompare(useSyncExternalStore(subscribeCompare, compareSnapshot, compareServerSnapshot));
  const on = list.includes(slug);
  const full = !on && list.length >= COMPARE_MAX;
  const click = () => {
    const next = on ? list.filter((s) => s !== slug) : [...list, slug];
    writeCompare(next);
    if (syncUrl) router.replace(next.length ? compareHref(next) : "/so-sanh");
  };
  return (
    <button type="button" className={className} aria-pressed={on} disabled={full} title={full ? t.full : undefined} onClick={click}>
      <CompareArrowsRoundedIcon sx={{ fontSize: 18 }} aria-hidden /> {on ? t.remove : full ? t.full : t.add}
    </button>
  );
}
