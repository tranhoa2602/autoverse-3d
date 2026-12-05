"use client";

import CompareArrowsRoundedIcon from "@mui/icons-material/CompareArrowsRounded";
import { useRouter } from "next/navigation";
import { useSyncExternalStore } from "react";
import { COMPARE_MAX, compareHref, compareServerSnapshot, compareSnapshot, parseCompare, subscribeCompare, writeCompare } from "@/lib/compare";
import { useDict } from "./LocaleProvider";

// Add/remove a car from the comparison. On /so-sanh (syncUrl) removing also updates the page.
// iconOnly: the round button on a car card, beside the heart.
export default function CompareToggle({ slug, syncUrl = false, iconOnly = false, className = "btn btn-sm" }: { slug: string; syncUrl?: boolean; iconOnly?: boolean; className?: string }) {
  const t = useDict().tools.compare;
  const router = useRouter();
  // Parse the snapshot, not localStorage: hydration must match the server's empty list.
  const list = parseCompare(useSyncExternalStore(subscribeCompare, compareSnapshot, compareServerSnapshot));
  const on = list.includes(slug);
  const full = !on && list.length >= COMPARE_MAX;
  const label = on ? t.remove : full ? t.full : t.add;
  const click = (e: React.MouseEvent) => {
    e.preventDefault(); // may sit on top of a card link
    const next = on ? list.filter((s) => s !== slug) : [...list, slug];
    writeCompare(next);
    if (syncUrl) router.replace(next.length ? compareHref(next) : "/so-sanh");
  };
  return (
    <button type="button" className={className} aria-pressed={on} disabled={full} onClick={click}
      title={iconOnly || full ? label : undefined} aria-label={iconOnly ? label : undefined}>
      <CompareArrowsRoundedIcon sx={{ fontSize: iconOnly ? 20 : 18 }} aria-hidden />{iconOnly ? null : ` ${label}`}
    </button>
  );
}
