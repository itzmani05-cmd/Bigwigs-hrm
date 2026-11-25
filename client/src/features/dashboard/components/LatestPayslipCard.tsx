import { useQuery } from '@tanstack/react-query'
import { Download, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import { formatInr } from '@/features/payroll/api/payroll'
import { monthLabel, openPayslipPdf, sortByPeriodDesc, type PayslipRow } from '@/features/payroll/utils/payslips'
import type { PaginatedResult } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { Skeleton } from '@/shared/components/ui/Skeleton'

/** Net pay from the most recent published payslip, with a PDF shortcut. */
const LatestPayslipCard = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('payroll-reports:read')

  const query = useQuery({
    queryKey: ['dashboard-latest-payslip'],
    enabled: allowed,
    queryFn: async () => {
      const year = new Date().getFullYear()
      const { data } = await api.get<PaginatedResult<PayslipRow>>('/payroll/reports/payslips', {
        params: { periodStart: `${year - 1}-01-01`, periodEnd: `${year}-12-31`, limit: 24, format: 'json' },
      })
      return sortByPeriodDesc(data.items.filter((row) => row.payslip?.status === 'PUBLISHED'))[0] ?? null
    },
  })

  if (!allowed) return null
  const row = query.data

  return (
    <Card>
      <CardHeader title="Latest payslip" subtitle="Your most recent published salary slip." />
      {query.isLoading ? (
        <div className="space-y-3" aria-busy="true">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-full" />
        </div>
      ) : query.error ? (
        <ErrorState message="Could not load your payslip." />
      ) : !row ? (
        <EmptyState message="No payslips yet." hint="Published payslips will appear here." />
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-success/10 text-success-text">
              <Wallet size={20} />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-on-surface-variant">
                Net pay · {monthLabel(row.payPeriod.payrollMonth, row.payPeriod.payrollYear)}
              </p>
              <p className="text-2xl font-semibold text-on-surface">{formatInr(row.netSalary)}</p>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-control border border-border-base p-3">
              <dt className="text-xs text-on-surface-variant">Earnings</dt>
              <dd className="font-semibold text-on-surface">{formatInr(row.totalEarnings)}</dd>
            </div>
            <div className="rounded-control border border-border-base p-3">
              <dt className="text-xs text-on-surface-variant">Deductions</dt>
              <dd className="font-semibold text-on-surface">{formatInr(row.totalDeductions)}</dd>
            </div>
          </dl>
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => void openPayslipPdf(row.payrollItemId, { download: true })}
              className="inline-flex items-center gap-2 rounded-control border border-border-base px-3 py-2 text-sm font-semibold text-on-surface transition hover:border-primary/40 hover:bg-primary/5"
            >
              <Download size={14} aria-hidden="true" /> Download PDF
            </button>
            <Link to="/payroll" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>
        </div>
      )}
    </Card>
  )
}

export default LatestPayslipCard
