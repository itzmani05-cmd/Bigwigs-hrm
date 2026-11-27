import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Banknote, CalendarClock, Clock, Plus, Send } from 'lucide-react'
import { lazy, Suspense, useState, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import RequirePermission from '@/features/layout/components/RequirePermission'
import CreateRunModal from '@/features/payroll/components/CreateRunModal'
import { primaryButtonClass } from '@/features/payroll/components/ui'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import LazyChart from '@/shared/components/ui/LazyChart'
import { ChartSkeleton, TableSkeleton } from '@/shared/components/ui/Skeleton'
import StatStrip from '@/shared/components/ui/StatStrip'
import { ChartEmpty, EmptyState, ErrorState, emptyLinkClass } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { formatDateTime } from '@/shared/utils/format'
import { hasPayrollSummary } from '@/shared/utils/chartData'
import { fetchOverview, formatInr, TIMELINE_LABEL } from '@/features/payroll/api/payroll'
import PageHeader from '@/shared/components/ui/PageHeader'
import { useStepperFill } from '@/shared/components/anim/useStepperFill'

const PayrollSummaryChart = lazy(() => import('@/features/payroll/components/PayrollSummaryChart'))
const PayrollAnalyticsSection = lazy(() => import('@/features/analytics/components/PayrollAnalyticsSection'))

const REMINDER_STYLE: Record<string, { tone: string; icon: typeof Clock; to: string }> = {
  RUN_NOT_CREATED: { tone: 'bg-danger/10 text-danger-text', icon: Clock, to: '/payroll/runs' },
  RUN_IN_PROGRESS: { tone: 'bg-warning/10 text-warning-text', icon: Clock, to: '/payroll/runs' },
  PENDING_PAYMENTS: { tone: 'bg-info/10 text-info-text', icon: Banknote, to: '/payroll/runs' },
  UNPUBLISHED_PAYSLIPS: { tone: 'bg-primary/10 text-primary', icon: Send, to: '/payroll/runs' },
}

const toMonthInput = (month: number, year: number) => `${year}-${String(month).padStart(2, '0')}`

const PayrollOverviewContent = () => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const now = new Date()
  const [period, setPeriod] = useState({ month: now.getMonth() + 1, year: now.getFullYear() })
  const [creating, setCreating] = useState(false)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'overview', period],
    queryFn: () => fetchOverview(period.month, period.year),
    placeholderData: keepPreviousData,
  })

  const stepperRef = useRef<HTMLOListElement>(null)
  useStepperFill(stepperRef)

  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load the payroll overview.')} />

  const stats = data?.stats
  const run = data?.currentRun
  const currentIndex = data ? data.timeline.steps.indexOf(data.timeline.current) : 0
  const completed = data?.timeline.current === 'COMPLETED'

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payroll Overview"
        subtitle="Manage payroll, salary components, statutory deductions and payments."
        actions={
          <>
            <label className="flex items-center gap-2 rounded-control border border-border-base bg-surface-container-lowest px-3 py-1.5 text-sm font-semibold text-on-surface">
              <CalendarClock size={16} className="text-on-surface-variant" />
              <input
                type="month"
                value={toMonthInput(period.month, period.year)}
                onChange={(e) => {
                  const [y, m] = e.target.value.split('-').map(Number)
                  if (y && m) setPeriod({ month: m, year: y })
                }}
                className="bg-transparent text-sm focus:outline-none"
                aria-label="Payroll month"
              />
            </label>
            {run && run.status !== 'CANCELLED' ? (
              <Link to={`/payroll/runs/${run.id}`} className={primaryButtonClass}>
                Open {data?.label} Run
              </Link>
            ) : (
              hasPermission('payroll:process') && (
                <button type="button" onClick={() => setCreating(true)} className={primaryButtonClass}>
                  <Plus size={16} />
                  Create Payroll Run
                </button>
              )
            )}
          </>
        }
      />

      <StatStrip
        loading={isLoading}
        items={[
          {
            label: 'Employees in payroll',
            value: stats?.employeesInPayroll ?? 0,
            note: `${stats?.activeEmployees ?? 0} active · ${stats?.inactiveEmployees ?? 0} other`,
          },
          {
            label: 'Payroll this month',
            value: stats?.payrollThisMonth ?? 0,
            format: 'currency',
            note: run ? run.status.toLowerCase().replace(/_/g, ' ') : 'Not yet processed',
          },
          {
            label: 'Pending payments',
            value: stats?.pendingPayments ?? 0,
            chip: stats?.pendingPayments ? { text: 'Pending', tone: 'bad' } : undefined,
            note: stats?.pendingPayments ? formatInr(stats.pendingPaymentAmount) : 'Nothing pending',
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <h2 className="text-section-heading text-on-surface">Payroll Timeline · {data?.label}</h2>
          <ol ref={stepperRef} className="mt-4 space-y-5">
            {(data?.timeline.steps ?? []).map((step, index) => {
              const state = completed || index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
              return (
                <li key={step} className="relative flex gap-3 pl-1">
                  {index < (data?.timeline.steps.length ?? 0) - 1 && (
                    <span className="absolute left-[7px] top-5 h-full w-px bg-border-base" aria-hidden="true" />
                  )}
                  <span
                    data-fill={state === 'done' ? 'dot' : undefined}
                    className={`relative z-10 mt-0.5 flex h-3.5 w-3.5 shrink-0 rounded-full border-2 ${
                      state === 'current'
                        ? 'border-primary bg-primary'
                        : state === 'done'
                          ? 'border-success bg-success'
                          : 'border-outline-variant bg-surface-container-lowest'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-body-semibold text-on-surface">{TIMELINE_LABEL[step]?.label ?? step}</p>
                      {state === 'current' && (
                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-caption text-on-surface-variant">{TIMELINE_LABEL[step]?.description}</p>
                  </div>
                </li>
              )
            })}
          </ol>
        </Card>

        <Card className="lg:col-span-8">
          <div className="flex items-center justify-between">
            <h2 className="text-section-heading text-on-surface">Payroll Summary</h2>
            <span className="rounded-control border border-border-base px-3 py-1.5 text-caption font-semibold text-on-surface-variant">
              Last 6 Months
            </span>
          </div>
          <div className="mt-4 h-72">
            {isLoading ? (
              <ChartSkeleton className="h-72" />
            ) : hasPayrollSummary(data?.chart ?? []) ? (
              <LazyChart heightClass="h-72">
                <PayrollSummaryChart data={data?.chart ?? []} />
              </LazyChart>
            ) : (
              <ChartEmpty
                message="No payroll yet"
                hint="The last six months of net pay, deductions and employer cost show here after your first run is calculated."
                heightClass="h-72"
              />
            )}
          </div>
        </Card>
      </div>

      <section aria-label="Payroll analytics" className="space-y-4">
        <h2 className="text-section-heading text-on-surface">Analytics · {data?.label}</h2>
        <Suspense fallback={<ChartSkeleton className="h-72" />}>
          <PayrollAnalyticsSection month={period.month} year={period.year} />
        </Suspense>
      </section>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="p-0 lg:col-span-8">
          <div className="flex items-center justify-between p-5 pb-0">
            <h2 className="text-section-heading text-on-surface">Recent Payroll Runs</h2>
            <Link to="/payroll/runs" className="text-caption font-semibold text-primary hover:underline">
              View All
            </Link>
          </div>
          {isLoading ? (
            <TableSkeleton columns={5} rows={4} />
          ) : (data?.recentRuns ?? []).length === 0 ? (
            <EmptyState
              message="No payroll runs yet."
              hint="Create a run for the month to calculate salaries."
              action={
                <Link to="/payroll/runs" className={emptyLinkClass}>
                  Open payroll runs
                </Link>
              }
            />
          ) : (
            <div className="mt-4 overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Month</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Employees</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Created On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {data?.recentRuns.map((r) => (
                    <tr
                      key={r.id}
                      onClick={() => navigate(`/payroll/runs/${r.id}`)}
                      className="cursor-pointer hover:bg-surface-container-low"
                    >
                      <td className="px-5 py-3 font-semibold text-on-surface">{r.label}</td>
                      <td className="px-5 py-3">
                        <Badge status={r.status} />
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{r.employees}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatInr(r.netSalary)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDateTime(r.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card className="lg:col-span-4">
          <h2 className="text-section-heading text-on-surface">Important Reminders</h2>
          <div className="mt-3 flex flex-col divide-y divide-border-base">
            {(data?.reminders ?? []).length === 0 ? (
              <p className="py-3 text-sm text-on-surface-variant">Nothing is waiting on you.</p>
            ) : (
              data?.reminders.map((reminder) => {
                const style = REMINDER_STYLE[reminder.type] ?? REMINDER_STYLE.RUN_IN_PROGRESS
                const Icon = style.icon
                return (
                  <Link
                    key={reminder.type}
                    to={style.to}
                    className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 hover:opacity-80"
                  >
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${style.tone}`}>
                      <Icon size={16} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-body-semibold text-on-surface">{reminder.label}</p>
                      <p className="text-caption text-on-surface-variant">{reminder.description}</p>
                    </div>
                  </Link>
                )
              })
            )}
          </div>
        </Card>
      </div>

      {creating && <CreateRunModal initialMonth={period} onClose={() => setCreating(false)} />}
    </div>
  )
}

const PayrollOverviewPage = () => (
  <RequirePermission permission="payroll:read">
    <PayrollOverviewContent />
  </RequirePermission>
)

export default PayrollOverviewPage
