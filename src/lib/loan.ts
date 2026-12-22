// Car loan repayment, the two ways Vietnamese banks quote it. Amounts in VND, rate per year in %.
export function loanPlan(principal: number, months: number, annualRatePct: number) {
  const r = annualRatePct / 100 / 12;
  // Equal instalments (annuity): the same amount every month.
  const even = r === 0 ? principal / months : (principal * r) / (1 - (1 + r) ** -months);
  // Declining balance: fixed principal share plus interest on what is still owed, so month 1 is the highest.
  const share = principal / months;
  return {
    even,
    evenInterest: even * months - principal,
    first: share + principal * r,
    last: share * (1 + r),
    decliningInterest: (principal * r * (months + 1)) / 2,
  };
}

/** Ready-made repayment lines for the chat, so the AI quotes numbers instead of working them out. */
export function loanTable(priceVnd: number, annualRatePct = 8.5): string {
  const m = (vnd: number) => `${(vnd / 1_000_000).toFixed(1).replace(".", ",")}tr`;
  return [20, 30, 40, 50, 60, 70]
    .map((down) => {
      const loan = priceVnd * (1 - down / 100);
      const years = [3, 4, 5, 6, 7, 8].map((y) => {
        const p = loanPlan(loan, y * 12, annualRatePct);
        return `${y} năm: góp đều ${m(p.even)}/tháng, hoặc giảm dần từ ${m(p.first)} tháng đầu`;
      });
      return `Trả trước ${down}% = ${m(priceVnd - loan)}, vay ${m(loan)} | ${years.join(" | ")}`;
    })
    .join("\n");
}
