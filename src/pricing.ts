export type PricingConfig = {
  smallJobsFrom: number | null;
  hourly: number | null;
  seniorDiscountPercent: number | null;
  fallback: string;
};

export function formatMoney(amount: number): string {
  return Number.isInteger(amount) ? `$${amount}` : `$${amount.toFixed(2)}`;
}

export function pricingLines(pricing: PricingConfig): string[] {
  const lines: string[] = [];

  if (pricing.smallJobsFrom != null) {
    lines.push(`Small jobs from ${formatMoney(pricing.smallJobsFrom)}`);
  }
  if (pricing.hourly != null) {
    lines.push(`Hourly ${formatMoney(pricing.hourly)}/hr`);
  }
  if (pricing.seniorDiscountPercent != null) {
    lines.push(`Senior discount ${pricing.seniorDiscountPercent}%`);
  }

  return lines.length > 0 ? lines : [pricing.fallback];
}

export function hasPublishedPrices(pricing: PricingConfig): boolean {
  return (
    pricing.smallJobsFrom != null ||
    pricing.hourly != null ||
    pricing.seniorDiscountPercent != null
  );
}
