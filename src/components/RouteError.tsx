"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useDict } from "./LocaleProvider";

// Shared body for error.tsx boundaries: say what happened, offer a retry and a way out.
export default function RouteError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useDict();
  useEffect(() => console.error(error), [error]);
  return (
    <div className="container empty" role="alert">
      <h1>{t.site.errorTitle}</h1>
      <p className="muted">{t.site.errorLead}</p>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button type="button" className="btn btn-primary" onClick={reset}>{t.site.retry}</button>
        <Link href="/cars" className="btn">{t.common.backToList}</Link>
      </div>
    </div>
  );
}
