/** Formats a number as Indian rupees with lakh grouping, e.g. 150000 → "₹1,50,000". */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}
