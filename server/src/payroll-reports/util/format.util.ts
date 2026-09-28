/**
 * Currency/date formatting for the export layer only. Numeric values stay
 * plain numbers everywhere else (Prisma Decimal columns, JSON responses) —
 * these helpers exist purely so CSV export can render human-readable text.
 */

export function formatInrCurrency(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatDateOnly(
  value: Date | string | null | undefined,
): string {
  if (!value) {
    return '';
  }
  const date = typeof value === 'string' ? new Date(value) : value;
  return date.toISOString().slice(0, 10);
}

export function reportFileName(
  reportId: string,
  format: 'csv' | 'json',
): string {
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  return `${reportId}-${timestamp}.${format}`;
}
