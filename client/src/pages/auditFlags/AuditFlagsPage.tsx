import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle2, Download, Flag, ListFilter, RefreshCw, ScanSearch, Users } from 'lucide-react'
import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import AuditFlagDetailDrawer from '../../components/auditFlags/AuditFlagDetailDrawer'
import AuditFlagsTable from '../../components/auditFlags/AuditFlagsTable'
import { Card } from '../../components/ui/Card'
import { ErrorState } from '../../components/ui/States'
import PageHeader from '../../components/ui/PageHeader'
import StatTile from '../../components/ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { toastApiError } from '../../lib/api'
import {
  FLAG_TYPE_LABELS,
  fetchAuditFlagFilterOptions,
  fetchAuditFlagSummary,
  fetchAuditFlags,
  runAuditScan,
  type AuditFlag,
  type AuditFlagFilters,
  type AuditFlagPriority,
  type AuditFlagStatus,
  type AuditFlagType,
} from '../../lib/auditFlagsApi'
import { formatDateTime } from '../../lib/format'

const PAGE_SIZE = 10
const EXPORT_LIMIT = 100
const EXPORT_MAX_ROWS = 5000
const SEARCH_DEBOUNCE_MS = 300

const FLAG_TYPE_OPTIONS = Object.entries(FLAG_TYPE_LABELS) as [AuditFlagType, string][]
const PRIORITY_OPTIONS: AuditFlagPriority[] = ['HIGH', 'MEDIUM', 'LOW']
const STATUS_OPTIONS: AuditFlagStatus[] = ['OPEN', 'UNDER_REVIEW', 'RESOLVED', 'DISMISSED']

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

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

const fetchAllForExport = async (filters: Omit<AuditFlagFilters, 'page' | 'limit'>) => {
  const rows: AuditFlag[] = []
  for (let page = 1; rows.length < EXPORT_MAX_ROWS; page++) {
    const result = await fetchAuditFlags({ ...filters, page, limit: EXPORT_LIMIT })
    rows.push(...result.items)
    if (rows.length >= result.total || result.items.length === 0) break
  }
  return rows
}

const exportToCsv = (flags: AuditFlag[]) => {
  const header = ['Flag', 'Employee', 'Employee Code', 'Department', 'Date', 'Type', 'Priority', 'Status', 'Assigned To', 'Reason']
  const rows = flags.map((flag) => [
    flag.reference,
    flag.employeeName,
    flag.employeeCode,
    flag.departmentName ?? '',
    flag.attendanceDate,
    FLAG_TYPE_LABELS[flag.flagType],
    flag.priority,
    flag.status,
    flag.assignedTo ?? '',
    flag.reason,
  ])
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')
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
  const { hasPermission } = useAuth()
  const canManage = hasPermission('audit-flags:manage')
  const [page, setPage] = useState(1)
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [exporting, setExporting] = useState(false)
  const [flagType, setFlagType] = useState<AuditFlagType | ''>('')
  const [priority, setPriority] = useState<AuditFlagPriority | ''>('')
  const [status, setStatus] = useState<AuditFlagStatus | ''>('')
  const [departmentId, setDepartmentId] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
  const [selectedFlag, setSelectedFlag] = useState<AuditFlag | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), SEARCH_DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [search])

  const filters = {
    search: debouncedSearch || undefined,
    flagType: flagType || undefined,
    priority: priority || undefined,
    status: status || undefined,
    departmentId: departmentId || undefined,
    fromDate: fromDate || undefined,
    toDate: toDate || undefined,
  }

  const { data: summary, isLoading: summaryLoading } = useQuery({
    queryKey: ['audit-flags', 'summary'],
    queryFn: fetchAuditFlagSummary,
  })

  const { data: filterOptions } = useQuery({
    queryKey: ['audit-flags', 'filter-options'],
    queryFn: fetchAuditFlagFilterOptions,
    staleTime: 5 * 60_000,
  })

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['audit-flags', 'list', { ...filters, page }],
    queryFn: () => fetchAuditFlags({ ...filters, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const scanMutation = useMutation({
    mutationFn: () => runAuditScan(),
    onSuccess: (result) => {
      queryClient.invalidateQueries({ queryKey: ['audit-flags'] })
      toast.success(
        `Scan complete: ${result.created} new flag${result.created === 1 ? '' : 's'}` +
          (result.autoResolved ? `, ${result.autoResolved} auto-resolved` : ''),
      )
    },
    onError: (err) => toastApiError(err, 'Could not run the audit scan.'),
  })

  const handleExport = async () => {
    setExporting(true)
    try {
      exportToCsv(await fetchAllForExport(filters))
    } catch (err) {
      toastApiError(err, 'Could not export audit flags.')
    } finally {
      setExporting(false)
    }
  }

  const hasFilters = Boolean(search || flagType || priority || status || departmentId || fromDate || toDate)

  const resetFilters = () => {
    setSearch('')
    setDebouncedSearch('')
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
      <PageHeader
        title="Audit Flags"
        subtitle={
          summary?.lastScan
            ? `Review attendance and work-session records that require attention. Last scanned ${formatDateTime(summary.lastScan.finishedAt)}.`
            : 'Review attendance and work-session records that require attention.'
        }
        actions={
          <>
            {canManage && (
              <button
                type="button"
                onClick={() => scanMutation.mutate()}
                disabled={scanMutation.isPending}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
              >
                <ScanSearch size={15} className={scanMutation.isPending ? 'animate-pulse' : undefined} />
                {scanMutation.isPending ? 'Scanning…' : 'Run Scan'}
              </button>
            )}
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
              onClick={() => void handleExport()}
              disabled={!data || data.total === 0 || exporting}
              className="flex items-center gap-1.5 rounded-lg border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:opacity-50"
            >
              <Download size={15} />
              {exporting ? 'Exporting…' : 'Export'}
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
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={Flag}
          tone="warning"
          value={summaryLoading ? '—' : (summary?.openCount ?? 0)}
          label="Open flags"
          sublabel="Needs review"
        />
        <StatTile
          icon={AlertTriangle}
          tone="danger"
          value={summaryLoading ? '—' : (summary?.highPriorityOpenCount ?? 0)}
          label="High priority"
          sublabel="Requires action"
        />
        <StatTile
          icon={CheckCircle2}
          tone="success"
          value={summaryLoading ? '—' : (summary?.resolvedThisMonthCount ?? 0)}
          label="Resolved"
          sublabel="This month"
        />
        <StatTile
          icon={Users}
          tone="info"
          value={summaryLoading ? '—' : (summary?.employeesWithOpenFlagsCount ?? 0)}
          label="Employees"
          sublabel="With open flags"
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
            className={`${inputClass} w-full sm:w-48`}
          />
          <select
            value={flagType}
            onChange={(event) => {
              setFlagType(event.target.value as AuditFlagType | '')
              setPage(1)
            }}
            className={`${inputClass} sm:max-w-44`}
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
            {(filterOptions?.departments ?? []).map((department) => (
              <option key={department.id} value={department.id}>
                {department.name}
              </option>
            ))}
          </select>
          <div className="flex items-center gap-1.5">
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
          </div>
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
            <CheckCircle2 size={28} className="text-success-text" />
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
        <AuditFlagDetailDrawer
          key={selectedFlag.id}
          flag={selectedFlag}
          canManage={canManage}
          assignees={filterOptions?.assignees ?? []}
          onClose={() => setSelectedFlag(null)}
          onUpdate={handleUpdateFlag}
        />
      )}
    </div>
  )
}

const AuditFlagsPage = () => (
  <RequirePermission permission="audit-flags:read">
    <AuditFlagsPageContent />
  </RequirePermission>
)

export default AuditFlagsPage
