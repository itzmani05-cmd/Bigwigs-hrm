import {
  PAYMENT_METHOD_LABEL,
  deletePayment,
  fetchPayment,
  formatInr,
  invalidateBilling,
  type PaymentStatus,
  updatePaymentStatus,
} from '@/features/invoiceBilling/api/billing'
import ApplyAdvanceModal from '@/features/invoiceBilling/components/ApplyAdvanceModal'
import { useBillingAccess } from '@/features/invoiceBilling/hooks/useBillingAccess'
import { STATUS_LABEL, statusBadge } from '@/features/invoiceBilling/utils/paymentStatus'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import Badge from '@/shared/components/ui/Badge'
import { Card } from '@/shared/components/ui/Card'
import { CardSkeleton, DetailRowsSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { useConfirm } from '@/shared/context/confirmContext'
import { formatDate } from '@/shared/utils/format'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'sonner'

export const PaymentDetailPanel = ({ paymentNo, onDeleted }: { paymentNo: string; onDeleted: () => void }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const can = useBillingAccess()
  const [applying, setApplying] = useState(false)
  const {
    data: payment,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['payments', 'detail', paymentNo],
    queryFn: () => fetchPayment(paymentNo),
  })

  const statusMutation = useMutation({
    mutationFn: (status: PaymentStatus) => updatePaymentStatus(paymentNo, status),
    onSuccess: (updated) => {
      queryClient.setQueryData(['payments', 'detail', paymentNo], updated)
      invalidateBilling(queryClient)
      toast.success(`Payment ${updated.paymentNo} marked ${STATUS_LABEL[updated.status].toLowerCase()}`)
    },
    onError: (err) => toastApiError(err, 'Could not update the payment.'),
  })

  const deleteMutation = useMutation({
    mutationFn: () => deletePayment(paymentNo),
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: ['payments', 'detail', paymentNo] })
      invalidateBilling(queryClient)
      toast.success(`Payment ${paymentNo} deleted`)
      onDeleted()
    },
    onError: (err) => toastApiError(err, 'Could not delete the payment.'),
  })

  if (isLoading)
    return (
      <CardSkeleton label="Loading payment">
        <DetailRowsSkeleton label="Loading payment" />
      </CardSkeleton>
    )
  if (!payment) return <ErrorState message={getApiErrorMessage(error, 'Could not load this payment.')} />

  const badge = statusBadge(payment.status)
  // Money left over on a live payment can still be applied to the client's invoices.
  const canApply =
    can.updatePayment &&
    can.createPayment &&
    (payment.status === 'COMPLETED' || payment.status === 'PENDING') &&
    payment.unallocatedAmount > 0
  const busy = statusMutation.isPending || deleteMutation.isPending
  const markFailed = async () => {
    const ok = await confirm({
      title: `Mark ${payment.paymentNo} as failed?`,
      message:
        'Use this when the money never arrived, e.g. a bounced cheque. This is final and cannot be changed later.',
      confirmLabel: 'Mark Failed',
    })
    if (ok) statusMutation.mutate('FAILED')
  }

  const reversePayment = async () => {
    const ok = await confirm({
      title: `Reverse ${payment.paymentNo}?`,
      message: `Use this for a refund or chargeback. ${formatInr(payment.amount)} will no longer count as received, and the invoices it paid become unpaid again. This is final.`,
      confirmLabel: 'Reverse Payment',
    })
    if (ok) statusMutation.mutate('REVERSED')
  }

  const removePayment = async () => {
    const ok = await confirm({
      title: `Delete ${payment.paymentNo}?`,
      message: 'The pending payment will be removed permanently. This cannot be undone.',
      confirmLabel: 'Delete',
    })
    if (ok) deleteMutation.mutate()
  }

  return (
    <Card className="p-0">
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-on-surface-variant">{payment.paymentNo}</p>
            <p className="mt-0.5 text-2xl font-bold text-on-surface">{formatInr(payment.amount)}</p>
          </div>
          <Badge status={badge.status} label={badge.label} />
        </div>
        <dl className="mt-4 space-y-2.5 text-sm">
          {[
            ['Client', payment.client.name],
            ['Payment Date', formatDate(payment.paymentDate)],
            ['Method', PAYMENT_METHOD_LABEL[payment.method] ?? payment.method],
            ['Reference No', payment.referenceNo ?? '—'],
            ['Received By', payment.receivedBy?.email ?? '—'],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between gap-3">
              <dt className="shrink-0 text-on-surface-variant">{label}</dt>
              <dd className="min-w-0 truncate text-right font-medium text-on-surface" title={value}>
                {value}
              </dd>
            </div>
          ))}
          {payment.unallocatedAmount > 0 && (
            <div className="flex items-center justify-between gap-3">
              <dt className="shrink-0 text-on-surface-variant">Unallocated (advance)</dt>
              <dd className="font-semibold text-warning-text">{formatInr(payment.unallocatedAmount)}</dd>
            </div>
          )}
        </dl>
        {payment.notes && (
          <div className="mt-4">
            <p className="text-xs text-on-surface-variant">Notes</p>
            <div className="mt-1.5 whitespace-pre-wrap rounded-control bg-surface-container-high px-3 py-2.5 text-sm text-on-surface">
              {payment.notes}
            </div>
          </div>
        )}

        {(can.updatePayment || can.deletePayment) &&
          (payment.status === 'PENDING' || payment.status === 'COMPLETED') && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-border-base pt-4">
              {payment.status === 'PENDING' && (
                <>
                  {can.updatePayment && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => statusMutation.mutate('COMPLETED')}
                      className="rounded-control bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
                    >
                      Mark Cleared
                    </button>
                  )}
                  {can.updatePayment && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={markFailed}
                      className="rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-on-surface disabled:opacity-50"
                    >
                      Mark Failed
                    </button>
                  )}
                  {can.deletePayment && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={removePayment}
                      className="rounded-control border border-danger/30 px-3 py-1.5 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:opacity-50"
                    >
                      Delete
                    </button>
                  )}
                </>
              )}
              {payment.status === 'COMPLETED' && can.updatePayment && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={reversePayment}
                  className="rounded-control border border-danger/30 px-3 py-1.5 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:opacity-50"
                >
                  Reverse Payment
                </button>
              )}
            </div>
          )}
      </div>

      <section className="border-t border-border-base px-5 py-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-semibold text-on-surface">Applied to Invoices</h3>
          {canApply && (
            <button
              type="button"
              onClick={() => setApplying(true)}
              className="text-caption font-semibold text-primary hover:underline"
            >
              {payment.allocations.length === 0 ? 'Apply to invoices' : 'Change'}
            </button>
          )}
        </div>
        {canApply && (
          <div className="mt-2 flex items-center justify-between gap-2 rounded-control bg-warning/10 px-3 py-2 text-sm text-warning-text">
            <span>{formatInr(payment.unallocatedAmount)} not applied to any invoice yet.</span>
            <button type="button" onClick={() => setApplying(true)} className="shrink-0 font-semibold underline">
              Apply now
            </button>
          </div>
        )}
        {payment.allocations.length === 0 ? (
          <p className="mt-2 text-sm text-on-surface-variant">Not applied to any invoice — kept as an advance.</p>
        ) : (
          <ul className="mt-2 divide-y divide-border-base">
            {payment.allocations.map((a) => (
              <li key={a.invoiceId} className="flex items-center justify-between gap-3 py-2 text-sm">
                <div className="min-w-0">
                  <Link
                    to={`/invoice-billing/invoices/${a.invoiceNo}`}
                    className="font-semibold text-primary hover:underline"
                  >
                    {a.invoiceNo}
                  </Link>
                  <p className="text-xs text-on-surface-variant">Balance {formatInr(a.invoiceBalance)}</p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-1">
                  <span className="font-semibold text-on-surface">{formatInr(a.amountApplied)}</span>
                  <Badge status={a.invoiceStatus} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="border-t border-border-base px-5 py-4">
        <h3 className="truncate text-sm font-semibold text-on-surface">Other Payments from {payment.client.name}</h3>
        {payment.recentFromClient.length === 0 ? (
          <p className="mt-2 text-sm text-on-surface-variant">No other payments.</p>
        ) : (
          <ul className="mt-2 divide-y divide-border-base">
            {payment.recentFromClient.map((p) => {
              const b = statusBadge(p.status)
              return (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-on-surface">{p.paymentNo}</p>
                    <p className="text-xs text-on-surface-variant">{formatDate(p.paymentDate)}</p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <span className="font-semibold text-on-surface">{formatInr(p.amount)}</span>
                    <Badge status={b.status} label={b.label} />
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {applying && <ApplyAdvanceModal payment={payment} onClose={() => setApplying(false)} />}
    </Card>
  )
}
