import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import RequirePermission from '@/features/layout/components/RequirePermission'
import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import PayrollPageHeader from '@/features/payroll/components/PayrollPageHeader'
import CreateRunModal from '@/features/payroll/components/CreateRunModal'
import { buttonClass } from '@/shared/components/ui/Button'
import type { FilterChip } from '@/shared/components/ui/FilterBar'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  tdClass,
  thClass,
  theadClass,
  trClass,
} from '@/shared/components/ui/tableStyles'
import { PAGE_SIZE, pageRange, useDebounced } from '@/features/payroll/utils/payrollHelpers'
import Badge from '@/shared/components/ui/Badge'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import PageSummary from '@/shared/components/ui/PageSummary'
import { EmptyState, ErrorState, emptyActionClass } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { formatDate, formatDateTime } from '@/shared/utils/format'
import { fetchRuns, formatInr, humanize, RUN_STATUSES } from '@/features/payroll/api/payroll'

const selectClass = `${payrollSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`

const PayrollRunsPageContent = () => {
  const { hasPermission } = useAuth()
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [creating, setCreating] = useState(false)
  const debouncedSearch = useDebounced(search)

  const { data, isLoading, error, isPlaceholderData } = useQuery({
    queryKey: ['payroll', 'runs', { search: debouncedSearch, status, page }],
    queryFn: () =>
      fetchRuns({ search: debouncedSearch || undefined, status: status || undefined, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const items = data?.items ?? []
  const stats = data?.stats
  const total = data?.total ?? 0
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)

  const filterChips: FilterChip[] = []
  if (search)
    filterChips.push({
      label: `Search: ${search}`,
      onRemove: () => {
        setSearch('')
        setPage(1)
      },
    })
  if (status)
    filterChips.push({
      label: `Status: ${humanize(status)}`,
      onRemove: () => {
        setStatus('')
        setPage(1)
      },
    })

  return (
    <div className="space-y-4">
      <PayrollPageHeader
        trail={['Payroll Runs']}
        title="Payroll Runs"
        subtitle="Create, calculate, approve and pay monthly payroll."
        actions={
          hasPermission('payroll:process') && (
            <button type="button" onClick={() => setCreating(true)} className={buttonClass()}>
              <Plus size={16} />
              Create Payroll Run
            </button>
          )
        }
      />

      <PageSummary
        className="-mt-3"
        items={[{ label: 'awaiting finalization', value: (stats?.calculated ?? 0) + (stats?.approved ?? 0) }]}
      />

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
        chips={filterChips}
        compact
      >
        <select
          value={status}
          onChange={(event) => {
            setStatus(event.target.value)
            setPage(1)
          }}
          aria-label="Status"
          className={selectClass}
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
        <div className={tableFrameClass}>
          {isLoading ? (
            <TableSkeleton columns={8} />
          ) : items.length === 0 ? (
            search || status ? (
              <EmptyState message="No payroll runs match." hint="Try a different month, or clear the filters." />
            ) : (
              <EmptyState
                message="No payroll runs yet."
                hint="A run calculates everyone's salary for a month. You then approve it, pay it and publish the payslips."
                action={
                  hasPermission('payroll:process') ? (
                    <button type="button" onClick={() => setCreating(true)} className={emptyActionClass}>
                      Create payroll run
                    </button>
                  ) : undefined
                }
              />
            )
          ) : (
            <>
              {/* Below desktop width: one tappable card per run instead of a cut-off table. */}
              <ul className="divide-y divide-border-base xl:hidden">
                {items.map((run) => (
                  <li
                    key={run.id}
                    onClick={() => navigate(`/payroll/runs/${run.id}`)}
                    className="cursor-pointer px-4 py-3 transition-colors hover:bg-surface-container-low"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold text-on-surface">{run.label}</p>
                        <p className="text-xs tabular-nums text-on-surface-variant">
                          {formatDate(run.periodStart)} – {formatDate(run.periodEnd)}
                        </p>
                      </div>
                      <Badge status={run.status} />
                    </div>
                    <dl className="mt-2 grid grid-cols-3 gap-x-3 text-xs tabular-nums">
                      <div>
                        <dt className="text-on-surface-variant">Employees</dt>
                        <dd className="text-on-surface">{run.employees}</dd>
                      </div>
                      <div>
                        <dt className="text-on-surface-variant">Net salary</dt>
                        <dd className="font-semibold text-on-surface">{formatInr(run.netSalary)}</dd>
                      </div>
                      <div>
                        <dt className="text-on-surface-variant">Deductions</dt>
                        <dd className="text-on-surface">{formatInr(run.totalDeductions)}</dd>
                      </div>
                    </dl>
                    <p className="mt-1.5 text-xs text-on-surface-variant">
                      {run.createdBy ?? '—'} · {formatDateTime(run.createdAt)}
                    </p>
                  </li>
                ))}
              </ul>
              <div
                className={`hidden overflow-x-auto table-scroll transition-opacity xl:block ${isPlaceholderData ? tableBusyClass : ''}`}
                aria-busy={isPlaceholderData}
              >
                <table className={tableClass}>
                  <thead className={theadClass}>
                    <tr>
                      <th className={thClass}>Month</th>
                      <th className={thClass}>Pay Period</th>
                      <th className={thClass}>Status</th>
                      <th className={`${thClass} text-right`}>Employees</th>
                      <th className={`${thClass} text-right`}>Net Salary</th>
                      <th className={`${thClass} text-right`}>Deductions</th>
                      <th className={thClass}>Created By</th>
                      <th className={thClass}>Created On</th>
                    </tr>
                  </thead>
                  <tbody className={tbodyClass}>
                    {items.map((run) => (
                      <tr
                        key={run.id}
                        onClick={() => navigate(`/payroll/runs/${run.id}`)}
                        className={`${trClass} cursor-pointer`}
                      >
                        <td className={`${tdClass} whitespace-nowrap font-semibold text-on-surface`}>{run.label}</td>
                        <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>
                          {formatDate(run.periodStart)} – {formatDate(run.periodEnd)}
                        </td>
                        <td className={tdClass}>
                          <Badge status={run.status} />
                        </td>
                        <td className={`${tdClass} text-right tabular-nums text-on-surface-variant`}>
                          {run.employees}
                        </td>
                        <td
                          className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}
                        >
                          {formatInr(run.netSalary)}
                        </td>
                        <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
                          {formatInr(run.totalDeductions)}
                        </td>
                        <td className={`${tdClass} text-on-surface-variant`}>{run.createdBy ?? '—'}</td>
                        <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>
                          {formatDateTime(run.createdAt)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
          <TableFooter
            total={total}
            rangeStart={rangeStart}
            rangeEnd={rangeEnd}
            noun="payroll runs"
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            compact
          />
        </div>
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
