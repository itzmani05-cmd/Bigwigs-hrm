import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { Modal } from '@/shared/components/ui/Modal'
import { toastApiError } from '@/shared/api/client'
import {
  fetchOpenInvoices,
  formatInr,
  invalidateBilling,
  updatePaymentAllocations,
  type PaymentDetail,
} from '@/features/invoiceBilling/api/billing'
import { formatDate } from '@/shared/utils/format'
import { billingInputClass as inputClass } from '@/features/invoiceBilling/utils/formStyles'

const round2 = (value: number) => Math.round(value * 100) / 100
const num = (value: string) => {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

/**
 * Spends a payment's unallocated (advance) amount on the client's unpaid
 * invoices. The server replaces the payment's allocations with the list sent,
 * so allocations to invoices that are no longer open are kept as they are.
 */
const ApplyAdvanceModal = ({ payment, onClose }: { payment: PaymentDetail; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const { data: openInvoices = [], isLoading } = useQuery({
    queryKey: ['invoices', 'open', payment.client.id],
    queryFn: () => fetchOpenInvoices(payment.client.id),
  })

  const current = new Map(payment.allocations.map((a) => [a.invoiceId, a.amountApplied]))
  const openIds = new Set(openInvoices.map((i) => i.id))
  // Already-applied amounts to invoices that are now paid stay fixed.
  const fixed = payment.allocations.filter((a) => !openIds.has(a.invoiceId))
  const fixedTotal = fixed.reduce((sum, a) => sum + a.amountApplied, 0)

  /** invoiceId -> amount typed; starts from what this payment already applies. */
  const [applied, setApplied] = useState<Record<string, string>>(() =>
    Object.fromEntries(payment.allocations.map((a) => [a.invoiceId, String(a.amountApplied)])),
  )

  // An invoice can take its remaining balance, plus what this payment already
  // put on it when the payment is completed (a pending one isn't counted in the balance yet).
  const maxFor = (invoiceId: string, balanceDue: number) =>
    round2(balanceDue + (payment.status === 'COMPLETED' ? (current.get(invoiceId) ?? 0) : 0))

  const editableTotal = openInvoices.reduce((sum, inv) => sum + num(applied[inv.id] ?? ''), 0)
  const allocated = round2(fixedTotal + editableTotal)
  const remaining = round2(payment.amount - allocated)

  const autoFill = () => {
    let left = round2(payment.amount - fixedTotal)
    const next: Record<string, string> = {}
    for (const inv of openInvoices) {
      if (left <= 0) break
      const take = round2(Math.min(maxFor(inv.id, inv.balanceDue), left))
      if (take > 0) next[inv.id] = String(take)
      left = round2(left - take)
    }
    setApplied(next)
  }

  const mutation = useMutation({
    mutationFn: () =>
      updatePaymentAllocations(payment.paymentNo, [
        ...fixed.map((a) => ({ invoiceId: a.invoiceId, amount: a.amountApplied })),
        ...openInvoices
          .filter((inv) => num(applied[inv.id] ?? '') > 0)
          .map((inv) => ({ invoiceId: inv.id, amount: num(applied[inv.id] ?? '') })),
      ]),
    onSuccess: (updated) => {
      queryClient.setQueryData(['payments', 'detail', payment.paymentNo], updated)
      invalidateBilling(queryClient)
      toast.success(`Payment ${updated.paymentNo} applied to invoices`)
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not apply the payment.'),
  })

  const validationError = (() => {
    for (const inv of openInvoices) {
      const value = num(applied[inv.id] ?? '')
      if (value < 0) return `${inv.invoiceNo}: amount cannot be negative.`
      if (value > maxFor(inv.id, inv.balanceDue))
        return `${inv.invoiceNo} has only ${formatInr(maxFor(inv.id, inv.balanceDue))} due.`
    }
    if (remaining < 0) return 'Applied amounts add up to more than the payment.'
    return null
  })()

  const submit = () => {
    if (validationError) {
      toast.error(validationError)
      return
    }
    mutation.mutate()
  }

  return (
    <Modal
      title={`Apply ${payment.paymentNo} to Invoices`}
      subtitle={`${formatInr(payment.amount)} from ${payment.client.name} · ${formatInr(payment.unallocatedAmount)} not applied yet`}
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      <div className="space-y-4">
        {fixed.length > 0 && (
          <p className="rounded-control bg-surface-container-low px-3 py-2 text-sm text-on-surface-variant">
            Already applied to {fixed.map((a) => a.invoiceNo).join(', ')} ({formatInr(fixedTotal)}). That stays as it
            is.
          </p>
        )}

        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-on-surface">Unpaid invoices of {payment.client.name}</h3>
            {openInvoices.length > 0 && (
              <button
                type="button"
                onClick={autoFill}
                className="rounded-control px-2 py-1 text-sm font-semibold text-primary transition hover:bg-primary/10"
              >
                Auto-fill oldest first
              </button>
            )}
          </div>

          {isLoading ? (
            <p className="text-sm text-on-surface-variant">Loading invoices...</p>
          ) : openInvoices.length === 0 ? (
            <p className="rounded-control bg-surface-container-low px-3 py-3 text-sm text-on-surface-variant">
              This client has no unpaid invoices right now. Create and send an invoice first, then apply this advance to
              it.
            </p>
          ) : (
            <div className="divide-y divide-border-base rounded-control border border-border-base">
              {openInvoices.map((inv) => (
                <div key={inv.id} className="flex items-center gap-3 px-3 py-2 text-sm">
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-on-surface">{inv.invoiceNo}</p>
                    <p className="text-xs text-on-surface-variant">
                      Due {formatDate(inv.dueDate)} · Can take {formatInr(maxFor(inv.id, inv.balanceDue))}
                    </p>
                  </div>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={applied[inv.id] ?? ''}
                    onChange={(e) => setApplied((prev) => ({ ...prev, [inv.id]: e.target.value }))}
                    placeholder="0"
                    aria-label={`Amount for ${inv.invoiceNo}`}
                    className={`${inputClass} max-w-[140px]`}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-2 flex justify-end gap-4 text-sm text-on-surface-variant">
            <span>
              Applied <span className="font-semibold text-on-surface">{formatInr(allocated)}</span>
            </span>
            <span>
              Left as advance{' '}
              <span className={`font-semibold ${remaining < 0 ? 'text-danger-text' : 'text-on-surface'}`}>
                {formatInr(remaining)}
              </span>
            </span>
          </div>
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
          disabled={mutation.isPending || openInvoices.length === 0}
          className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
        >
          {mutation.isPending ? 'Saving...' : 'Apply'}
        </button>
      </div>
    </Modal>
  )
}

export default ApplyAdvanceModal
