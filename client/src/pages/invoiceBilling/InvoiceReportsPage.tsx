import { BarChart3, CalendarDays, ChevronDown, CreditCard, Download, FileText, Hourglass, Settings2, Users } from 'lucide-react'
import { useState } from 'react'
import { Card } from '../../components/ui/Card'
import TrendStatCard from '../../components/ui/TrendStatCard'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceStatusDonut from '../../components/invoiceBilling/InvoiceStatusDonut'
import RevenueBarChart from '../../components/invoiceBilling/RevenueBarChart'
import { selectClass } from '../../components/invoiceBilling/InvoiceFilterBar'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import {
  formatInr,
  mockClients,
  reportInvoiceStatusBreakdown,
  reportProjectOptions,
  reportTotalInvoices,
  revenueByClient,
  revenueTrendChart,
  topClientsByRevenue,
  topProjectsByRevenue,
} from '../../lib/invoiceMockData'

const REPORT_TYPES = ['Revenue Overview', 'Invoice Summary', 'Payment Summary', 'Client Summary', 'Aging Summary']
const GROUP_BY_OPTIONS = ['Day', 'Week', 'Month', 'Quarter']

const maxClientRevenue = Math.max(...revenueByClient.map((c) => c.amount))

const RevenueTable = ({ title, rows }: { title: string; rows: typeof topClientsByRevenue }) => (
  <Card className="p-0">
    <div className="p-5 pb-0">
      <SectionHeader title={title} action={<ViewAllLink />} />
    </div>
    <div className="mt-3 overflow-x-auto table-scroll">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
          <tr>
            <th className="px-5 py-3">#</th>
            <th className="px-5 py-3">{title.includes('Project') ? 'Project' : 'Client'}</th>
            <th className="px-5 py-3">Total Invoiced</th>
            <th className="px-5 py-3">Total Paid</th>
            <th className="px-5 py-3">Outstanding</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border-base">
          {rows.map((row, index) => (
            <tr key={row.name} className="hover:bg-surface-container-low">
              <td className="px-5 py-3 text-on-surface-variant">{index + 1}</td>
              <td className="px-5 py-3 font-semibold text-on-surface">{row.name}</td>
              <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.totalInvoiced)}</td>
              <td className="px-5 py-3 text-on-surface-variant">{formatInr(row.totalPaid)}</td>
              <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(row.outstanding)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="h-1" />
  </Card>
)

const InvoiceReportsPage = () => {
  const [reportType, setReportType] = useState(REPORT_TYPES[0])
  const [status, setStatus] = useState('')
  const [client, setClient] = useState('')
  const [project, setProject] = useState('')
  const [groupBy, setGroupBy] = useState('Month')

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
          <button
            type="button"
            className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface"
          >
            <CalendarDays size={16} className="text-on-surface-variant" />
            01 Sep 2026 – 30 Sep 2026
            <ChevronDown size={14} className="text-on-surface-variant" />
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <TrendStatCard
          icon={FileText}
          tone="primary"
          label="Total Invoiced"
          value={formatInr(4285000)}
          trendDirection="up"
          trendValue="12%"
          note="vs previous month"
        />
        <TrendStatCard
          icon={CreditCard}
          tone="success"
          label="Total Paid"
          value={formatInr(2860000)}
          trendDirection="up"
          trendValue="18%"
          note="vs previous month"
        />
        <TrendStatCard
          icon={Hourglass}
          tone="warning"
          label="Outstanding"
          value={formatInr(1045000)}
          trendDirection="up"
          trendValue="8%"
          note="vs previous month"
          pillTone="down"
        />
        <TrendStatCard
          icon={Users}
          tone="secondary"
          label="Total Clients"
          value="18"
          trendDirection="up"
          trendValue="20%"
          note="vs previous month"
        />
      </div>

      <Card>
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between">
          <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Report Type</label>
              <select value={reportType} onChange={(e) => setReportType(e.target.value)} className={`${selectClass} w-full`}>
                {REPORT_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Status</label>
              <select value={status} onChange={(e) => setStatus(e.target.value)} className={`${selectClass} w-full`}>
                <option value="">All</option>
                <option value="PAID">Paid</option>
                <option value="PARTIALLY_PAID">Partially Paid</option>
                <option value="PENDING">Pending</option>
                <option value="OVERDUE">Overdue</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Client</label>
              <select value={client} onChange={(e) => setClient(e.target.value)} className={`${selectClass} w-full`}>
                <option value="">All</option>
                {mockClients.map((c) => (
                  <option key={c.id} value={c.name}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Project</label>
              <select value={project} onChange={(e) => setProject(e.target.value)} className={`${selectClass} w-full`}>
                <option value="">All</option>
                {reportProjectOptions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Group By</label>
              <select value={groupBy} onChange={(e) => setGroupBy(e.target.value)} className={`${selectClass} w-full`}>
                {GROUP_BY_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            type="button"
            className="shrink-0 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            Generate Report
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <RevenueBarChart title="Revenue vs Payments" data={revenueTrendChart} heightClass="h-64" barSize={12} />
        </Card>

        <Card className="lg:col-span-4">
          <InvoiceStatusDonut
            data={reportInvoiceStatusBreakdown}
            total={reportTotalInvoices}
            heightClass="h-40"
            innerRadius={50}
            outerRadius={70}
          />
        </Card>

        <Card className="lg:col-span-3">
          <div className="flex items-center justify-between">
            <h2 className="text-section-heading text-on-surface">Revenue by Client</h2>
            <span className="flex items-center gap-1 text-caption font-semibold text-on-surface-variant">
              Top 5
              <ChevronDown size={13} />
            </span>
          </div>
          <div className="mt-4 space-y-4">
            {revenueByClient.map((entry) => (
              <div key={entry.client}>
                <div className="flex items-center justify-between text-sm">
                  <span className="truncate pr-2 text-on-surface-variant">{entry.client}</span>
                  <span className="shrink-0 font-semibold text-on-surface">{formatInr(entry.amount)}</span>
                </div>
                <div className="mt-1.5 h-2 rounded-full bg-surface-container-high">
                  <div
                    className="h-full rounded-full bg-primary"
                    style={{ width: `${Math.max(6, Math.round((entry.amount / maxClientRevenue) * 100))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
        <RevenueTable title="Top Clients by Revenue" rows={topClientsByRevenue} />
        <RevenueTable title="Top Projects by Revenue" rows={topProjectsByRevenue} />
      </div>

      <Card className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <BarChart3 size={22} />
          </span>
          <div>
            <p className="text-body-semibold text-on-surface">Need a custom report?</p>
            <p className="text-sm text-on-surface-variant">Generate custom reports with your preferred filters and date range.</p>
          </div>
        </div>
        <button
          type="button"
          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
        >
          <Settings2 size={16} />
          Create Custom Report
        </button>
      </Card>
    </div>
  )
}

export default InvoiceReportsPage
