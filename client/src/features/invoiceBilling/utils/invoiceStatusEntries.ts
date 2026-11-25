import { INVOICE_STATUS_LABEL, type InvoiceStatus, type StatusBreakdown } from '@/features/invoiceBilling/api/billing'
import type { InvoiceStatusEntry } from '@/features/invoiceBilling/components/InvoiceStatusDonut'

const STATUS_COLORS: Record<InvoiceStatus, { colorVar: string; badgeClass: string }> = {
  PAID: { colorVar: 'var(--color-success)', badgeClass: 'bg-success' },
  PARTIALLY_PAID: { colorVar: 'var(--color-info)', badgeClass: 'bg-info' },
  SENT: { colorVar: 'var(--color-warning)', badgeClass: 'bg-warning' },
  OVERDUE: { colorVar: 'var(--color-danger)', badgeClass: 'bg-danger' },
  DRAFT: { colorVar: 'var(--color-outline)', badgeClass: 'bg-outline' },
  CANCELLED: { colorVar: 'var(--color-outline-variant)', badgeClass: 'bg-outline-variant' },
}

/** Turns the server's status breakdown into donut entries, skipping empty statuses. */
export const statusDonutEntries = (breakdown: StatusBreakdown | undefined): InvoiceStatusEntry[] =>
  (breakdown?.items ?? [])
    .filter((item) => item.count > 0)
    .map((item) => ({
      label: INVOICE_STATUS_LABEL[item.status],
      count: item.count,
      pct: item.pct,
      ...STATUS_COLORS[item.status],
    }))
