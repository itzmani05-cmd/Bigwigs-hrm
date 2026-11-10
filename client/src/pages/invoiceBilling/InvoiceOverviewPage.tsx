import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { CalendarClock, FileText, Hourglass, IndianRupee, Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { buttonClass } from '../../components/ui/Button'
import Tabs from '../../components/ui/Tabs'
import { tableClass, tableFrameClass, tbodyClass, tdClass, thClass, theadClass, trClass } from '../../components/ui/tableStyles'
import StatTile from '../../components/ui/StatTile'
import PageHeader from '../../components/ui/PageHeader'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { CardSkeleton, ChartSkeleton, ListSkeleton, StatTilesSkeleton } from '../../components/ui/Skeleton'
import RevenueTrend from '../../components/invoiceBilling/RevenueTrend'
import SectionHeader, { ViewAllLink } from '../../components/invoiceBilling/SectionHeader'
import { getApiErrorMessage } from '../../lib/api'
import { PAYMENT_METHOD_LABEL, fetchBillingOverview, formatInr, trendOf } from '../../lib/billingApi'
import { formatDate } from '../../lib/format'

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
          <span className="flex h-9 items-center gap-2 rounded-control border border-border-base bg-surface-container-lowest px-3 text-sm font-semibold tabular-nums text-on-surface">
            <CalendarClock size={16} className="text-on-surface-variant" />
            {format(new Date(), 'MMM yyyy')}
          </span>
          {can.createInvoice && (
            <Link to="/invoice-billing/invoices?new=1" className={buttonClass()}>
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
      <div className="space-y-4">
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
      <div className="space-y-4">
        {header}
        <ErrorState message={getApiErrorMessage(error, 'Could not load the billing overview.')} />
      </div>
    )
  }

  const { summary } = data
  const invoiceRows = tab === 'Recent Invoices' ? data.recentInvoices : data.overdueInvoices

  return (
    <div className="space-y-4">
      {header}

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile
          label="Invoiced This Month"
          icon={FileText}
          value={formatInr(summary.totalInvoiced.value)}
          sublabel="vs last month"
          trend={trendOf(summary.totalInvoiced.changePct)}
        />
        <StatTile
          label="Received This Month"
          icon={IndianRupee}
          tone="success"
          value={formatInr(summary.totalPaid.value)}
          sublabel="vs last month"
          trend={trendOf(summary.totalPaid.changePct)}
        />
        <StatTile
          label="Outstanding"
          icon={Hourglass}
          tone="warning"
          value={formatInr(summary.outstanding.value)}
          sublabel={`${summary.outstanding.count} open invoices`}
        />
        <StatTile
          label="Overdue"
          icon={CalendarClock}
          value={formatInr(summary.overdue.value)}
          sublabel={`${summary.overdue.count} invoices`}
          alert={summary.overdue.count > 0}
        />
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <RevenueTrend title={`Revenue Trend ${new Date().getFullYear()}`} data={data.revenueTrend.items} />
        </Card>

        <Card className="lg:col-span-5">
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
                  <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-control bg-surface-container-high">
                    <span className="text-sm font-bold leading-tight tabular-nums text-on-surface">{format(new Date(due.dueDate), 'dd')}</span>
                    <span className="text-[11px] uppercase text-on-surface-variant">{format(new Date(due.dueDate), 'MMM')}</span>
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

      <div className={tableFrameClass}>
        <div className="flex flex-wrap items-end justify-between gap-x-3 border-b border-border-base px-4">
          <Tabs
            className="border-b-0"
            tabs={TABS.map((t) => ({ id: t, label: t }))}
            value={tab}
            onChange={setTab}
          />
          <Link
            to={tab === 'Recent Payments' ? '/invoice-billing/payments' : '/invoice-billing/invoices'}
            className="pb-3 text-caption font-semibold text-primary hover:underline"
          >
            View All
          </Link>
        </div>
        {tab === 'Recent Payments' ? (
          data.recentPayments.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-on-surface-variant">No payments yet.</p>
          ) : (
            <>
              <ul className="divide-y divide-border-base lg:hidden">
                {data.recentPayments.map((payment) => (
                  <li key={payment.id} className="px-4 py-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="font-semibold tabular-nums text-on-surface">{payment.paymentNo}</p>
                        <p className="text-sm text-on-surface">{payment.client.name}</p>
                      </div>
                      <Badge status={payment.status} />
                    </div>
                    <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-on-surface-variant">
                      <span className="tabular-nums">
                        {formatDate(payment.paymentDate)} · {PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}
                      </span>
                      <span className="text-sm font-semibold tabular-nums text-on-surface">{formatInr(payment.amount)}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="hidden overflow-x-auto table-scroll lg:block">
                <table className={tableClass}>
                  <thead className={theadClass}>
                    <tr>
                      <th className={thClass}>Payment No</th>
                      <th className={thClass}>Client</th>
                      <th className={thClass}>Date</th>
                      <th className={thClass}>Method</th>
                      <th className={`${thClass} text-right`}>Amount</th>
                      <th className={thClass}>Status</th>
                    </tr>
                  </thead>
                  <tbody className={tbodyClass}>
                    {data.recentPayments.map((payment) => (
                      <tr key={payment.id} className={trClass}>
                        <td className={`${tdClass} whitespace-nowrap font-semibold tabular-nums text-on-surface`}>{payment.paymentNo}</td>
                        <td className={`${tdClass} text-on-surface`}>{payment.client.name}</td>
                        <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>{formatDate(payment.paymentDate)}</td>
                        <td className={`${tdClass} text-on-surface-variant`}>{PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}</td>
                        <td className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}>{formatInr(payment.amount)}</td>
                        <td className={tdClass}>
                          <Badge status={payment.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )
        ) : invoiceRows.length === 0 ? (
          <p className="px-4 py-8 text-center text-sm text-on-surface-variant">
            {tab === 'Overdue Invoices' ? 'No overdue invoices.' : 'No invoices yet.'}
          </p>
        ) : (
          <>
            <ul className="divide-y divide-border-base lg:hidden">
              {invoiceRows.map((invoice) => (
                <li key={invoice.id} className="px-4 py-3">
                  <div className="flex items-start justify-between gap-3">
                    <Link to={`/invoice-billing/invoices/${invoice.invoiceNo}`} className="font-semibold tabular-nums text-primary hover:underline">
                      {invoice.invoiceNo}
                    </Link>
                    <Badge status={invoice.status} />
                  </div>
                  <p className="text-sm text-on-surface">{invoice.client.name}</p>
                  <p className="text-xs text-on-surface-variant">{invoice.projects.map((p) => p.name).join(', ') || '—'}</p>
                  <div className="mt-1 flex items-baseline justify-between gap-3 text-xs text-on-surface-variant">
                    <span className="tabular-nums">Due {formatDate(invoice.dueDate)}</span>
                    <span className="text-sm font-semibold tabular-nums text-on-surface">{formatInr(invoice.grandTotal)}</span>
                  </div>
                </li>
              ))}
            </ul>
            <div className="hidden overflow-x-auto table-scroll lg:block">
              <table className={tableClass}>
                <thead className={theadClass}>
                  <tr>
                    <th className={thClass}>Invoice No</th>
                    <th className={thClass}>Client</th>
                    <th className={thClass}>Project</th>
                    <th className={thClass}>Invoice Date</th>
                    <th className={thClass}>Due Date</th>
                    <th className={`${thClass} text-right`}>Amount</th>
                    <th className={thClass}>Status</th>
                  </tr>
                </thead>
                <tbody className={tbodyClass}>
                  {invoiceRows.map((invoice) => (
                    <tr key={invoice.id} className={trClass}>
                      <td className={`${tdClass} whitespace-nowrap`}>
                        <Link to={`/invoice-billing/invoices/${invoice.invoiceNo}`} className="font-semibold tabular-nums text-primary hover:underline">
                          {invoice.invoiceNo}
                        </Link>
                      </td>
                      <td className={`${tdClass} text-on-surface`}>{invoice.client.name}</td>
                      <td className={`${tdClass} text-on-surface-variant`}>{invoice.projects.map((p) => p.name).join(', ') || '—'}</td>
                      <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>{formatDate(invoice.invoiceDate)}</td>
                      <td className={`${tdClass} whitespace-nowrap tabular-nums text-on-surface-variant`}>{formatDate(invoice.dueDate)}</td>
                      <td className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}>{formatInr(invoice.grandTotal)}</td>
                      <td className={tdClass}>
                        <Badge status={invoice.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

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
                Create an invoice, then record payments as they come in.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {can.createInvoice && (
              <Link
                to="/invoice-billing/invoices?new=1"
                className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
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
