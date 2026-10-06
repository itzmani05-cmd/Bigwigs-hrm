import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { differenceInCalendarDays } from 'date-fns'
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  CreditCard,
  Download,
  FileText,
  Info,
  Mail,
  MoreHorizontal,
  Pencil,
  Phone,
  Send,
  Trash2,
  type LucideIcon,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { Card } from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { Modal } from '../../components/ui/Modal'
import { useBillingAccess } from '../../components/invoiceBilling/useBillingAccess'
import { ErrorState } from '../../components/ui/States'
import { DetailPageSkeleton } from '../../components/ui/Skeleton'
import InvoiceBreadcrumb from '../../components/invoiceBilling/InvoiceBreadcrumb'
import InvoiceFormModal from '../../components/invoiceBilling/InvoiceFormModal'
import InvoiceAuditTrail from '../../components/invoiceBilling/InvoiceAuditTrail'
import RecordPaymentModal from '../../components/invoiceBilling/RecordPaymentModal'
import { billingInputClass } from '../../components/invoiceBilling/formStyles'
import { useConfirm } from '../../context/confirmContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  PAYMENT_METHOD_LABEL,
  cancelInvoice,
  deleteInvoice,
  fetchInvoice,
  formatInr,
  invalidateBilling,
  invoiceQueryKey,
  openInvoicePdf,
  sendInvoice,
  type InvoiceDetail,
} from '../../lib/billingApi'
import { formatDate, formatDateTime } from '../../lib/format'

const outlineButton =
  'flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low disabled:opacity-50'
const primaryButton =
  'flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50'

const CancelInvoiceModal = ({
  invoiceNo,
  pending,
  onConfirm,
  onClose,
}: {
  invoiceNo: string
  pending: boolean
  onConfirm: (reason: string) => void
  onClose: () => void
}) => {
  const [reason, setReason] = useState('')
  return (
    <Modal title={`Cancel ${invoiceNo}?`} subtitle="The invoice stays on record but no longer counts as billed." onClose={onClose}>
      <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Reason (optional)</label>
      <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} className={billingInputClass} />
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Keep Invoice
        </button>
        <button
          type="button"
          onClick={() => onConfirm(reason.trim())}
          disabled={pending}
          className="rounded-lg bg-danger px-4 py-2 text-sm font-semibold text-on-primary transition disabled:opacity-50"
        >
          {pending ? 'Cancelling...' : 'Cancel Invoice'}
        </button>
      </div>
    </Modal>
  )
}

interface MenuItem {
  label: string
  icon: LucideIcon
  onClick: () => void
  danger?: boolean
  disabled?: boolean
}

/** Small "⋯" menu for the less common actions. */
const MoreMenu = ({ items }: { items: MenuItem[] }) => {
  const [open, setOpen] = useState(false)
  if (items.length === 0) return null
  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`${outlineButton} px-2.5`}
        aria-label="More actions"
        aria-expanded={open}
      >
        <MoreHorizontal size={16} />
      </button>
      {open && (
        <>
          <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} aria-hidden="true" />
          <div className="absolute right-0 z-40 mt-1 w-48 overflow-hidden rounded-lg border border-border-base bg-surface py-1 shadow-lg">
            {items.map((item) => (
              <button
                key={item.label}
                type="button"
                disabled={item.disabled}
                onClick={() => {
                  setOpen(false)
                  item.onClick()
                }}
                className={`flex w-full items-center gap-2 px-3 py-2 text-left text-sm transition hover:bg-surface-container-low disabled:opacity-50 ${
                  item.danger ? 'text-danger-text' : 'text-on-surface'
                }`}
              >
                <item.icon size={15} />
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

const BANNER_TONES = {
  info: 'border-info/20 bg-info/5 text-info-text',
  danger: 'border-danger/20 bg-danger/5 text-danger-text',
  success: 'border-success/20 bg-success/5 text-success-text',
  neutral: 'border-border-base bg-surface-container-low text-on-surface-variant',
} as const

const Banner = ({ tone, icon: Icon, children }: { tone: keyof typeof BANNER_TONES; icon: LucideIcon; children: ReactNode }) => (
  <div className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${BANNER_TONES[tone]}`}>
    <Icon size={18} className="mt-0.5 shrink-0" />
    <div className="min-w-0">{children}</div>
  </div>
)

/** One line telling the user where this invoice stands and what to do next. */
const StatusBanner = ({ invoice }: { invoice: InvoiceDetail }) => {
  switch (invoice.status) {
    case 'DRAFT':
      return (
        <Banner tone="info" icon={Info}>
          <span className="font-semibold">This invoice is a draft.</span> It doesn't count in your totals yet. Click{' '}
          <span className="font-semibold">Send</span> once it's ready to bill the client.
        </Banner>
      )
    case 'OVERDUE':
      return (
        <Banner tone="danger" icon={AlertTriangle}>
          <span className="font-semibold">
            Overdue by {invoice.daysOverdue} {invoice.daysOverdue === 1 ? 'day' : 'days'}.
          </span>{' '}
          {formatInr(invoice.balanceDue)} is still due since {formatDate(invoice.dueDate)}.
        </Banner>
      )
    case 'PAID':
      return (
        <Banner tone="success" icon={CheckCircle2}>
          <span className="font-semibold">Paid in full</span>
          {invoice.paidAt ? ` on ${formatDate(invoice.paidAt)}.` : '.'}
        </Banner>
      )
    case 'CANCELLED':
      return (
        <Banner tone="neutral" icon={Ban}>
          <span className="font-semibold">Cancelled{invoice.cancelledAt ? ` on ${formatDate(invoice.cancelledAt)}` : ''}.</span>{' '}
          {invoice.cancellationReason ? `Reason: ${invoice.cancellationReason}` : 'It no longer counts as billed.'}
        </Banner>
      )
    default:
      return null
  }
}

const dueLabel = (invoice: InvoiceDetail) => {
  if (invoice.status === 'PAID') return { text: 'Paid', tone: 'text-success-text' }
  if (invoice.status === 'CANCELLED') return { text: 'Cancelled', tone: 'text-on-surface-variant' }
  if (invoice.daysOverdue > 0) return { text: `${invoice.daysOverdue} days overdue`, tone: 'text-danger-text' }
  const days = differenceInCalendarDays(new Date(`${invoice.dueDate}T00:00:00`), new Date())
  if (days === 0) return { text: 'Due today', tone: 'text-warning-text' }
  if (days > 0) return { text: `Due in ${days} ${days === 1 ? 'day' : 'days'}`, tone: days <= 3 ? 'text-warning-text' : 'text-on-surface-variant' }
  return { text: 'Past due', tone: 'text-danger-text' }
}

const TIMELINE_DOT: Record<'success' | 'info' | 'danger', string> = {
  success: 'bg-success',
  info: 'bg-info',
  danger: 'bg-danger',
}

const InvoiceDetailPage = () => {
  const { invoiceNo = '' } = useParams<{ invoiceNo: string }>()
  const [pdfBusy, setPdfBusy] = useState<'view' | 'download' | null>(null)
  const [dialog, setDialog] = useState<'edit' | 'cancel' | 'payment' | null>(null)
  const queryClient = useQueryClient()
  const navigate = useNavigate()
  const confirm = useConfirm()
  const can = useBillingAccess()

  const { data: invoice, isLoading, error } = useQuery({
    queryKey: invoiceQueryKey(invoiceNo),
    queryFn: () => fetchInvoice(invoiceNo),
    enabled: Boolean(invoiceNo),
    retry: (count, err) => !(axios.isAxiosError(err) && err.response?.status === 404) && count < 2,
  })

  const sendMutation = useMutation({
    mutationFn: () => sendInvoice(invoiceNo),
    onSuccess: (updated) => {
      queryClient.setQueryData(invoiceQueryKey(invoiceNo), updated)
      invalidateBilling(queryClient)
      toast.success(`Invoice ${updated.invoiceNo} marked as sent`)
    },
    onError: (err) => toastApiError(err, 'Could not send the invoice.'),
  })

  const cancelMutation = useMutation({
    mutationFn: (reason: string) => cancelInvoice(invoiceNo, reason || undefined),
    onSuccess: (updated) => {
      queryClient.setQueryData(invoiceQueryKey(invoiceNo), updated)
      invalidateBilling(queryClient)
      setDialog(null)
      toast.success(`Invoice ${updated.invoiceNo} cancelled`)
    },
    onError: (err) => toastApiError(err, 'Could not cancel the invoice.'),
  })

  const deleteMutation = useMutation({
    mutationFn: () => deleteInvoice(invoiceNo),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: invoiceQueryKey(invoiceNo) })
      invalidateBilling(queryClient)
      toast.success(`Draft ${invoiceNo} deleted`)
      navigate('/invoice-billing/invoices')
    },
    onError: (err) => toastApiError(err, 'Could not delete the invoice.'),
  })

  const handlePdf = async (download: boolean) => {
    setPdfBusy(download ? 'download' : 'view')
    try {
      await openInvoicePdf(invoiceNo, download)
    } catch (err) {
      toastApiError(err, 'Could not load the invoice PDF.')
    } finally {
      setPdfBusy(null)
    }
  }

  if (isLoading) return <DetailPageSkeleton label="Loading invoice" />

  if (!invoice) {
    const notFound = axios.isAxiosError(error) && error.response?.status === 404
    return (
      <div className="space-y-6">
        <InvoiceBreadcrumb trail={[{ label: 'Invoices', to: '/invoice-billing/invoices' }, 'Not found']} />
        {error && !notFound ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load this invoice.')} />
        ) : (
          <Card className="flex flex-col items-center gap-2 px-5 py-14 text-center">
            <p className="text-body-semibold text-on-surface">Invoice not found</p>
            <p className="text-caption text-on-surface-variant">This invoice may have been removed.</p>
            <Link to="/invoice-billing/invoices" className="mt-2 text-sm font-semibold text-primary hover:underline">
              Back to Invoices
            </Link>
          </Card>
        )}
      </div>
    )
  }

  const { client } = invoice
  const isDraft = invoice.status === 'DRAFT'
  const isCancelled = invoice.status === 'CANCELLED'
  const canTakePayment = can.createPayment && ['SENT', 'PARTIALLY_PAID', 'OVERDUE'].includes(invoice.status)
  const paidPct = invoice.grandTotal > 0 ? Math.min(100, Math.round((invoice.amountPaid / invoice.grandTotal) * 100)) : 0
  const due = dueLabel(invoice)
  const hasLineDiscount = invoice.items.some((item) => item.discount > 0)
  const livePayments = invoice.payments.filter((p) => p.status === 'COMPLETED' || p.status === 'PENDING')

  const deleteDraft = async () => {
    const ok = await confirm({
      title: `Delete draft ${invoice.invoiceNo}?`,
      message: 'The draft and its line items will be removed permanently. This cannot be undone.',
      confirmLabel: 'Delete Draft',
    })
    if (ok) deleteMutation.mutate()
  }

  const moreItems: MenuItem[] = [
    { label: pdfBusy === 'download' ? 'Downloading...' : 'Download PDF', icon: Download, onClick: () => handlePdf(true), disabled: pdfBusy !== null },
    ...(!isDraft && !isCancelled && can.cancelInvoice ? [{ label: 'Cancel Invoice', icon: Ban, onClick: () => setDialog('cancel'), danger: true }] : []),
    ...(isDraft && can.deleteInvoice ? [{ label: 'Delete Draft', icon: Trash2, onClick: deleteDraft, danger: true, disabled: deleteMutation.isPending }] : []),
  ]

  return (
    <div className="space-y-5">
      <InvoiceBreadcrumb trail={[{ label: 'Invoices', to: '/invoice-billing/invoices' }, invoice.invoiceNo]} />

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-page-title text-on-surface">{invoice.invoiceNo}</h1>
            <Badge status={invoice.status} />
          </div>
          <p className="mt-1 text-sm text-on-surface-variant">
            Billed to{' '}
            <Link to={`/invoice-billing/clients/${client.id}`} className="font-semibold text-on-surface hover:text-primary hover:underline">
              {client.name}
            </Link>{' '}
            · Issued {formatDate(invoice.invoiceDate)}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {!isCancelled && can.updateInvoice && (
            <button type="button" onClick={() => setDialog('edit')} className={outlineButton}>
              <Pencil size={15} />
              Edit
            </button>
          )}
          <button type="button" onClick={() => handlePdf(false)} disabled={pdfBusy !== null} className={outlineButton}>
            <FileText size={15} />
            {pdfBusy === 'view' ? 'Opening...' : 'View PDF'}
          </button>
          <MoreMenu items={moreItems} />
          {isDraft && can.sendInvoice && (
            <button type="button" onClick={() => sendMutation.mutate()} disabled={sendMutation.isPending} className={primaryButton}>
              <Send size={15} />
              {sendMutation.isPending ? 'Sending...' : 'Send Invoice'}
            </button>
          )}
          {canTakePayment && (
            <button type="button" onClick={() => setDialog('payment')} className={primaryButton}>
              <CreditCard size={15} />
              Record Payment
            </button>
          )}
        </div>
      </div>

      <StatusBanner invoice={invoice} />

      {/* Amounts at a glance */}
      <Card className="p-0">
        <div className="grid grid-cols-2 divide-border-base lg:grid-cols-4 lg:divide-x">
          {[
            { label: 'Invoice Total', value: formatInr(invoice.grandTotal), tone: 'text-on-surface' },
            { label: 'Paid', value: formatInr(invoice.amountPaid), tone: 'text-success-text' },
            {
              label: 'Balance Due',
              value: formatInr(invoice.balanceDue),
              tone: invoice.balanceDue > 0 && !isCancelled ? 'text-danger-text' : 'text-on-surface',
            },
            { label: 'Due Date', value: formatDate(invoice.dueDate), tone: 'text-on-surface', sub: due },
          ].map((tile) => (
            <div key={tile.label} className="px-5 py-4">
              <p className="text-xs font-medium text-on-surface-variant">{tile.label}</p>
              <p className={`mt-1 text-xl font-bold ${tile.tone}`}>{tile.value}</p>
              {tile.sub && <p className={`mt-0.5 text-xs font-semibold ${tile.sub.tone}`}>{tile.sub.text}</p>}
            </div>
          ))}
        </div>
        {!isDraft && !isCancelled && (
          <div className="border-t border-border-base px-5 py-3">
            <div className="flex items-center justify-between text-xs text-on-surface-variant">
              <span>Payment progress</span>
              <span className="font-semibold text-on-surface">{paidPct}% paid</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-container-high">
              <div
                className={`h-full rounded-full transition-all ${paidPct >= 100 ? 'bg-success' : 'bg-primary'}`}
                style={{ width: `${paidPct}%` }}
              />
            </div>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 items-start gap-gutter lg:grid-cols-12">
        {/* The invoice itself */}
        <Card className="p-0 lg:col-span-8">
          <div className="grid grid-cols-1 gap-5 border-b border-border-base p-5 sm:grid-cols-2">
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Bill To</p>
              <Link
                to={`/invoice-billing/clients/${client.id}`}
                className="mt-1.5 block truncate text-body-semibold text-on-surface hover:text-primary hover:underline"
              >
                {client.name}
              </Link>
              {client.contactPerson && <p className="text-sm text-on-surface-variant">Attn: {client.contactPerson}</p>}
              {client.billingAddressLines.length > 0 && (
                <p className="mt-1 text-sm text-on-surface-variant">
                  {client.billingAddressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              )}
              {client.gstin && <p className="mt-1 text-sm text-on-surface-variant">GSTIN: {client.gstin}</p>}
              <div className="mt-2 space-y-1 text-sm text-on-surface-variant">
                {client.email && (
                  <p className="flex items-center gap-2 truncate">
                    <Mail size={14} className="shrink-0" />
                    {client.email}
                  </p>
                )}
                {client.phone && (
                  <p className="flex items-center gap-2">
                    <Phone size={14} className="shrink-0" />
                    {client.phone}
                  </p>
                )}
              </div>
            </div>

            <dl className="grid grid-cols-2 content-start gap-x-4 gap-y-3 text-sm sm:justify-self-end sm:text-right">
              <div>
                <dt className="text-xs text-on-surface-variant">Invoice No</dt>
                <dd className="font-semibold text-on-surface">{invoice.invoiceNo}</dd>
              </div>
              <div>
                <dt className="text-xs text-on-surface-variant">Status</dt>
                <dd>
                  <Badge status={invoice.status} />
                </dd>
              </div>
              <div>
                <dt className="text-xs text-on-surface-variant">Invoice Date</dt>
                <dd className="font-medium text-on-surface">{formatDate(invoice.invoiceDate)}</dd>
              </div>
              <div>
                <dt className="text-xs text-on-surface-variant">Due Date</dt>
                <dd className="font-medium text-on-surface">{formatDate(invoice.dueDate)}</dd>
              </div>
              {invoice.projects.length > 0 && (
                <div className="col-span-2">
                  <dt className="text-xs text-on-surface-variant">{invoice.projects.length === 1 ? 'Project' : 'Projects'}</dt>
                  <dd className="font-medium text-on-surface">{invoice.projects.map((p) => p.name).join(', ')}</dd>
                </div>
              )}
            </dl>
          </div>

          {/* Line items */}
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-sm">
              <thead className="bg-surface-container-low text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-2.5 text-left">#</th>
                  <th className="px-3 py-2.5 text-left">Description</th>
                  <th className="px-3 py-2.5 text-right">Qty</th>
                  <th className="px-3 py-2.5 text-right">Rate</th>
                  {hasLineDiscount && <th className="px-3 py-2.5 text-right">Discount</th>}
                  <th className="px-3 py-2.5 text-right">GST</th>
                  <th className="px-5 py-2.5 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {invoice.items.map((item, index) => (
                  <tr key={item.id} className="align-top">
                    <td className="px-5 py-3 text-on-surface-variant">{index + 1}</td>
                    <td className="min-w-[200px] px-3 py-3">
                      <p className="font-medium text-on-surface">{item.description}</p>
                      {item.project && <p className="text-xs text-on-surface-variant">{item.project.name}</p>}
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-right text-on-surface">{item.quantity}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-right text-on-surface">{formatInr(item.unitRate)}</td>
                    {hasLineDiscount && (
                      <td className="whitespace-nowrap px-3 py-3 text-right text-on-surface-variant">
                        {item.discount > 0 ? `− ${formatInr(item.discount)}` : '—'}
                      </td>
                    )}
                    <td className="whitespace-nowrap px-3 py-3 text-right text-on-surface-variant">
                      <span className="block">{item.taxRate}%</span>
                      <span className="text-xs">{formatInr(item.lineTax)}</span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right font-semibold text-on-surface">
                      {formatInr(item.lineTotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals + notes */}
          <div className="flex flex-col-reverse gap-5 border-t border-border-base p-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 space-y-3 text-sm sm:max-w-[55%]">
              {invoice.notes && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Notes</p>
                  <p className="mt-1 whitespace-pre-wrap text-on-surface">{invoice.notes}</p>
                </div>
              )}
              {invoice.terms && (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-on-surface-variant">Terms</p>
                  <p className="mt-1 whitespace-pre-wrap text-on-surface">{invoice.terms}</p>
                </div>
              )}
            </div>
            <dl className="w-full space-y-1.5 text-sm sm:w-72">
              <div className="flex justify-between text-on-surface-variant">
                <dt>Subtotal</dt>
                <dd className="text-on-surface">{formatInr(invoice.subtotal)}</dd>
              </div>
              {invoice.discountTotal > 0 && (
                <div className="flex justify-between text-on-surface-variant">
                  <dt>Discount</dt>
                  <dd className="text-on-surface">− {formatInr(invoice.discountTotal)}</dd>
                </div>
              )}
              <div className="flex justify-between text-on-surface-variant">
                <dt>{invoice.taxRate !== null ? `GST (${invoice.taxRate}%)` : 'GST'}</dt>
                <dd className="text-on-surface">{formatInr(invoice.taxTotal)}</dd>
              </div>
              <div className="flex justify-between border-t border-border-base pt-2 text-base font-bold text-on-surface">
                <dt>Total</dt>
                <dd>{formatInr(invoice.grandTotal)}</dd>
              </div>
              {invoice.amountPaid > 0 && (
                <div className="flex justify-between text-on-surface-variant">
                  <dt>Paid</dt>
                  <dd className="font-semibold text-success-text">− {formatInr(invoice.amountPaid)}</dd>
                </div>
              )}
              <div className="flex justify-between rounded-lg bg-surface-container-low px-3 py-2 font-bold">
                <dt className="text-on-surface">Balance Due</dt>
                <dd className={invoice.balanceDue > 0 && !isCancelled ? 'text-danger-text' : 'text-on-surface'}>
                  {formatInr(invoice.balanceDue)}
                </dd>
              </div>
            </dl>
          </div>
        </Card>

        <div className="flex flex-col gap-gutter lg:col-span-4">
          {/* Payments */}
          <Card className="p-0">
            <div className="flex items-center justify-between gap-2 border-b border-border-base px-5 py-3.5">
              <h2 className="text-section-heading text-on-surface">Payments</h2>
              {canTakePayment && (
                <button
                  type="button"
                  onClick={() => setDialog('payment')}
                  className="text-caption font-semibold text-primary hover:underline"
                >
                  + Record
                </button>
              )}
            </div>
            {invoice.payments.length === 0 ? (
              <p className="px-5 py-6 text-center text-sm text-on-surface-variant">
                {isDraft ? 'Send the invoice to start taking payments.' : 'No payments recorded yet.'}
              </p>
            ) : (
              <ul className="divide-y divide-border-base">
                {invoice.payments.map((payment) => (
                  <li key={payment.paymentId} className="flex items-start justify-between gap-2 px-5 py-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-semibold text-on-surface">{payment.paymentNo}</p>
                      <p className="text-caption text-on-surface-variant">
                        {formatDate(payment.paymentDate)} · {PAYMENT_METHOD_LABEL[payment.method] ?? payment.method}
                      </p>
                      {payment.referenceNo && <p className="truncate text-caption text-on-surface-variant">Ref {payment.referenceNo}</p>}
                    </div>
                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span
                        className={`font-semibold ${
                          payment.status === 'COMPLETED'
                            ? 'text-on-surface'
                            : payment.status === 'PENDING'
                              ? 'text-on-surface-variant'
                              : 'text-on-surface-variant line-through'
                        }`}
                      >
                        {formatInr(payment.amountApplied)}
                      </span>
                      <Badge status={payment.status} />
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {livePayments.length > 0 && (
              <div className="flex justify-between border-t border-border-base px-5 py-3 text-sm">
                <span className="text-on-surface-variant">Total paid</span>
                <span className="font-bold text-success-text">{formatInr(invoice.amountPaid)}</span>
              </div>
            )}
          </Card>

          {/* Activity */}
          <Card className="p-0">
            <div className="border-b border-border-base px-5 py-3.5">
              <h2 className="text-section-heading text-on-surface">Activity</h2>
            </div>
            <ol className="space-y-4 p-5">
              {invoice.timeline.map((event, index) => (
                <li key={`${event.type}-${event.timestamp}-${index}`} className="relative flex gap-3 pl-1">
                  {index < invoice.timeline.length - 1 && (
                    <span className="absolute left-[5px] top-4 h-full w-px bg-border-base" aria-hidden="true" />
                  )}
                  <span className={`relative z-10 mt-1 h-2.5 w-2.5 shrink-0 rounded-full ${TIMELINE_DOT[event.tone]}`} />
                  <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-on-surface">{event.label}</p>
                      <p className="text-caption text-on-surface-variant">
                        {formatDateTime(event.timestamp)}
                        {event.reference && ` · ${event.reference}`}
                      </p>
                    </div>
                    {event.amount !== undefined && (
                      <span className="shrink-0 text-sm font-semibold text-on-surface">{formatInr(event.amount)}</span>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <InvoiceAuditTrail invoiceNo={invoice.invoiceNo} />
        </div>
      </div>

      {dialog === 'edit' && <InvoiceFormModal invoice={invoice} onClose={() => setDialog(null)} />}
      {dialog === 'payment' && (
        <RecordPaymentModal initialClientId={invoice.client.id} initialInvoiceId={invoice.id} onClose={() => setDialog(null)} />
      )}
      {dialog === 'cancel' && (
        <CancelInvoiceModal
          invoiceNo={invoice.invoiceNo}
          pending={cancelMutation.isPending}
          onConfirm={(reason) => cancelMutation.mutate(reason)}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  )
}

export default InvoiceDetailPage
