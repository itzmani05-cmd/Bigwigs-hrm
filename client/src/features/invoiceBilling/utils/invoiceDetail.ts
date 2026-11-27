import type { InvoiceDetail } from '@/features/invoiceBilling/api/billing'
import { buttonClass } from '@/shared/components/ui/Button'
import { differenceInCalendarDays } from 'date-fns'

export const outlineButton = buttonClass('secondary')

export const primaryButton = buttonClass()

export const dueLabel = (invoice: InvoiceDetail) => {
  if (invoice.status === 'PAID') return { text: 'Paid', tone: 'text-success-text' }
  if (invoice.status === 'CANCELLED') return { text: 'Cancelled', tone: 'text-on-surface-variant' }
  if (invoice.daysOverdue > 0) return { text: `${invoice.daysOverdue} days overdue`, tone: 'text-danger-text' }
  const days = differenceInCalendarDays(new Date(`${invoice.dueDate}T00:00:00`), new Date())
  if (days === 0) return { text: 'Due today', tone: 'text-warning-text' }
  if (days > 0)
    return {
      text: `Due in ${days} ${days === 1 ? 'day' : 'days'}`,
      tone: days <= 3 ? 'text-warning-text' : 'text-on-surface-variant',
    }
  return { text: 'Past due', tone: 'text-danger-text' }
}

export const TIMELINE_DOT: Record<'success' | 'info' | 'danger', string> = {
  success: 'bg-success',
  info: 'bg-info',
  danger: 'bg-danger',
}
