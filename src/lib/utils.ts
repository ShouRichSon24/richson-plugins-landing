export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}

export function formatPrice(value: number, currency = "USD"): string {
  // §12.3 — mata uang & format harga menunggu keputusan bisnis (IDR/USD/dual).
  // Placeholder saat ini memakai USD.
  const symbols: Record<string, string> = { USD: "$", IDR: "Rp" };
  const symbol = symbols[currency] ?? "$";
  const formatted =
    currency === "IDR"
      ? value.toLocaleString("id-ID", { maximumFractionDigits: 0 })
      : value.toFixed(2);
  return `${symbol}${formatted}`;
}