"use client";

import Link from "next/link";
import { useDict } from "./LocaleProvider";

// Required before a lead or an account is sent; the server checks it too (consent: "true").
export default function ConsentCheck({ error }: { error?: React.ReactNode }) {
  const [before, terms, and, privacy, after] = useDict().site.consent;
  return (
    <label className="consent">
      <input type="checkbox" name="consent" value="true" required />
      <span>{before}<Link href="/dieu-khoan" target="_blank">{terms}</Link>{and}<Link href="/chinh-sach" target="_blank">{privacy}</Link>{after}</span>
      {error}
    </label>
  );
}
