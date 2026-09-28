import { CalendarDays, CheckCircle2, Clock, FileText, Plus, XCircle } from 'lucide-react'
import { useMemo, useState } from 'react'
import { MoreHorizontal } from 'lucide-react'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import StatTile from '../../components/ui/StatTile'
import { EmptyState } from '../../components/ui/States'
import { formatInr, mockPayrollRuns } from '../../lib/payrollMockData'

const STATUSES = ['DRAFT', 'IN_PROGRESS', 'FINALIZED', 'CANCELLED']

const PayrollRunsPage = () => {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const hasFilters = Boolean(search || status)

  const filteredRuns = useMemo(
    () =>
      mockPayrollRuns.filter((run) => {
        const matchesSearch = search
          ? `${run.month} ${run.year}`.toLowerCase().includes(search.toLowerCase())
          : true
        const matchesStatus = status ? run.status === status : true
        return matchesSearch && matchesStatus
      }),
    [search, status],
  )

  const finalized = mockPayrollRuns.filter((r) => r.status === 'FINALIZED').length
  const inProgress = mockPayrollRuns.filter((r) => r.status === 'IN_PROGRESS').length
  const draft = mockPayrollRuns.filter((r) => r.status === 'DRAFT').length
  const cancelled = mockPayrollRuns.filter((r) => r.status === 'CANCELLED').length
  const pct = (n: number) => `${((n / mockPayrollRuns.length) * 100).toFixed(1)}%`

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Payroll Runs']}
        title="Payroll Runs"
        subtitle="Create, manage and track monthly payroll runs for your organization."
        actions={
          <>
            <button
              type="button"
              className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
            >
              <CalendarDays size={16} className="text-on-surface-variant" />
              Payroll Calendar
            </button>
            <button
              type="button"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Create Payroll Run
            </button>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
        <StatTile icon={FileText} tone="primary" label="Total Runs" value={`${mockPayrollRuns.length}`} sublabel="Last 12 months" />
        <StatTile icon={CheckCircle2} tone="success" label="Finalized" value={`${finalized}`} sublabel={pct(finalized)} />
        <StatTile icon={Clock} tone="warning" label="In Progress" value={`${inProgress}`} sublabel={pct(inProgress)} />
        <StatTile icon={FileText} tone="neutral" label="Draft" value={`${draft}`} sublabel={pct(draft)} />
        <StatTile icon={XCircle} tone="danger" label="Cancelled" value={`${cancelled}`} sublabel={pct(cancelled)} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={setSearch}
        searchPlaceholder="Search payroll runs..."
        onReset={() => {
          setSearch('')
          setStatus('')
        }}
        hasFilters={hasFilters}
      >
        <select value={status} onChange={(event) => setStatus(event.target.value)} className={payrollSelectClass}>
          <option value="">All Statuses</option>
          {STATUSES.map((option) => (
            <option key={option} value={option}>
              {option.replace(/_/g, ' ')}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      <Card className="p-0">
        {filteredRuns.length === 0 ? (
          <EmptyState message="No payroll runs match your search or filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Month</th>
                  <th className="px-5 py-3">Year</th>
                  <th className="px-5 py-3">Pay Period</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3">Employees</th>
                  <th className="px-5 py-3">Net Salary</th>
                  <th className="px-5 py-3">Created By</th>
                  <th className="px-5 py-3">Created On</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {filteredRuns.map((run) => (
                  <tr key={`${run.month}-${run.year}`} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3 font-semibold text-on-surface">{run.month}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{run.year}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{run.payPeriod}</td>
                    <td className="px-5 py-3">
                      <Badge status={run.status} />
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{run.employees}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatInr(run.netSalary)}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{run.createdBy}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{run.createdOn}</td>
                    <td className="px-5 py-3 text-right">
                      <button type="button" className="text-on-surface-variant hover:text-on-surface" aria-label="Row actions">
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <div className="border-t border-border-base px-5 py-3 text-caption text-on-surface-variant">
          Showing 1 to {filteredRuns.length} of {mockPayrollRuns.length} payroll runs
        </div>
      </Card>
    </div>
  )
}

export default PayrollRunsPage
