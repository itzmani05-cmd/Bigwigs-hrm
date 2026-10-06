import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Banknote, CalendarClock, Clock, FileCheck2, FileText, IndianRupee, Plus, Send, Users } from 'lucide-react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import RequirePermission from '../../components/layout/RequirePermission'
import CreateRunModal from '../../components/payroll/CreateRunModal'
import { primaryButtonClass } from '../../components/payroll/ui'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { ChartSkeleton, TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage } from '../../lib/api'
import { formatDateTime } from '../../lib/format'
import { fetchOverview, formatInr, TIMELINE_LABEL } from '../../lib/payrollApi'

const REMINDER_STYLE: Record<string, { tone: string; icon: typeof Clock; to: string }> = {
  RUN_NOT_CREATED: { tone: 'bg-danger/10 text-danger-text', icon: Clock, to: '/payroll/runs' },
  RUN_IN_PROGRESS: { tone: 'bg-warning/10 text-warning-text', icon: Clock, to: '/payroll/runs' },
  TAX_DECLARATIONS: { tone: 'bg-warning/10 text-warning-text', icon: FileCheck2, to: '/payroll/tax-declarations' },
  PENDING_PAYMENTS: { tone: 'bg-info/10 text-info-text', icon: Banknote, to: '/payroll/runs' },
  UNPUBLISHED_PAYSLIPS: { tone: 'bg-primary/10 text-primary', icon: Send, to: '/payroll/runs' },
}

const chartFormatter = (value: number) => `₹${(value / 100000).toFixed(1)}L`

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

  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load the payroll overview.')} />

  const stats = data?.stats
  const run = data?.currentRun
  const currentIndex = data ? data.timeline.steps.indexOf(data.timeline.current) : 0
  const completed = data?.timeline.current === 'COMPLETED'

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="mt-1 text-page-title text-on-surface">Payroll Overview</h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Manage payroll, salary components, statutory deductions and payments.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <label className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3 py-1.5 text-sm font-semibold text-on-surface">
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
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
        <StatTile
          icon={Users}
          tone="primary"
          label="Employees in Payroll"
          value={`${stats?.employeesInPayroll ?? 0}`}
          sublabel={`${stats?.activeEmployees ?? 0} active · ${stats?.inactiveEmployees ?? 0} other`}
          loading={isLoading}
        />
        <StatTile
          icon={IndianRupee}
          tone="success"
          label="Payroll This Month"
          value={formatInr(stats?.payrollThisMonth ?? 0)}
          sublabel={run ? run.status.toLowerCase().replace(/_/g, ' ') : 'Not yet processed'}
          loading={isLoading}
        />
        <StatTile icon={FileText} tone="secondary" label="Total Deductions" value={formatInr(stats?.totalDeductions ?? 0)} sublabel="PF, ESI, PT, TDS" loading={isLoading} />
        <StatTile icon={Banknote} tone="warning" label="Employer Contribution" value={formatInr(stats?.employerContribution ?? 0)} sublabel="PF, ESI, etc." loading={isLoading} />
        <StatTile
          icon={Clock}
          tone="danger"
          label="Pending Payments"
          value={`${stats?.pendingPayments ?? 0}`}
          sublabel={stats?.pendingPayments ? formatInr(stats.pendingPaymentAmount) : 'All payments completed'}
          loading={isLoading}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <h2 className="text-section-heading text-on-surface">Payroll Timeline · {data?.label}</h2>
          <ol className="mt-4 space-y-5">
            {(data?.timeline.steps ?? []).map((step, index) => {
              const state = completed || index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
              return (
                <li key={step} className="relative flex gap-3 pl-1">
                  {index < (data?.timeline.steps.length ?? 0) - 1 && (
                    <span className="absolute left-[7px] top-5 h-full w-px bg-border-base" aria-hidden="true" />
                  )}
                  <span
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
                        <span className="shrink-0 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-semibold text-primary">Current</span>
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
            <span className="rounded-lg border border-border-base px-3 py-1.5 text-caption font-semibold text-on-surface-variant">Last 6 Months</span>
          </div>
          <div className="mt-4 h-72">
            {isLoading ? (
              <ChartSkeleton className="h-72" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data?.chart ?? []} barSize={28}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={chartFormatter} tick={{ fontSize: 11, fill: 'var(--color-on-surface-variant)' }} axisLine={false} tickLine={false} width={48} />
                  <Tooltip formatter={(value) => formatInr(Number(value))} contentStyle={{ borderRadius: 8, borderColor: 'var(--color-border-base)', fontSize: 12 }} />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Bar dataKey="netSalary" stackId="a" fill="var(--color-primary)" name="Net Salary" />
                  <Bar dataKey="deductions" stackId="a" fill="var(--color-tertiary)" name="Deductions" />
                  <Bar dataKey="employerContribution" stackId="a" fill="var(--color-secondary)" name="Employer Contribution" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>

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
            <EmptyState message="No payroll runs yet." />
          ) : (
            <div className="mt-4 overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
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
                    <tr key={r.id} onClick={() => navigate(`/payroll/runs/${r.id}`)} className="cursor-pointer hover:bg-surface-container-low">
                      <td className="px-5 py-3 font-semibold text-on-surface">{r.label}</td>
                      <td className="px-5 py-3"><Badge status={r.status} /></td>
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
              <p className="py-3 text-sm text-on-surface-variant">You&apos;re all caught up.</p>
            ) : (
              data?.reminders.map((reminder) => {
                const style = REMINDER_STYLE[reminder.type] ?? REMINDER_STYLE.RUN_IN_PROGRESS
                const Icon = style.icon
                return (
                  <Link key={reminder.type} to={style.to} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0 hover:opacity-80">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${style.tone}`}>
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
