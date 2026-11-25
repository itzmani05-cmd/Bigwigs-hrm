import { formatInr, type RevenueRow } from '@/features/invoiceBilling/api/billing'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { Card } from '@/shared/components/ui/Card'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { Users } from 'lucide-react'
import { Link } from 'react-router-dom'

export interface RevenueListProps {
  title: string
  icon: typeof Users
  rows: RevenueRow[] | undefined
  loading: boolean
  /** Where a row's name links to. */
  linkTo?: (row: RevenueRow) => string
  emptyTitle: string
  emptyHint: string
}

/** Ranked revenue list: what was invoiced, and how much of it has been collected. */
export const RevenueList = ({ title, icon: Icon, rows, loading, linkTo, emptyTitle, emptyHint }: RevenueListProps) => {
  const items = rows ?? []
  const totalInvoiced = items.reduce((sum, r) => sum + r.totalInvoiced, 0)
  const totalOutstanding = items.reduce((sum, r) => sum + r.outstanding, 0)

  return (
    <Card className="flex flex-col p-0">
      <div className="flex items-start justify-between gap-3 border-b border-border-base px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
            <Icon size={18} />
          </span>
          <div>
            <h2 className="text-section-heading text-on-surface">{title}</h2>
            <p className="text-caption text-on-surface-variant">
              {items.length > 0 ? `Top ${items.length} by amount invoiced` : 'In the selected period'}
            </p>
          </div>
        </div>
        {items.length > 0 && (
          <div className="shrink-0 text-right">
            <p className="text-sm font-bold tabular-nums text-on-surface">{formatInr(totalInvoiced)}</p>
            <p className={`text-caption ${totalOutstanding > 0 ? 'text-danger-text' : 'text-on-surface-variant'}`}>
              {formatInr(totalOutstanding)} outstanding
            </p>
          </div>
        )}
      </div>

      {loading && items.length === 0 ? (
        <div className="px-5 py-4">
          <ListSkeleton rows={5} trailing label={`Loading ${title.toLowerCase()}`} />
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-1.5 px-6 py-10 text-center">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-outline">
            <Icon size={18} />
          </span>
          <p className="text-sm font-semibold text-on-surface">{emptyTitle}</p>
          <p className="max-w-xs text-caption text-on-surface-variant">{emptyHint}</p>
        </div>
      ) : (
        <ol className="divide-y divide-border-base">
          {items.map((row, index) => {
            const collectedPct = row.totalInvoiced > 0 ? Math.round((row.totalPaid / row.totalInvoiced) * 100) : 0
            return (
              <li key={row.id} className="px-5 py-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-xs font-bold text-on-surface-variant">
                      {index + 1}
                    </span>
                    <div className="min-w-0">
                      {linkTo ? (
                        <Link
                          to={linkTo(row)}
                          className="block truncate text-sm font-semibold text-on-surface hover:text-primary hover:underline"
                          title={row.name}
                        >
                          {row.name}
                        </Link>
                      ) : (
                        <p className="truncate text-sm font-semibold text-on-surface" title={row.name}>
                          {row.name}
                        </p>
                      )}
                      <p className="text-caption text-on-surface-variant">
                        {row.invoiceCount} {row.invoiceCount === 1 ? 'invoice' : 'invoices'}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold tabular-nums text-on-surface">{formatInr(row.totalInvoiced)}</p>
                    <p className="text-caption text-on-surface-variant">invoiced</p>
                  </div>
                </div>

                <div className="mt-2.5 pl-9">
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-container-high">
                    <GrowBar
                      className={`h-full rounded-full ${collectedPct >= 100 ? 'bg-success' : 'bg-primary'}`}
                      style={{ width: `${Math.min(100, collectedPct)}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 text-caption">
                    <span className="text-on-surface-variant">
                      <span className="font-semibold text-success-text">{formatInr(row.totalPaid)}</span> paid · {collectedPct}%
                      collected
                    </span>
                    {row.outstanding > 0 ? (
                      <span className="font-semibold text-danger-text">{formatInr(row.outstanding)} due</span>
                    ) : (
                      <span className="font-semibold text-success-text">Fully paid</span>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </Card>
  )
}
