"use client";

import { useState } from "react";
import CountUp from "./CountUp";

// First paint shows the real price; changing province rolls digits from the old price to the new one.
export default function PriceCount({ value, mode = "roll", className }: { value: number; mode?: "roll" | "count"; className?: string }) {
  const [from] = useState(value);
  return <CountUp from={from} to={value} mode={mode} separator="." suffix=" ₫" duration={0.9} trigger="load" className={className} />;
}
