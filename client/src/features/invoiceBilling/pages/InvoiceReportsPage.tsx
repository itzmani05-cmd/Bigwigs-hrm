import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Download, FolderKanban, Users } from 'lucide-react'
import { useState } from 'react'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card } from '@/shared/components/ui/Card'
import StatStrip, { changeChip } from '@/shared/components/ui/StatStrip'
import { useBillingAccess } from '@/features/invoiceBilling/hooks/useBillingAccess'
import { ErrorState } from '@/shared/components/ui/States'
import { statusDonutEntries } from '@/features/invoiceBilling/utils/invoiceStatusEntries'
import InvoiceStatusPanel from '@/features/invoiceBilling/components/InvoiceStatusPanel'
import RevenueTrend from '@/features/invoiceBilling/components/RevenueTrend'
import { selectClass } from '@/features/invoiceBilling/components/InvoiceFilterBar'
import SectionHeader from '@/features/invoiceBilling/components/SectionHeader'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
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
  type GroupBy,
  type InvoiceStatus,
  type ReportQuery,
} from '@/features/invoiceBilling/api/billing'
import type { PaginatedResult, Project } from '@/shared/types/api'
import PageHeader from '@/shared/components/ui/PageHeader'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { RevenueList } from '@/features/invoiceBilling/components/RevenueList'
import {
  EXPORTS,
  GROUP_BY_OPTIONS,
  PRESETS,
  labelClass,
  presetRange,
  type Preset,
} from '@/features/invoiceBilling/utils/reportPresets'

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
  const summaryQ = useQuery({
    queryKey: ['billing-reports', 'summary', query],
    queryFn: () => fetchBillingSummary(query),
    ...common,
  })
  const trendQ = useQuery({
    queryKey: ['billing-reports', 'trend', query],
    queryFn: () => fetchRevenueTrend(query),
    ...common,
  })
  const statusQ = useQuery({
    queryKey: ['billing-reports', 'status', query],
    queryFn: () => fetchStatusBreakdown(query),
    ...common,
  })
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
    queryFn: () =>
      api.get<PaginatedResult<Project>>('/projects', { params: { limit: 500 } }).then((res) => res.data.items),
    enabled: can.readProjects,
  })

  const summary = summaryQ.data
  const firstError = [summaryQ, trendQ, statusQ, byClientQ, byProjectQ, agingQ].find((q) => q.error)?.error
  const topClients = byClientQ.data?.items.slice(0, 5) ?? []
  const maxClientRevenue = Math.max(1, ...topClients.map((c) => c.totalInvoiced))

  const exportReport = async () => {
    setExporting(true)
    try {
      await downloadCsv(
        '/billing/reports/export',
        { ...query, type: exportType },
        `billing-${exportType}-${todayKey()}.csv`,
      )
    } catch (err) {
      toastApiError(err, 'Could not export the report.')
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="space-y-4">
      <PageHeader
        title="Reports"
        subtitle="Get detailed insights on invoices, payments, revenue and outstanding amounts."
        actions={
          <>
            <div className="filter-bar filter-bar--compact">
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
            </div>
            <button type="button" onClick={exportReport} disabled={exporting || !rangeValid} className={buttonClass()}>
              <Download size={16} />
              {exporting ? 'Exporting...' : 'Export CSV'}
            </button>
          </>
        }
      />

      <div className="rounded-surface border border-border-base bg-surface-container-lowest p-4">
        <div className="filter-bar filter-bar--compact grid grid-cols-2 gap-3 lg:grid-cols-7">
          <div className="col-span-2 lg:col-span-1">
            <label className={labelClass}>Period</label>
            <select
              value={preset}
              onChange={(e) => choosePreset(e.target.value as Preset)}
              aria-label="Period"
              className={`${selectClass} w-full`}
            >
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
              aria-label="From date"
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
              aria-label="To date"
              onChange={(e) => {
                setPreset('Custom')
                setRange((r) => ({ ...r, to: e.target.value }))
              }}
              className={`${selectClass} w-full`}
            />
          </div>
          <div>
            <label className={labelClass}>Client</label>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              aria-label="Client"
              className={`${selectClass} w-full`}
            >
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
            <select
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              aria-label="Project"
              className={`${selectClass} w-full`}
            >
              <option value="">All</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as '' | InvoiceStatus)}
              aria-label="Status"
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
            <select
              value={groupBy}
              onChange={(e) => setGroupBy(e.target.value as GroupBy)}
              aria-label="Group by"
              className={`${selectClass} w-full`}
            >
              {GROUP_BY_OPTIONS.map((g) => (
                <option key={g.value} value={g.value}>
                  {g.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {!rangeValid && (
          <p className="mt-2 text-sm text-danger-text">Pick a valid date range (From must be on or before To).</p>
        )}
      </div>

      {firstError && <ErrorState message={getApiErrorMessage(firstError, 'Could not load the report.')} />}

      <StatStrip
        items={[
          {
            label: 'Total invoiced',
            value: summary?.totalInvoiced.value ?? 0,
            format: 'currency',
            chip: summary ? changeChip(summary.totalInvoiced.changePct) : undefined,
            note: `${summary?.totalInvoiced.count ?? 0} invoices · vs previous period`,
          },
          {
            label: 'Total received',
            value: summary?.totalPaid.value ?? 0,
            format: 'currency',
            chip: summary ? changeChip(summary.totalPaid.changePct) : undefined,
            note: 'vs previous period',
          },
          {
            label: 'Outstanding today',
            value: summary?.outstanding.value ?? 0,
            format: 'currency',
            chip:
              (summary?.overdue.count ?? 0) > 0
                ? { text: `${summary?.overdue.count} overdue`, tone: 'bad' }
                : undefined,
            note:
              (summary?.overdue.count ?? 0) > 0
                ? `${formatInr(summary?.overdue.value ?? 0)} overdue`
                : 'Nothing overdue',
          },
        ]}
      />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <RevenueTrend title="Invoiced vs Received" data={trendQ.data?.items ?? []} heightClass="h-64" barSize={12} />
        </Card>

        <Card className="lg:col-span-4">
          <InvoiceStatusPanel
            data={statusDonutEntries(statusQ.data)}
            total={statusQ.data?.total ?? 0}
            heightClass="h-40"
            innerRadius={50}
            outerRadius={70}
          />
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
                    <span className="shrink-0 font-semibold tabular-nums text-on-surface">
                      {formatInr(entry.totalInvoiced)}
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-surface-container-high">
                    <GrowBar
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
            <div key={bucket.key} className="rounded-control bg-surface-container-low p-3">
              <p className="text-xs text-on-surface-variant">{bucket.label}</p>
              <p className="mt-1 text-lg font-bold tabular-nums text-on-surface">{formatInr(bucket.amount)}</p>
              <p className="text-xs text-on-surface-variant">{bucket.count} invoices</p>
            </div>
          ))}
          <div className="rounded-control bg-primary/10 p-3">
            <p className="text-xs text-on-surface-variant">Total Outstanding</p>
            <p className="mt-1 text-lg font-bold tabular-nums text-on-surface">{formatInr(agingQ.data?.total ?? 0)}</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default InvoiceReportsPage
