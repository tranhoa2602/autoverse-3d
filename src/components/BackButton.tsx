"use client";

import { useRouter } from "next/navigation";
import { useDict } from "./LocaleProvider";

type Nav = { currentEntry?: { index: number }; entries?: () => { url: string | null }[] };

// Previous history entry is a page of this site? Client-side navigations don't update
// document.referrer, so ask the Navigation API first and fall back to the referrer.
function cameFromSite(): boolean {
  const nav = (window as unknown as { navigation?: Nav }).navigation;
  if (nav?.entries && nav.currentEntry) {
    const prev = nav.entries()[nav.currentEntry.index - 1]?.url;
    return !!prev && new URL(prev).origin === location.origin;
  }
  return document.referrer.startsWith(location.origin);
}

// From inside the site → history back (keeps filters, page and scroll). From a shared link or
// search engine → plain link to the listing. Without JS it is just that link.
export default function BackButton({ fallback = "/cars" }: { fallback?: string }) {
  const router = useRouter();
  const t = useDict();
  return (
    <a href={fallback} className="btn btn-sm back-btn" onClick={(e) => {
      if (cameFromSite()) { e.preventDefault(); router.back(); }
    }}>
      <span className="arrow back" aria-hidden>←</span> {t.common.back}
    </a>
  );
}
