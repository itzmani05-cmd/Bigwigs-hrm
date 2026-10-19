import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { CreditCard, Download, FileText, FolderKanban, Hourglass, Users } from 'lucide-react'
import { lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import StatTile from '../../components/ui/StatTile'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { ErrorState } from '../../components/ui/States'
import { ListSkeleton } from '../../components/ui/Skeleton'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import { statusDonutEntries } from '../../components/invoiceBilling/invoiceStatusEntries'
import LazyChart from '../../components/ui/LazyChart'
import { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import SectionHeader from '../../components/invoiceBilling/SectionHeader'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  INVOICE_STATUS_LABEL,
  downloadCsv,
  fetchAging,
  fetchBillingSummary,
  fetchClientOptions,
  fetchRevenueByClient,
  fetchRevenueByProject,
  fetchRevenueTrend,
  fetchStatusBreakdown,
  formatInr,
  todayKey,
  trendOf,
  type GroupBy,
  type InvoiceStatus,
  type ReportQuery,
  type RevenueRow,
} from '../../lib/billingApi'
import type { PaginatedResult, Project } from '../../types/api'

const InvoiceStatusDonut = lazy(() => import('../../components/invoiceBilling/InvoiceStatusDonut'))
const RevenueBarChart = lazy(() => import('../../components/invoiceBilling/RevenueBarChart'))

const GROUP_BY_OPTIONS: { value: GroupBy; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
  { value: 'quarter', label: 'Quarter' },
]

const EXPORTS = [
  { value: 'clients', label: 'Revenue by client' },
  { value: 'projects', label: 'Revenue by project' },
  { value: 'trend', label: 'Revenue trend' },
  { value: 'aging', label: 'Receivables aging' },
] as const

const PRESETS = ['This Month', 'Last Month', 'This Quarter', 'This Year', 'Custom'] as const
type Preset = (typeof PRESETS)[number]

const pad = (n: number) => String(n).padStart(2, '0')
const key = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

const presetRange = (preset: Exclude<Preset, 'Custom'>) => {
  const now = new Date()
  const y = now.getFullYear()
  const m = now.getMonth()
  switch (preset) {
    case 'This Month':
      return { from: key(new Date(y, m, 1)), to: key(new Date(y, m + 1, 0)) }
    case 'Last Month':
      return { from: key(new Date(y, m - 1, 1)), to: key(new Date(y, m, 0)) }
    case 'This Quarter': {
      const q = Math.floor(m / 3) * 3
      return { from: key(new Date(y, q, 1)), to: key(new Date(y, q + 3, 0)) }
    }
    case 'This Year':
      return { from: `${y}-01-01`, to: `${y}-12-31` }
  }
}

const labelClass = 'mb-1 block text-xs font-semibold text-on-surface-variant'

interface RevenueListProps {
  title: string
  icon: typeof Users
  rows: RevenueRow[] | undefined
  loading: boolean
  /** Where a row's name links to. */
  linkTo: (row: RevenueRow) => string
  emptyTitle: string
  emptyHint: string
}

/** Ranked revenue list: what was invoiced, and how much of it has been collected. */
const RevenueList = ({ title, icon: Icon, rows, loading, linkTo, emptyTitle, emptyHint }: RevenueListProps) => {
  const items = rows ?? []
  const totalInvoiced = items.reduce((sum, r) => sum + r.totalInvoiced, 0)
  const totalOutstanding = items.reduce((sum, r) => sum + r.outstanding, 0)

  return (
    <Card className="flex flex-col p-0">
      <div className="flex items-start justify-between gap-3 border-b border-border-base px-5 py-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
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
            <p className="text-sm font-bold text-on-surface">{formatInr(totalInvoiced)}</p>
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
                      <Link
                        to={linkTo(row)}
                        className="block truncate text-sm font-semibold text-on-surface hover:text-primary hover:underline"
                        title={row.name}
                      >
                        {row.name}
                      </Link>
                      <p className="text-caption text-on-surface-variant">
                        {row.invoiceCount} {row.invoiceCount === 1 ? 'invoice' : 'invoices'}
                      </p>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-sm font-bold text-on-surface">{formatInr(row.totalInvoiced)}</p>
                    <p className="text-caption text-on-surface-variant">invoiced</p>
                  </div>
                </div>

                <div className="mt-2.5 pl-9">
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface-container-high">
                    <div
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

const InvoiceReportsPage = () => {
  const can = useBillingAccess()
  const [preset, setPreset] = useState<Preset>('This Month')
  const [range, setRange] = useState(() => presetRange('This Month'))
  const [status, setStatus] = useState<'' | InvoiceStatus>('')
  const [clientId, setClientId] = useState('')
  const [projectId, setProjectId] = useState('')
  const [groupBy, setGroupBy] = useState<GroupBy>('week')
  const [exportType, setExportType] = useState<(typeof EXPORTS)[number]['value']>('clients')
  const [exporting, setExporting] = useState(false)

  const choosePreset = (value: Preset) => {
    setPreset(value)
    if (value === 'This Month' || value === 'Last Month') setGroupBy('week')
    if (value === 'This Quarter' || value === 'This Year') setGroupBy('month')
    if (value !== 'Custom') setRange(presetRange(value))
  }

  const rangeValid = Boolean(range.from && range.to && range.from <= range.to)
  const query: ReportQuery = {
    from: range.from,
    to: range.to,
    status: status || undefined,
    clientId: clientId || undefined,
    projectId: projectId || undefined,
    groupBy,
  }

  const common = { enabled: rangeValid, placeholderData: keepPreviousData }
  const summaryQ = useQuery({ queryKey: ['billing-reports', 'summary', query], queryFn: () => fetchBillingSummary(query), ...common })
  const trendQ = useQuery({ queryKey: ['billing-reports', 'trend', query], queryFn: () => fetchRevenueTrend(query), ...common })
  const statusQ = useQuery({ queryKey: ['billing-reports', 'status', query], queryFn: () => fetchStatusBreakdown(query), ...common })
  const byClientQ = useQuery({
    queryKey: ['billing-reports', 'by-client', query],
    queryFn: () => fetchRevenueByClient({ ...query, limit: 10 }),
    ...common,
  })
  const byProjectQ = useQuery({
    queryKey: ['billing-reports', 'by-project', query],
    queryFn: () => fetchRevenueByProject({ ...query, limit: 10 }),
    ...common,
  })
  const agingQ = useQuery({
    queryKey: ['billing-reports', 'aging', { clientId: query.clientId, projectId: query.projectId }],
    queryFn: () => fetchAging({ clientId: query.clientId, projectId: query.projectId }),
  })

  const { data: clients = [] } = useQuery({
    queryKey: ['clients', 'options', 'all'],
    queryFn: () => fetchClientOptions(false),
    enabled: can.readClients,
  })
  const { data: projects = [] } = useQuery({
    queryKey: ['projects', 'invoice-options'],
    queryFn: () => api.get<PaginatedResult<Project>>('/projects', { params: { limit: 500 } }).then((res) => res.data.items),
    enabled: can.readProjects,
  })

  const summary = summaryQ.data
  const firstError = [summaryQ, trendQ, statusQ, byClientQ, byProjectQ, agingQ].find((q) => q.error)?.error
  const topClients = byClientQ.data?.items.slice(0, 5) ?? []
  const maxClientRevenue = Math.max(1, ...topClients.map((c) => c.totalInvoiced))

  const exportReport = async () => {
    setExporting(true)
    try {
      await downloadCsv('/billing/reports/export', { ...query, type: exportType }, `billing-${exportType}-${todayKey()}.csv`)
    } catch (err) {
      toastApiError(err, 'Could not export the report.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <InvoiceBreadcrumb trail={['Reports']} />
          <h1 className="mt-1 text-page-title text-on-surface">Reports</h1>
          <p className="mt-1 text-sm text-on-surface-variant">
            Get detailed insights on invoices, payments, revenue and outstanding amounts.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <select
            value={exportType}
            onChange={(e) => setExportType(e.target.value as typeof exportType)}
            className={selectClass}
            aria-label="Report to export"
          >
            {EXPORTS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={exportReport}
            disabled={exporting || !rangeValid}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
          >
            <Download size={16} />
            {exporting ? 'Exporting...' : 'Export CSV'}
          </button>
        </div>
      </div>

      <Card>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
          <div>
            <label className={labelClass}>Period</label>
            <select value={preset} onChange={(e) => choosePreset(e.target.value as Preset)} className={`${selectClass} w-full`}>
              {PRESETS.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>From</label>
            <input
              type="date"
              value={range.from}
              onChange={(e) => {
                setPreset('Custom')
                setRange((r) => ({ ...r, from: e.target.value }))
              }}
              className={`${selectClass} w-full`}
            />
          </div>
          <div>
            <label className={labelClass}>To</label>
            <input
              type="date"
              value={range.to}
              min={range.from}
              onChange={(e) => {
                setPreset('Custom')
                setRange((r) => ({ ...r, to: e.target.value }))
              }}
              className={`${selectClass} w-full`}
            />
          </div>
          <div>
            <label className={labelClass}>Client</label>
            <select value={clientId} onChange={(e) => setClientId(e.target.value)} className={`${selectClass} w-full`}>
              <option value="">All</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Project</label>
            <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className={`${selectClass} w-full`}>
              <option value="">All</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as '' | InvoiceStatus)}
                className={`${selectClass} w-full`}
              >
                <option value="">Issued</option>
                {(Object.keys(INVOICE_STATUS_LABEL) as InvoiceStatus[]).map((s) => (
                  <option key={s} value={s}>
                    {INVOICE_STATUS_LABEL[s]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass}>Group By</label>
              <select value={groupBy} onChange={(e) => setGroupBy(e.target.value as GroupBy)} className={`${selectClass} w-full`}>
                {GROUP_BY_OPTIONS.map((g) => (
                  <option key={g.value} value={g.value}>
                    {g.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
        {!rangeValid && <p className="mt-2 text-sm text-danger-text">Pick a valid date range (From must be on or before To).</p>}
      </Card>

      {firstError && <ErrorState message={getApiErrorMessage(firstError, 'Could not load the report.')} />}

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FileText}
          tone="primary"
          label="Total Invoiced"
          value={formatInr(summary?.totalInvoiced.value ?? 0)}
          sublabel={`${summary?.totalInvoiced.count ?? 0} invoices · vs previous period`}
          trend={summary ? trendOf(summary.totalInvoiced.changePct) : undefined}
        />
        <StatTile
          icon={CreditCard}
          tone="success"
          label="Total Received"
          value={formatInr(summary?.totalPaid.value ?? 0)}
          sublabel="vs previous period"
          trend={summary ? trendOf(summary.totalPaid.changePct) : undefined}
        />
        <StatTile
          icon={Hourglass}
          tone="warning"
          label="Outstanding Today"
          value={formatInr(summary?.outstanding.value ?? 0)}
          sublabel={`${summary?.overdue.count ?? 0} overdue · ${formatInr(summary?.overdue.value ?? 0)}`}
        />
        <StatTile
          icon={Users}
          tone="secondary"
          label="Active Clients"
          value={`${summary?.clients.active ?? 0}`}
          sublabel={`${summary?.clients.new.value ?? 0} new in period`}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <LazyChart heightClass="h-64">
            <RevenueBarChart title="Invoiced vs Received" data={trendQ.data?.items ?? []} heightClass="h-64" barSize={12} />
          </LazyChart>
        </Card>

        <Card className="lg:col-span-4">
          <LazyChart heightClass="h-40">
            <InvoiceStatusDonut
              data={statusDonutEntries(statusQ.data)}
              total={statusQ.data?.total ?? 0}
              heightClass="h-40"
              innerRadius={50}
              outerRadius={70}
            />
          </LazyChart>
        </Card>

        <Card className="lg:col-span-3">
          <h2 className="text-section-heading text-on-surface">Top Clients</h2>
          {topClients.length === 0 ? (
            <p className="mt-4 text-sm text-on-surface-variant">No invoiced revenue in this period.</p>
          ) : (
            <div className="mt-4 space-y-4">
              {topClients.map((entry) => (
                <div key={entry.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="truncate pr-2 text-on-surface-variant">{entry.name}</span>
                    <span className="shrink-0 font-semibold text-on-surface">{formatInr(entry.totalInvoiced)}</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-surface-container-high">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${Math.max(6, Math.round((entry.totalInvoiced / maxClientRevenue) * 100))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
        <RevenueList
          title="Top Clients by Revenue"
          icon={Users}
          rows={byClientQ.data?.items}
          loading={byClientQ.isLoading}
          linkTo={(row) => `/invoice-billing/clients/${row.id}`}
          emptyTitle="No invoiced revenue"
          emptyHint="No invoices were issued to any client in this period. Try a wider date range."
        />
        <RevenueList
          title="Top Projects by Revenue"
          icon={FolderKanban}
          rows={byProjectQ.data?.items}
          loading={byProjectQ.isLoading}
          linkTo={(row) => `/projects/${row.id}`}
          emptyTitle="No project revenue yet"
          emptyHint={
            (byClientQ.data?.items.length ?? 0) > 0
              ? 'Your invoices have revenue, but none of their line items are linked to a project. Pick a project on each line item when creating or editing an invoice.'
              : 'No invoices were issued for any project in this period.'
          }
        />
      </div>

      <Card>
        <SectionHeader title="Receivables Aging (as of today)" />
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {(agingQ.data?.buckets ?? []).map((bucket) => (
            <div key={bucket.key} className="rounded-lg bg-surface-container-low p-3">
              <p className="text-xs text-on-surface-variant">{bucket.label}</p>
              <p className="mt-1 text-lg font-bold text-on-surface">{formatInr(bucket.amount)}</p>
              <p className="text-xs text-on-surface-variant">{bucket.count} invoices</p>
            </div>
          ))}
          <div className="rounded-lg bg-primary/10 p-3">
            <p className="text-xs text-on-surface-variant">Total Outstanding</p>
            <p className="mt-1 text-lg font-bold text-on-surface">{formatInr(agingQ.data?.total ?? 0)}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default InvoiceReportsPage
