import { Download, FileText, Mail, Phone, Send } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import Avatar from '../../components/ui/Avatar'
import { EmptyState } from '../../components/ui/States'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import { formatInr, mockInvoiceRecords } from '../../lib/invoiceMockData'

const DETAIL_TABS = ['Timeline', 'Payments', 'Notes', 'Activity'] as const
type DetailTab = (typeof DETAIL_TABS)[number]

const InvoiceDetailPage = () => {
  const { invoiceNo } = useParams<{ invoiceNo: string }>()
  const [tab, setTab] = useState<DetailTab>('Timeline')

  const invoice = mockInvoiceRecords.find((i) => i.invoiceNo === invoiceNo)

  if (!invoice) {
    return (
      <div className="space-y-6">
        <InvoiceBreadcrumb trail={[{ label: 'Invoices', to: '/invoice-billing/invoices' }, 'Not found']} />
        <Card className="flex flex-col items-center gap-2 px-5 py-14 text-center">
          <p className="text-body-semibold text-on-surface">Invoice not found</p>
          <p className="text-caption text-on-surface-variant">This invoice may have been removed.</p>
          <Link to="/invoice-billing/invoices" className="mt-2 text-sm font-semibold text-primary hover:underline">
            Back to Invoices
          </Link>
        </Card>
      </div>
    )
  }

  const gstAmount = Math.round(invoice.amount * (invoice.gstRate / 100))
  const total = invoice.amount + gstAmount - invoice.discount
  const balanceDue = total - invoice.amountPaid

  return (
    <div className="space-y-6">
      <InvoiceBreadcrumb trail={[{ label: 'Invoices', to: '/invoice-billing/invoices' }, invoice.invoiceNo]} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-page-title text-on-surface">{invoice.invoiceNo}</h1>
          <Badge status={invoice.status} />
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
          >
            <FileText size={15} />
            View Invoice PDF
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-4 py-2 text-sm font-semibold text-on-surface"
          >
            <Download size={15} />
            Download PDF
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
          >
            <Send size={15} />
            Send
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="flex flex-col gap-gutter lg:col-span-8">
          <Card>
            <div className="flex items-center justify-between">
              <h2 className="text-section-heading text-on-surface">Client</h2>
              <div className="text-right">
                <p className="text-sm font-semibold text-on-surface">{invoice.invoiceDate}</p>
                <p className="text-xs text-on-surface-variant">Invoice Date</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <Avatar name={invoice.client} size="md" />
              <div className="min-w-0">
                <p className="truncate text-body-semibold text-on-surface">{invoice.client}</p>
                <p className="truncate text-caption text-on-surface-variant">{invoice.clientIndustryLabel}</p>
              </div>
            </div>
            <div className="mt-3 space-y-1.5 text-sm text-on-surface-variant">
              <p className="flex items-center gap-2">
                <Mail size={14} className="shrink-0" />
                {invoice.contactEmail}
              </p>
              <p className="flex items-center gap-2">
                <Phone size={14} className="shrink-0" />
                {invoice.contactPhone}
              </p>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border-base pt-4">
              <div>
                <p className="text-xs text-on-surface-variant">Project</p>
                <p className="text-sm font-medium text-on-surface">{invoice.project}</p>
              </div>
              <div>
                <p className="text-xs text-on-surface-variant">Due Date</p>
                <p className="text-sm font-medium text-on-surface">{invoice.dueDate}</p>
              </div>
            </div>
          </Card>

          <Card>
            <h2 className="text-section-heading text-on-surface">Billing Summary</h2>
            <div className="mt-4 space-y-1.5 text-sm">
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Subtotal</span>
                <span className="text-on-surface">{formatInr(invoice.amount)}</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>GST ({invoice.gstRate}%)</span>
                <span className="text-on-surface">{formatInr(gstAmount)}</span>
              </div>
              <div className="flex items-center justify-between text-on-surface-variant">
                <span>Discount</span>
                <span className="text-on-surface">{formatInr(invoice.discount)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-border-base pt-2 text-body-semibold text-on-surface">
                <span>Total</span>
                <span>{formatInr(total)}</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-on-surface-variant">Amount Paid</span>
                <span className="font-semibold text-success-text">{formatInr(invoice.amountPaid)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-on-surface-variant">Balance Due</span>
                <span className={`font-semibold ${balanceDue > 0 ? 'text-danger-text' : 'text-on-surface'}`}>
                  {formatInr(balanceDue)}
                </span>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-0 lg:col-span-4">
          <div className="flex items-center gap-4 border-b border-border-base px-5 pt-5 text-sm">
            {DETAIL_TABS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`border-b-2 pb-3 font-semibold transition-colors ${
                  tab === t ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab !== 'Timeline' ? (
            <div className="p-5">
              <EmptyState message={`No ${tab.toLowerCase()} to show yet.`} />
            </div>
          ) : (
            <ol className="space-y-4 p-5">
              {invoice.timeline.map((event, index) => (
                <li key={`${event.label}-${event.timestamp}`} className="relative flex gap-3 pl-1">
                  {index < invoice.timeline.length - 1 && (
                    <span className="absolute left-[5px] top-4 h-full w-px bg-border-base" aria-hidden="true" />
                  )}
                  <span
                    className={`relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${
                      event.tone === 'success' ? 'bg-success' : 'bg-info'
                    }`}
                  />
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-body-semibold text-on-surface">{event.label}</p>
                      <p className="text-caption text-on-surface-variant">{event.timestamp}</p>
                    </div>
                    {event.amount !== undefined && (
                      <span className="shrink-0 text-sm font-semibold text-on-surface">{formatInr(event.amount)}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>
    </div>
  )
}

export default InvoiceDetailPage
