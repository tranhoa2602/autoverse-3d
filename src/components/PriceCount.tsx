"use client";

import { useState } from "react";
import { priceParts, toLocalAmount } from "@/lib/money";
import CountUp from "./CountUp";
import { useLocale } from "./LocaleProvider";

// `value` is VND. First paint shows the real price; changing province rolls digits from the old price to the new one.
export default function PriceCount({ value, mode = "roll", className }: { value: number; mode?: "roll" | "count"; className?: string }) {
  const locale = useLocale();
  const [fromVnd] = useState(value);
  const { prefix, suffix, separator } = priceParts(locale);
  // key: a language switch starts over in the new currency instead of rolling VND digits into dollars.
  return <CountUp key={locale} from={toLocalAmount(fromVnd, locale)} to={toLocalAmount(value, locale)} mode={mode} separator={separator}
    prefix={prefix} suffix={suffix} duration={0.9} trigger="load" className={className} />;
}
