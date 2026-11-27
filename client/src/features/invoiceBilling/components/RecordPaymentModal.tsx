import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/shared/components/ui/Modal'
import { toastApiError } from '@/shared/api/client'
import {
  PAYMENT_METHOD_LABEL,
  createPayment,
  fetchClientOptions,
  fetchOpenInvoices,
  formatInr,
  invalidateBilling,
  todayKey,
  type PaymentDetail,
  type PaymentMethod,
} from '@/features/invoiceBilling/api/billing'
import { formatDate } from '@/shared/utils/format'
import {
  billingInputClass as inputClass,
  billingLabelClass as labelClass,
} from '@/features/invoiceBilling/utils/formStyles'

const round2 = (value: number) => Math.round(value * 100) / 100
const num = (value: string) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

interface RecordPaymentModalProps {
  initialClientId?: string
  /** Applies the payment to this invoice, prefilled with its balance. */
  initialInvoiceId?: string
  onClose: () => void
  onRecorded?: (payment: PaymentDetail) => void
}

const RecordPaymentModal = ({ initialClientId, initialInvoiceId, onClose, onRecorded }: RecordPaymentModalProps) => {
  const queryClient = useQueryClient()
  const [clientId, setClientId] = useState(initialClientId ?? '')
  const [paymentDate, setPaymentDate] = useState(todayKey())
  const [amount, setAmount] = useState('')
  const [method, setMethod] = useState<PaymentMethod>('BANK_TRANSFER')
  const [pending, setPending] = useState(false)
  const [referenceNo, setReferenceNo] = useState('')
  const [notes, setNotes] = useState('')
  /** invoiceId -> amount typed for it */
  const [applied, setApplied] = useState<Record<string, string>>({})
  const [prefilled, setPrefilled] = useState(false)

  const clientsQuery = useQuery({ queryKey: ['clients', 'options', 'all'], queryFn: () => fetchClientOptions(false) })
  const openQuery = useQuery({
    queryKey: ['invoices', 'open', clientId],
    queryFn: () => fetchOpenInvoices(clientId),
    enabled: Boolean(clientId),
  })
  const openInvoices = openQuery.data ?? []

  // Coming from an invoice: pay off its balance by default, once its balance has loaded.
  if (!prefilled && initialInvoiceId && openQuery.data) {
    const invoice = openQuery.data.find((i) => i.id === initialInvoiceId)
    if (invoice) {
      setAmount(String(invoice.balanceDue))
      setApplied({ [invoice.id]: String(invoice.balanceDue) })
    }
    setPrefilled(true)
  }

  const allocatedTotal = round2(Object.values(applied).reduce((sum, v) => sum + num(v), 0))
  const unallocated = round2(num(amount) - allocatedTotal)

  const changeClient = (id: string) => {
    setClientId(id)
    setApplied({})
  }

  /** Spreads the amount over open invoices, oldest due date first (like the server's auto-allocate). */
  const autoFill = () => {
    let remaining = num(amount)
    const next: Record<string, string> = {}
    for (const invoice of openInvoices) {
      if (remaining <= 0) break
      const take = round2(Math.min(invoice.balanceDue, remaining))
      if (take > 0) next[invoice.id] = String(take)
      remaining = round2(remaining - take)
    }
    setApplied(next)
  }

  const mutation = useMutation({
    mutationFn: createPayment,
    onSuccess: (payment) => {
      invalidateBilling(queryClient)
      toast.success(`Payment ${payment.paymentNo} recorded`)
      onRecorded?.(payment)
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not record the payment.'),
  })

  const validationError = (() => {
    if (!clientId) return 'Select a client.'
    if (!paymentDate) return 'Set the payment date.'
    if (!pending && paymentDate > todayKey()) return 'A future-dated payment must be recorded as pending.'
    if (num(amount) <= 0) return 'Enter the amount received.'
    for (const invoice of openInvoices) {
      const value = num(applied[invoice.id] ?? '')
      if (value < 0) return `${invoice.invoiceNo}: amount cannot be negative.`
      if (value > invoice.balanceDue) return `${invoice.invoiceNo} has only ${formatInr(invoice.balanceDue)} due.`
    }
    if (unallocated < 0) return 'Applied amounts add up to more than the payment.'
    return null
  })()

  const submit = () => {
    if (validationError) {
      toast.error(validationError)
      return
    }
    mutation.mutate({
      clientId,
      paymentDate,
      amount: num(amount),
      method,
      status: pending ? 'PENDING' : 'COMPLETED',
      referenceNo: referenceNo.trim() || undefined,
      notes: notes.trim() || undefined,
      allocations: Object.entries(applied)
        .filter(([, value]) => num(value) > 0)
        .map(([invoiceId, value]) => ({ invoiceId, amount: num(value) })),
    })
  }

  const clients = clientsQuery.data ?? []

  return (
    <Modal
      title="Record Payment"
      subtitle="Log money received from a client."
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Client</label>
            <select
              value={clientId}
              onChange={(e) => changeClient(e.target.value)}
              disabled={Boolean(initialInvoiceId)}
              className={inputClass}
            >
              <option value="">{clientsQuery.isLoading ? 'Loading clients...' : 'Select a client'}</option>
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Payment Date</label>
            <input
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Amount Received (₹)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Method</label>
            <select value={method} onChange={(e) => setMethod(e.target.value as PaymentMethod)} className={inputClass}>
              {Object.entries(PAYMENT_METHOD_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Reference No (optional)</label>
            <input
              value={referenceNo}
              onChange={(e) => setReferenceNo(e.target.value)}
              placeholder="UTR, UPI ref, cheque no..."
              className={inputClass}
            />
          </div>
          <label className="flex items-center gap-2 self-end pb-2 text-sm text-on-surface">
            <input type="checkbox" checked={pending} onChange={(e) => setPending(e.target.checked)} />
            Still clearing (record as pending)
          </label>
        </div>

        {clientId && (
          <div>
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-on-surface">Apply to Invoices</h3>
              {openInvoices.length > 0 && (
                <button
                  type="button"
                  onClick={autoFill}
                  disabled={num(amount) <= 0}
                  className="rounded-control px-2 py-1 text-sm font-semibold text-primary transition hover:bg-primary/10 disabled:opacity-50"
                >
                  Auto-fill oldest first
                </button>
              )}
            </div>
            {openQuery.isLoading ? (
              <p className="text-sm text-on-surface-variant">Loading open invoices...</p>
            ) : openInvoices.length === 0 ? (
              <p className="rounded-control bg-surface-container-low px-3 py-2 text-sm text-on-surface-variant">
                This client has no unpaid invoices. The payment will be kept as an advance.
              </p>
            ) : (
              <div className="divide-y divide-border-base rounded-control border border-border-base">
                {openInvoices.map((invoice) => (
                  <div key={invoice.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-on-surface">{invoice.invoiceNo}</p>
                      <p className="text-xs text-on-surface-variant">
                        Due {formatDate(invoice.dueDate)} · Balance {formatInr(invoice.balanceDue)}
                      </p>
                    </div>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={applied[invoice.id] ?? ''}
                      onChange={(e) => setApplied((current) => ({ ...current, [invoice.id]: e.target.value }))}
                      placeholder="0"
                      aria-label={`Amount for ${invoice.invoiceNo}`}
                      className={`${inputClass} max-w-[140px]`}
                    />
                  </div>
                ))}
              </div>
            )}
            <div className="mt-2 flex justify-end gap-4 text-sm text-on-surface-variant">
              <span>
                Applied <span className="font-semibold text-on-surface">{formatInr(allocatedTotal)}</span>
              </span>
              <span>
                Unallocated{' '}
                <span className={`font-semibold ${unallocated < 0 ? 'text-danger-text' : 'text-on-surface'}`}>
                  {formatInr(unallocated)}
                </span>
              </span>
            </div>
          </div>
        )}

        <div>
          <label className={labelClass}>Notes (optional)</label>
          <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={submit}
          disabled={mutation.isPending}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? 'Saving...' : 'Record Payment'}
        </button>
      </div>
    </Modal>
  )
}

export default RecordPaymentModal
