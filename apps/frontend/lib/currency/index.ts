// Currency utilities for global e-commerce

export interface CurrencyRate {
  from: string;
  to: string;
  rate: number;
  updatedAt: string;
}

/**
 * Format a price with currency symbol
 */
export function formatPrice(amount: number, currency: string, locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount);
}

/**
 * Convert price from one currency to another
 */
export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  rate: number
): number {
  if (fromCurrency === toCurrency) return amount;
  return amount * rate;
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(currency: string): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(0).replace(/\d/g, '').trim();
}

