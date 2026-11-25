import { useQuery } from '@tanstack/react-query'
import { ChevronDown, History } from 'lucide-react'
import { useState } from 'react'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchInvoiceAudit, invoiceAuditQueryKey, type InvoiceAuditEntry } from '@/features/invoiceBilling/api/billing'
import { humanizeAction } from '@/features/dashboard/utils/dashboardActivity'
import { formatDateTime } from '@/shared/utils/format'
import { Card } from '@/shared/components/ui/Card'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'

const actorName = (actor: InvoiceAuditEntry['actor']) => {
  if (!actor) return 'System'
  const employee = actor.employee
  if (employee) return employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')
  return actor.email
}

/**
 * Who changed this invoice and when, from the audit log — complements the
 * Activity timeline, which is built from the invoice's own dates.
 */
const InvoiceAuditTrail = ({ invoiceNo }: { invoiceNo: string }) => {
  const [open, setOpen] = useState(false)
  const { data, isLoading, error } = useQuery({
    queryKey: invoiceAuditQueryKey(invoiceNo),
    queryFn: () => fetchInvoiceAudit(invoiceNo),
    // Only fetched once someone opens it.
    enabled: open,
  })

  return (
    <Card className="p-0">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-2 px-5 py-3.5 text-left"
      >
        <span className="flex items-center gap-2">
          <History size={16} className="text-on-surface-variant" />
          <span className="text-section-heading text-on-surface">History</span>
        </span>
        <ChevronDown size={18} className={`text-on-surface-variant transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="border-t border-border-base p-5">
          {isLoading ? (
            <ListSkeleton rows={3} avatar={false} label="Loading history" />
          ) : error ? (
            <ErrorState message={getApiErrorMessage(error, 'Could not load history.')} />
          ) : !data || data.length === 0 ? (
            <EmptyState message="No recorded changes yet." />
          ) : (
            <ul className="space-y-3">
              {data.map((entry) => (
                <li key={entry.id} className="text-sm">
                  <p className="font-semibold text-on-surface">{humanizeAction(entry.action)}</p>
                  <p className="text-caption text-on-surface-variant">
                    {actorName(entry.actor)} · {formatDateTime(entry.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </Card>
  )
}

export default InvoiceAuditTrail
