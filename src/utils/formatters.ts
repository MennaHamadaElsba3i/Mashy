export function formatMonthlyPrice(
  priceSar: number,
  lang: 'ar' | 'en',
  sarLabel: string,
  suffixLabel: string
): string {
  const formatted = priceSar.toLocaleString('en-US');
  return lang === 'ar'
    ? `${formatted} ${sarLabel} ${suffixLabel}`
    : `${sarLabel} ${formatted} ${suffixLabel}`;
}
