import { format } from 'date-fns'
import { CalendarClock, Clock3, FileText, IndianRupee, MoreHorizontal, Plus, ShieldAlert, Wallet } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import TrendStatCard from '../../components/ui/TrendStatCard'
import PageHeader from '../../components/ui/PageHeader'
import InvoiceStatusDonut from '../../components/invoiceBilling/InvoiceStatusDonut'
import RevenueBarChart from '../../components/invoiceBilling/RevenueBarChart'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import {
  formatInr,
  invoiceStatusBreakdown,
  mockInvoices,
  revenueTrendChart,
  totalInvoicesCount,
  upcomingDueDates,
} from '../../lib/invoiceMockData'

const TABS = ['Recent Invoices', 'Overdue Invoices', 'Recent Payments'] as const
type Tab = (typeof TABS)[number]

const InvoiceOverviewPage = () => {
  const [tab, setTab] = useState<Tab>('Recent Invoices')

  const tableRows =
    tab === 'Recent Invoices'
      ? mockInvoices.slice(0, 5)
      : tab === 'Overdue Invoices'
        ? mockInvoices.filter((invoice) => invoice.status === 'OVERDUE').slice(0, 5)
        : mockInvoices.filter((invoice) => invoice.status === 'PAID').slice(0, 5)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Invoice & Billing"
        subtitle="Manage clients, create invoices, track payments and monitor your revenue."
        actions={
          <>
            <span className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface">
              <CalendarClock size={16} className="text-on-surface-variant" />
              {format(new Date(), 'MMM yyyy')}
            </span>
            <Link
              to="/invoice-billing/invoices"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Create Invoice
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <TrendStatCard
          icon={FileText}
          tone="primary"
          label="Total Invoiced"
          value={formatInr(1248000)}
          trendDirection="up"
          trendValue="12%"
          note="vs last month"
        />
        <TrendStatCard
          icon={Wallet}
          tone="success"
          label="Total Paid"
          value={formatInr(932000)}
          trendDirection="up"
          trendValue="8%"
          note="vs last month"
        />
        <TrendStatCard
          icon={Clock3}
          tone="warning"
          label="Outstanding"
          value={formatInr(316000)}
          trendDirection="flat"
          trendValue="0%"
          note="11 invoices"
        />
        <TrendStatCard
          icon={ShieldAlert}
          tone="danger"
          label="Overdue"
          value={formatInr(120000)}
          trendDirection="up"
          trendValue="25%"
          note="4 invoices"
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <RevenueBarChart title="Revenue Trend" data={revenueTrendChart} />
        </Card>

        <Card className="lg:col-span-3">
          <InvoiceStatusDonut data={invoiceStatusBreakdown} total={totalInvoicesCount} />
        </Card>

        <Card className="lg:col-span-4">
          <SectionHeader title="Upcoming Due Dates" action={<ViewAllLink to="/invoice-billing/invoices" />} />
          <div className="mt-3 flex flex-col divide-y divide-border-base">
            {upcomingDueDates.map((due) => (
              <div key={`${due.client}-${due.day}`} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-surface-container-high">
                  <span className="text-sm font-bold leading-tight text-on-surface">{due.day}</span>
                  <span className="text-[10px] uppercase text-on-surface-variant">{due.month}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body-semibold text-on-surface">{due.client}</p>
                  <p className="text-caption text-on-surface-variant">{formatInr(due.amount)}</p>
                </div>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                    due.daysLeft <= 3 ? 'bg-danger/10 text-danger-text' : 'bg-warning/10 text-warning-text'
                  }`}
                >
                  {due.daysLeft} days left
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-0">
          <div className="flex items-center gap-4 text-sm">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`border-b-2 pb-3 font-semibold transition-colors ${
                  tab === t
                    ? 'border-primary text-primary'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <Link to="/invoice-billing/invoices" className="pb-3 text-caption font-semibold text-primary hover:underline">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
              <tr>
                <th className="px-5 py-3">#</th>
                <th className="px-5 py-3">Invoice No</th>
                <th className="px-5 py-3">Client</th>
                <th className="px-5 py-3">Project</th>
                <th className="px-5 py-3">Invoice Date</th>
                <th className="px-5 py-3">Due Date</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-base">
              {tableRows.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-5 py-8 text-center text-on-surface-variant">
                    No invoices to show.
                  </td>
                </tr>
              ) : (
                tableRows.map((invoice, index) => (
                  <tr key={invoice.invoiceNo} className="hover:bg-surface-container-low">
                    <td className="px-5 py-3 text-on-surface-variant">{index + 1}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{invoice.invoiceNo}</td>
                    <td className="px-5 py-3 text-on-surface">{invoice.client}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.project}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.invoiceDate}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{invoice.dueDate}</td>
                    <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(invoice.amount)}</td>
                    <td className="px-5 py-3">
                      <Badge status={invoice.status} />
                    </td>
                    <td className="px-5 py-3 text-right">
                      <button
                        type="button"
                        className="rounded-md p-1.5 text-on-surface-variant transition hover:bg-surface-container-low hover:text-on-surface"
                        aria-label="Row actions"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Onboarding prompt — only while there are no invoices yet. */}
      {mockInvoices.length === 0 && (
        <Card className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <IndianRupee size={26} />
            </span>
            <div>
              <p className="text-body-semibold text-on-surface">Get paid faster with automated invoices</p>
              <p className="text-sm text-on-surface-variant">
                Create professional invoices, send to clients, track payments and never miss a due date.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/invoice-billing/invoices"
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              Create your first invoice
            </Link>
          </div>
        </Card>
      )}
    </div>
  )
}

export default InvoiceOverviewPage
