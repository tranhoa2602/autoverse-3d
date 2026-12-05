"use client";

import { useState } from "react";
import { loanPlan } from "@/lib/loan";
import { formatPrice } from "@/lib/money";
import { useDict, useLocale } from "./LocaleProvider";

// Monthly payment for the on-road price shown above it. Everything stays in the browser.
export default function LoanCalc({ price }: { price: number }) {
  const t = useDict().tools.loan;
  const locale = useLocale();
  const [down, setDown] = useState(30);
  const [years, setYears] = useState(5);
  const [rate, setRate] = useState(9);
  const money = (v: number) => formatPrice(Math.round(v), locale);
  const loan = price * (1 - down / 100);
  const ok = Number.isFinite(rate) && rate >= 0 && rate <= 30;
  const p = loanPlan(loan, years * 12, ok ? rate : 0);

  return (
    <section className="panel loan" aria-labelledby="loan-title">
      <h2 id="loan-title">{t.title}</h2>
      <label className="loan-row">
        <span>{t.down} <strong>{down}%</strong></span>
        <input type="range" name="down" min={10} max={90} step={5} value={down} onChange={(e) => setDown(+e.target.value)} />
      </label>
      <div className="loan-two">
        <label>{t.term}
          <select className="input" name="years" value={years} onChange={(e) => setYears(+e.target.value)}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{t.years(n)}</option>)}
          </select>
        </label>
        <label>{t.rate}
          <input className="input" type="number" name="rate" inputMode="decimal" min={0} max={30} step={0.1} value={rate} onChange={(e) => setRate(e.target.valueAsNumber)} />
        </label>
      </div>
      <dl className="loan-out" aria-live="polite">
        <div><dt>{t.loanAmount}</dt><dd>{money(loan)}</dd></div>
        <div><dt>{t.upfront}</dt><dd>{money(price - loan)}</dd></div>
        <div className="loan-main"><dt>{t.even}</dt><dd>{money(p.even)}<small>{t.perMonth}</small><span className="muted">{t.interest(money(p.evenInterest))}</span></dd></div>
        <div className="loan-main"><dt>{t.declining}</dt><dd>{money(p.first)}<small>{t.perMonth}</small><span className="muted">{t.firstToLast(money(p.first), money(p.last))}. {t.interest(money(p.decliningInterest))}</span></dd></div>
      </dl>
      <p className="muted loan-note">{t.note}</p>
    </section>
  );
}
