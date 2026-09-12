import { useQuery, useQueryClient } from '@tanstack/react-query'
import { CheckCircle2, Download, Flag, ListFilter, RefreshCw } from 'lucide-react'
import { useState } from 'react'
import RequirePermission from '../../components/layout/RequirePermission'
import AuditFlagDetailDrawer from '../../components/auditFlags/AuditFlagDetailDrawer'
import AuditFlagsTable from '../../components/auditFlags/AuditFlagsTable'
import { Card } from '../../components/ui/Card'
import { ErrorState } from '../../components/ui/States'
import {
  FLAG_TYPE_LABELS,
  MOCK_AUDIT_FLAG_DEPARTMENTS,
  fetchAuditFlagSummary,
  fetchAuditFlags,
  type AuditFlag,
  type AuditFlagPriority,
  type AuditFlagStatus,
  type AuditFlagType,
} from '../../lib/auditFlagsMock'

const PAGE_SIZE = 10

const FLAG_TYPE_OPTIONS = Object.entries(FLAG_TYPE_LABELS) as [AuditFlagType, string][]
const PRIORITY_OPTIONS: AuditFlagPriority[] = ['HIGH', 'MEDIUM', 'LOW']
const STATUS_OPTIONS: AuditFlagStatus[] = ['OPEN', 'UNDER_REVIEW', 'RESOLVED', 'DISMISSED']

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const SummaryCard = ({
  label,
  value,
  helper,
  isLoading,
}: {
  label: string
  value: number
  helper: string
  isLoading: boolean
}) => (
  <Card>
    <p className="text-label-caps uppercase text-on-surface-variant">{label}</p>
    <p className="mt-2 text-page-title text-on-surface">{isLoading ? '—' : value}</p>
    <p className="mt-1 text-xs text-on-surface-variant">{helper}</p>
  </Card>
)

const SkeletonRows = () => (
  <div className="animate-pulse divide-y divide-border-base">
    {Array.from({ length: 6 }, (_, index) => (
      <div key={index} className="flex items-center gap-4 px-5 py-4">
        <div className="h-3 w-14 rounded bg-surface-container-high" />
        <div className="h-3 flex-1 rounded bg-surface-container-high" />
        <div className="h-3 w-20 rounded bg-surface-container-high" />
        <div className="h-3 w-24 rounded bg-surface-container-high" />
        <div className="h-3 w-16 rounded bg-surface-container-high" />
      </div>
    ))}
  </div>
)

const exportToCsv = (flags: AuditFlag[]) => {
  const header = ['Flag', 'Employee', 'Employee Code', 'Date', 'Type', 'Priority', 'Status', 'Assigned To']
  const rows = flags.map((flag) => [
    flag.id,
    flag.employeeName,
    flag.employeeCode,
    flag.attendanceDate,
    FLAG_TYPE_LABELS[flag.flagType],
    flag.priority,
    flag.status,
    flag.assignedTo ?? '',
  ])
  const csv = [header, ...rows].map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `audit-flags-${new Date().toISOString().slice(0, 10)}.csv`
  link.click()
  URL.revokeObjectURL(url)
}

const AuditFlagsPageContent = () => {
  const queryClient = useQueryClient()
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [flagType, setFlagType] = useState<AuditFlagType | ''>('')
  const [priority, setPriority] = useState<AuditFlagPriority | ''>('')
  const [status, setStatus] = useState<AuditFlagStatus | ''>('')
  const [departmentId, setDepartmentId] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [selectedFlag, setSelectedFlag] = useState<AuditFlag | null>(null)

  const filters = { search, flagType, priority, status, departmentId, fromDate, toDate, page, limit: PAGE_SIZE }
  const queryKey = ['audit-flags', filters]

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['audit-flags', 'summary'],
    queryFn: fetchAuditFlagSummary,
  })

  const {
    data,
    isLoading,
    error,
    refetch,
    isFetching,
  } = useQuery({
    queryKey,
    queryFn: () =>
      fetchAuditFlags({
        search: search || undefined,
        flagType: flagType || undefined,
        priority: priority || undefined,
        status: status || undefined,
        departmentId: departmentId || undefined,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        page,
        limit: PAGE_SIZE,
      }),
  })

  const hasFilters = Boolean(search || flagType || priority || status || departmentId || fromDate || toDate)

  const resetFilters = () => {
    setSearch('')
    setFlagType('')
    setPriority('')
    setStatus('')
    setDepartmentId('')
    setFromDate('')
    setToDate('')
    setPage(1)
  }

  const handleUpdateFlag = (updated: AuditFlag) => {
    setSelectedFlag(updated)
    queryClient.invalidateQueries({ queryKey: ['audit-flags'] })
  }

  const totalPages = data ? Math.max(1, Math.ceil(data.total / PAGE_SIZE)) : 1
  const rangeStart = data && data.total > 0 ? (page - 1) * PAGE_SIZE + 1 : 0
  const rangeEnd = data ? Math.min(data.total, page * PAGE_SIZE) : 0

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Flag size={22} strokeWidth={1.75} />
          </span>
          <div>
            <h2 className="text-page-title text-on-surface">Audit Flags</h2>
            <p className="text-sm text-on-surface-variant">Review attendance and work-session records that require attention.</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isFetching}
            className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
          >
            <RefreshCw size={15} className={isFetching ? 'animate-spin' : undefined} />
            Refresh
          </button>
          <button
            type="button"
            onClick={() => exportToCsv(data?.items ?? [])}
            disabled={!data || data.items.length === 0}
            className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
          >
            <Download size={15} />
            Export
          </button>
          <button
            type="button"
            onClick={() => setMobileFiltersOpen((open) => !open)}
            className={`flex items-center gap-1.5 rounded-lg border px-3 py-2 text-sm font-semibold transition md:hidden ${
              mobileFiltersOpen || hasFilters
                ? 'border-primary/30 bg-primary/5 text-primary'
                : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
            }`}
          >
            <ListFilter size={15} />
            Filter
          </button>
        </div>
      </header>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <SummaryCard label="Open Flags" value={summary?.openCount ?? 0} helper="Needs review" isLoading={summaryLoading} />
        <SummaryCard
          label="High Priority"
          value={summary?.highPriorityOpenCount ?? 0}
          helper="Requires action"
          isLoading={summaryLoading}
        />
        <SummaryCard
          label="Resolved"
          value={summary?.resolvedThisMonthCount ?? 0}
          helper="This month"
          isLoading={summaryLoading}
        />
        <SummaryCard
          label="Employees"
          value={summary?.employeesWithOpenFlagsCount ?? 0}
          helper="With open flags"
          isLoading={summaryLoading}
        />
      </div>

      <Card className={`${mobileFiltersOpen ? 'block' : 'hidden'} md:block`}>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="text"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Search employee, ID..."
            className={`${inputClass} w-full sm:w-56`}
          />
          <select
            value={flagType}
            onChange={(event) => {
              setFlagType(event.target.value as AuditFlagType | '')
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="">All flag types</option>
            {FLAG_TYPE_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <select
            value={priority}
            onChange={(event) => {
              setPriority(event.target.value as AuditFlagPriority | '')
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="">All priorities</option>
            {PRIORITY_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {value.charAt(0) + value.slice(1).toLowerCase()}
              </option>
            ))}
          </select>
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value as AuditFlagStatus | '')
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {value.charAt(0) + value.slice(1).toLowerCase().replace('_', ' ')}
              </option>
            ))}
          </select>
          <select
            value={departmentId}
            onChange={(event) => {
              setDepartmentId(event.target.value)
              setPage(1)
            }}
            className={inputClass}
          >
            <option value="">All departments</option>
            {MOCK_AUDIT_FLAG_DEPARTMENTS.map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <input
            type="date"
            value={fromDate}
            onChange={(event) => {
              setFromDate(event.target.value)
              setPage(1)
            }}
            className={inputClass}
            aria-label="From date"
          />
          <input
            type="date"
            value={toDate}
            onChange={(event) => {
              setToDate(event.target.value)
              setPage(1)
            }}
            className={inputClass}
            aria-label="To date"
          />
          {hasFilters && (
            <button type="button" onClick={resetFilters} className="text-sm font-semibold text-primary hover:underline">
              Clear Filters
            </button>
          )}
        </div>
      </Card>

      <Card className="p-0">
        {isLoading ? (
          <SkeletonRows />
        ) : error ? (
          <div className="p-5">
            <ErrorState message="Unable to load audit flags. Please try again." />
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-3 rounded-lg border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
            >
              Retry
            </button>
          </div>
        ) : !data || data.items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-4 py-10 text-center">
            <CheckCircle2 size={28} className="text-success" />
            <p className="text-body-semibold text-on-surface">No audit flags found</p>
            <p className="max-w-sm text-sm text-on-surface-variant">
              Attendance and work-session records currently require no attention.
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-2 rounded-lg border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
              >
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <>
            <AuditFlagsTable flags={data.items} onSelect={setSelectedFlag} />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-base px-5 py-3 text-sm text-on-surface-variant">
              <span>
                Showing {rangeStart} to {rangeEnd} of {data.total} flags
              </span>
              {totalPages > 1 && (
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={page <= 1}
                    aria-label="Previous page"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                  >
                    ‹
                  </button>
                  <span className="px-2 text-xs font-semibold text-on-surface">
                    {page} / {totalPages}
                  </span>
                  <button
                    type="button"
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-border-base disabled:opacity-40"
                  >
                    ›
                  </button>
                </div>
              )}
            </div>
          </>
        )}
      </Card>

      {selectedFlag && (
        <AuditFlagDetailDrawer flag={selectedFlag} onClose={() => setSelectedFlag(null)} onUpdate={handleUpdateFlag} />
      )}
    </div>
  )
}

const AuditFlagsPage = () => (
  <RequirePermission permission="attendance:read-all">
    <AuditFlagsPageContent />
  </RequirePermission>
)

export default AuditFlagsPage
