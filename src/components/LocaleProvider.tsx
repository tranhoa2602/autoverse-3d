"use client";

import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, getDict, type Locale } from "@/lib/i18n";

// The layout reads the locale cookie once; client components take it from here instead of a prop.
const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export const useLocale = () => useContext(LocaleContext);
export const useDict = () => getDict(useLocale());
