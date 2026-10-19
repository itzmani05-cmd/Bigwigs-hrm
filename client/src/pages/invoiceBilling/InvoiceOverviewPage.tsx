import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { CalendarClock, Clock3, FileText, IndianRupee, Plus, ShieldAlert, Wallet } from 'lucide-react'
import { lazy, useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import StatTile from '../../components/ui/StatTile'
import PageHeader from '../../components/ui/PageHeader'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { CardSkeleton, ChartSkeleton, ListSkeleton, StatTilesSkeleton } from '../../components/ui/Skeleton'
import { statusDonutEntries } from '../../components/invoiceBilling/invoiceStatusEntries'
import LazyChart from '../../components/ui/LazyChart'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import { getApiErrorMessage } from '../../lib/api'
import { PAYMENT_METHOD_LABEL, fetchBillingOverview, formatInr, trendOf } from '../../lib/billingApi'
import { formatDate } from '../../lib/format'

const InvoiceStatusDonut = lazy(() => import('../../components/invoiceBilling/InvoiceStatusDonut'))
const RevenueBarChart = lazy(() => import('../../components/invoiceBilling/RevenueBarChart'))

const TABS = ['Recent Invoices', 'Overdue Invoices', 'Recent Payments'] as const
type Tab = (typeof TABS)[number]

const InvoiceOverviewPage = () => {
  const [tab, setTab] = useState<Tab>('Recent Invoices')
  const can = useBillingAccess()
  const { data, isLoading, error } = useQuery({ queryKey: ['billing-reports', 'overview'], queryFn: fetchBillingOverview })

  const header = (
    <PageHeader
      title="Invoice & Billing"
      subtitle="Manage clients, create invoices, track payments and monitor your revenue."
      actions={
        <>
          <span className="flex items-center gap-2 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface">
            <CalendarClock size={16} className="text-on-surface-variant" />
            {format(new Date(), 'MMM yyyy')}
          </span>
          {can.createInvoice && (
            <Link
              to="/invoice-billing/invoices?new=1"
              className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <Plus size={16} />
              Create Invoice
            </Link>
          )}
        </>
      }
    />
  )

  if (isLoading) {
    return (
      <div className="space-y-6">
        {header}
        <StatTilesSkeleton label="Loading billing overview" />
        <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
          <CardSkeleton className="lg:col-span-8" label="Loading billing overview">
            <ChartSkeleton label="Loading billing overview" />
          </CardSkeleton>
          <CardSkeleton className="lg:col-span-4" label="Loading billing overview">
            <ListSkeleton rows={5} label="Loading billing overview" />
          </CardSkeleton>
        </div>
      </div>
    )
  }
  if (!data) {
    return (
      <div className="space-y-6">
        {header}
        <ErrorState message={getApiErrorMessage(error, 'Could not load the billing overview.')} />
      </div>
    )
  }

  const { summary } = data
  const invoiceRows = tab === 'Recent Invoices' ? data.recentInvoices : data.overdueInvoices

  return (
    <div className="space-y-6">
      {header}

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          icon={FileText}
          tone="primary"
          label="Invoiced This Month"
          value={formatInr(summary.totalInvoiced.value)}
          sublabel="vs last month"
          trend={trendOf(summary.totalInvoiced.changePct)}
        />
        <StatTile
          icon={Wallet}
          tone="success"
          label="Received This Month"
          value={formatInr(summary.totalPaid.value)}
          sublabel="vs last month"
          trend={trendOf(summary.totalPaid.changePct)}
        />
        <StatTile
          icon={Clock3}
          tone="warning"
          label="Outstanding"
          value={formatInr(summary.outstanding.value)}
          sublabel={`${summary.outstanding.count} open invoices`}
        />
        <StatTile
          icon={ShieldAlert}
          tone="danger"
          label="Overdue"
          value={formatInr(summary.overdue.value)}
          sublabel={`${summary.overdue.count} invoices`}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <LazyChart heightClass="h-72">
            <RevenueBarChart title={`Revenue Trend ${new Date().getFullYear()}`} data={data.revenueTrend.items} />
          </LazyChart>
        </Card>

        <Card className="lg:col-span-3">
          <LazyChart>
            <InvoiceStatusDonut data={statusDonutEntries(data.statusBreakdown)} total={data.statusBreakdown.total} />
          </LazyChart>
        </Card>

        <Card className="lg:col-span-4">
          <SectionHeader title="Due in the Next 30 Days" action={<ViewAllLink to="/invoice-billing/invoices" />} />
          {data.upcomingDues.length === 0 ? (
            <EmptyState message="Nothing due in the next 30 days." />
          ) : (
            <div className="mt-3 flex flex-col divide-y divide-border-base">
              {data.upcomingDues.map((due) => (
                <Link
                  key={due.id}
                  to={`/invoice-billing/invoices/${due.invoiceNo}`}
                  className="flex items-center gap-3 py-3 first:pt-0 last:pb-0 hover:opacity-80"
                >
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg bg-surface-container-high">
                    <span className="text-sm font-bold leading-tight text-on-surface">{format(new Date(due.dueDate), 'dd')}</span>
                    <span className="text-[10px] uppercase text-on-surface-variant">{format(new Date(due.dueDate), 'MMM')}</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body-semibold text-on-surface">{due.client.name}</p>
                    <p className="text-caption text-on-surface-variant">
                      {due.invoiceNo} · {formatInr(due.balanceDue)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
                      due.daysLeft <= 3 ? 'bg-danger/10 text-danger-text' : 'bg-warning/10 text-warning-text'
                    }`}
                  >
                    {due.daysLeft === 0 ? 'Due today' : `${due.daysLeft} days left`}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </Card>
      </div>

      <Card className="p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 p-5 pb-0">
          <div className="flex items-center gap-4 overflow-x-auto text-sm">
            {TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`shrink-0 border-b-2 pb-3 font-semibold transition-colors ${
                  tab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <Link
            to={tab === 'Recent Payments' ? '/invoice-billing/payments' : '/invoice-billing/invoices'}
            className="pb-3 text-caption font-semibold text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        <div className="overflow-x-auto table-scroll">
          {tab === 'Recent Payments' ? (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Payment No</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-5 py-3">Method</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {data.recentPayments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-8 text-center text-on-surface-variant">
                      No payments yet.
                    </td>
                  </tr>
                ) : (
                  data.recentPayments.map((payment) => (
                    <tr key={payment.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3 font-semibold text-on-surface">{payment.paymentNo}</td>
                      <td className="px-5 py-3 text-on-surface">{payment.client.name}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(payment.paymentDate)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}</td>
                      <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(payment.amount)}</td>
                      <td className="px-5 py-3">
                        <Badge status={payment.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Invoice No</th>
                  <th className="px-5 py-3">Client</th>
                  <th className="px-5 py-3">Project</th>
                  <th className="px-5 py-3">Invoice Date</th>
                  <th className="px-5 py-3">Due Date</th>
                  <th className="px-5 py-3">Amount</th>
                  <th className="px-5 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {invoiceRows.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-5 py-8 text-center text-on-surface-variant">
                      {tab === 'Overdue Invoices' ? 'No overdue invoices.' : 'No invoices yet.'}
                    </td>
                  </tr>
                ) : (
                  invoiceRows.map((invoice) => (
                    <tr key={invoice.id} className="hover:bg-surface-container-low">
                      <td className="px-5 py-3">
                        <Link to={`/invoice-billing/invoices/${invoice.invoiceNo}`} className="font-semibold text-primary hover:underline">
                          {invoice.invoiceNo}
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-on-surface">{invoice.client.name}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{invoice.projects.map((p) => p.name).join(', ') || '—'}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(invoice.invoiceDate)}</td>
                      <td className="px-5 py-3 text-on-surface-variant">{formatDate(invoice.dueDate)}</td>
                      <td className="px-5 py-3 font-semibold text-on-surface">{formatInr(invoice.grandTotal)}</td>
                      <td className="px-5 py-3">
                        <Badge status={invoice.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      {/* Onboarding prompt — only while there are no invoices yet. */}
      {!data.hasInvoices && (
        <Card className="flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <IndianRupee size={26} />
            </span>
            <div>
              <p className="text-body-semibold text-on-surface">Get started with invoicing</p>
              <p className="text-sm text-on-surface-variant">
                Add a client, create an invoice, then record payments as they come in.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {can.createClient && (
              <Link
                to="/invoice-billing/clients"
                className="rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
              >
                Add a client
              </Link>
            )}
            {can.createInvoice && (
              <Link
                to="/invoice-billing/invoices?new=1"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                Create your first invoice
              </Link>
            )}
          </div>
        </Card>
      )}
    </div>
  )
}

export default InvoiceOverviewPage
