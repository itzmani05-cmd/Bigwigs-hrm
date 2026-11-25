import type { PaymentStatus } from '@/features/invoiceBilling/api/billing'
import { selectClass as baseSelectClass } from '@/features/invoiceBilling/components/InvoiceFilterBar'

export const selectClass = `${baseSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`

export const STATUS_LABEL: Record<PaymentStatus, string> = {
  COMPLETED: 'Completed',
  PENDING: 'Pending',
  FAILED: 'Failed',
  REVERSED: 'Reversed',
}

/** Badge colours: a completed payment reads as "paid", a failed one as rejected. */
export const statusBadge = (status: PaymentStatus) => ({
  status: { COMPLETED: 'PAID', PENDING: 'PENDING', FAILED: 'REJECTED', REVERSED: 'CANCELLED' }[status],
  label: STATUS_LABEL[status],
})
