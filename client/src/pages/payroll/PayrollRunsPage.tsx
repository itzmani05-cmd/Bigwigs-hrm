import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { CheckCircle2, ClipboardCheck, Clock, FileText, Plus, XCircle } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RequirePermission from '../../components/layout/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '../../components/payroll/PayrollFilterBar'
import PayrollPageHeader from '../../components/payroll/PayrollPageHeader'
import CreateRunModal from '../../components/payroll/CreateRunModal'
import { primaryButtonClass } from '../../components/payroll/ui'
import { PAGE_SIZE, pageRange, useDebounced } from '../../components/payroll/payrollHelpers'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { EmptyState, ErrorState } from '../../components/ui/States'
import TableFooter from '../../components/ui/TableFooter'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage } from '../../lib/api'
import { formatDate, formatDateTime } from '../../lib/format'
import { fetchRuns, formatInr, humanize, RUN_STATUSES } from '../../lib/payrollApi'

const PayrollRunsPageContent = () => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'runs', { search: debouncedSearch, status, page }],
    queryFn: () => fetchRuns({ search: debouncedSearch || undefined, status: status || undefined, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const items = data?.items ?? []
  const stats = data?.stats
  const total = data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)
  const pct = (n: number) => (stats?.total ? `${((n / stats.total) * 100).toFixed(1)}%` : '0%')

  return (
    <div className="space-y-6">
      <PayrollPageHeader
        trail={['Payroll Runs']}
        title="Payroll Runs"
        subtitle="Create, calculate, approve and pay monthly payroll."
        actions={
          hasPermission('payroll:process') && (
            <button type="button" onClick={() => setCreating(true)} className={primaryButtonClass}>
              <Plus size={16} />
              Create Payroll Run
            </button>
          )
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-5">
        <StatTile icon={FileText} tone="primary" label="Total Runs" value={`${stats?.total ?? 0}`} sublabel="All time" loading={isLoading} />
        <StatTile icon={CheckCircle2} tone="success" label="Finalized" value={`${stats?.finalized ?? 0}`} sublabel={pct(stats?.finalized ?? 0)} loading={isLoading} />
        <StatTile
          icon={ClipboardCheck}
          tone="info"
          label="Calculated / Approved"
          value={`${(stats?.calculated ?? 0) + (stats?.approved ?? 0)}`}
          sublabel="Awaiting finalization"
          loading={isLoading}
        />
        <StatTile icon={Clock} tone="neutral" label="Draft" value={`${stats?.draft ?? 0}`} sublabel={pct(stats?.draft ?? 0)} loading={isLoading} />
        <StatTile icon={XCircle} tone="danger" label="Cancelled" value={`${stats?.cancelled ?? 0}`} sublabel={pct(stats?.cancelled ?? 0)} loading={isLoading} />
      </div>

      <PayrollFilterBar
        searchValue={search}
        onSearchChange={(v) => {
          setSearch(v)
          setPage(1)
        }}
        searchPlaceholder="Search by month or year..."
        onReset={() => {
          setSearch('')
          setStatus('')
          setPage(1)
        }}
        hasFilters={Boolean(search || status)}
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
          className={payrollSelectClass}
        >
          <option value="">All Statuses</option>
          {RUN_STATUSES.map((option) => (
            <option key={option} value={option}>
              {humanize(option)}
            </option>
          ))}
        </select>
      </PayrollFilterBar>

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load payroll runs.')} />
      ) : (
        <Card className="p-0">
          {isLoading ? (
            <TableSkeleton columns={8} />
          ) : items.length === 0 ? (
            <EmptyState message={search || status ? 'No payroll runs match your search or filters.' : 'No payroll runs yet. Create one to get started.'} />
          ) : (
            <div className="overflow-x-auto table-scroll">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Month</th>
                    <th className="px-5 py-3">Pay Period</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Employees</th>
                    <th className="px-5 py-3">Net Salary</th>
                    <th className="px-5 py-3">Deductions</th>
                    <th className="px-5 py-3">Created By</th>
                    <th className="px-5 py-3">Created On</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {items.map((run) => (
                    <tr key={run.id} onClick={() => navigate(`/payroll/runs/${run.id}`)} className="cursor-pointer hover:bg-surface-container-low">
                      <td className="px-5 py-3 font-semibold text-on-surface">{run.label}</td>
                      <td className="px-5 py-3 text-on-surface-variant">
                        {formatDate(run.periodStart)} – {formatDate(run.periodEnd)}
                      </td>
                      <td className="px-5 py-3"><Badge status={run.status} /></td>
                      <td className="px-5 py-3 text-on-surface-variant">{run.employees}</td>
                      <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(run.netSalary)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatInr(run.totalDeductions)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{run.createdBy ?? '—'}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDateTime(run.createdAt)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <TableFooter
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            noun="payroll runs"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </Card>
      )}

      {creating && <CreateRunModal onClose={() => setCreating(false)} />}
    </div>
  )
}

const PayrollRunsPage = () => (
  <RequirePermission permission="payroll:read">
    <PayrollRunsPageContent />
  </RequirePermission>
)

export default PayrollRunsPage
