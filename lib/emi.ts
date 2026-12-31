/** Standard reducing-balance EMI. rate is yearly, in percent. */
export function emi(loan: number, rate: number, years: number) {
  const n = Math.round(years * 12);
  if (loan <= 0 || n <= 0) return 0;
  const r = rate / 1200;
  if (r === 0) return loan / n;
  const k = Math.pow(1 + r, n);
  return (loan * r * k) / (k - 1);
}
/** All interest paid over the whole loan: every instalment together, less the loan itself. */
export const interest = (loan: number, rate: number, years: number) => Math.max(0, emi(loan, rate, years) * Math.round(years * 12) - loan);
export const rupees = (v: number) => `₹${Math.round(v).toLocaleString('en-IN')}`;
