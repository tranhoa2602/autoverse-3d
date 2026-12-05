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
