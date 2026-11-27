import { formatInr, type InvoiceDetail } from '@/features/invoiceBilling/api/billing'
import { formatDate } from '@/shared/utils/format'
import { AlertTriangle, Ban, CheckCircle2, Info, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

const BANNER_TONES = {
  info: 'border-info/20 bg-info/5 text-info-text',
  danger: 'border-danger/20 bg-danger/5 text-danger-text',
  success: 'border-success/20 bg-success/5 text-success-text',
  neutral: 'border-border-base bg-surface-container-low text-on-surface-variant',
} as const

const Banner = ({
  tone,
  icon: Icon,
  children,
}: {
  tone: keyof typeof BANNER_TONES
  icon: LucideIcon
  children: ReactNode
}) => (
  <div className={`flex items-start gap-2.5 rounded-surface border px-4 py-3 text-sm ${BANNER_TONES[tone]}`}>
    <Icon size={18} className="mt-0.5 shrink-0" />
    <div className="min-w-0">{children}</div>
  </div>
)

/** One line telling the user where this invoice stands and what to do next. */
export const StatusBanner = ({ invoice }: { invoice: InvoiceDetail }) => {
  switch (invoice.status) {
    case 'DRAFT':
      return (
        <Banner tone="info" icon={Info}>
          <span className="font-semibold">This invoice is a draft.</span> It doesn't count in your totals yet. Click{' '}
          <span className="font-semibold">Send</span> once it's ready to bill the client.
        </Banner>
      )
    case 'OVERDUE':
      return (
        <Banner tone="danger" icon={AlertTriangle}>
          <span className="font-semibold">
            Overdue by {invoice.daysOverdue} {invoice.daysOverdue === 1 ? 'day' : 'days'}.
          </span>{' '}
          {formatInr(invoice.balanceDue)} is still due since {formatDate(invoice.dueDate)}.
        </Banner>
      )
    case 'PAID':
      return (
        <Banner tone="success" icon={CheckCircle2}>
          <span className="font-semibold">Paid in full</span>
          {invoice.paidAt ? ` on ${formatDate(invoice.paidAt)}.` : '.'}
        </Banner>
      )
    case 'CANCELLED':
      return (
        <Banner tone="neutral" icon={Ban}>
          <span className="font-semibold">
            Cancelled{invoice.cancelledAt ? ` on ${formatDate(invoice.cancelledAt)}` : ''}.
          </span>{' '}
          {invoice.cancellationReason ? `Reason: ${invoice.cancellationReason}` : 'It no longer counts as billed.'}
        </Banner>
      )
    default:
      return null
  }
}
