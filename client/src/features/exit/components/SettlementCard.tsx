import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { useConfirm } from '@/shared/context/confirmContext'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  addSettlementLine,
  approveSettlement,
  fetchSettlement,
  generateSettlement,
  markSettlementPaid,
  recalculateSettlement,
  removeSettlementLine,
  updateSettlementLine,
  type Settlement,
} from '@/features/exit/api/exit'
import { formatDate } from '@/shared/utils/format'
import { formatInr } from '@/features/payroll/api/payroll'
import Badge from '@/shared/components/ui/Badge'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { Modal } from '@/shared/components/ui/Modal'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { inputClass } from '@/shared/components/ui/formStyles'

const ghostButton =
  'rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-on-surface hover:bg-surface-container-low disabled:opacity-50'
const primaryButton =
  'rounded-control bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50'

type NewLine = { type: 'EARNING' | 'DEDUCTION'; label: string; amount: number }

const AmountCell = ({
  value,
  editable,
  onSave,
}: {
  value: number
  editable: boolean
  onSave: (amount: number) => void
}) => {
  const [draft, setDraft] = useState<string | null>(null)
  if (!editable) return <span>{formatInr(value)}</span>
  if (draft === null) {
    return (
      <button
        type="button"
        onClick={() => setDraft(String(value))}
        className="rounded-control px-1 text-right hover:bg-surface-container-low"
        title="Edit amount"
      >
        {formatInr(value)}
      </button>
    )
  }
  const commit = () => {
    const amount = Number(draft)
    setDraft(null)
    if (Number.isFinite(amount) && amount > 0 && amount !== value) onSave(amount)
  }
  return (
    <input
      type="number"
      min="0.01"
      step="0.01"
      autoFocus
      value={draft}
      onChange={(event) => setDraft(event.target.value)}
      onBlur={commit}
      onKeyDown={(event) => {
        if (event.key === 'Enter') commit()
        if (event.key === 'Escape') setDraft(null)
      }}
      aria-label="Amount"
      className="w-28 rounded-control border border-primary bg-surface px-2 py-1 text-right text-sm"
    />
  )
}

const AddLineDialog = ({
  pending,
  onSubmit,
  onClose,
}: {
  pending: boolean
  onSubmit: (body: NewLine) => void
  onClose: () => void
}) => {
  const [type, setType] = useState<NewLine['type']>('EARNING')
  const [label, setLabel] = useState('')
  const [amount, setAmount] = useState('')
  const valid = label.trim().length >= 2 && Number(amount) > 0

  return (
    <Modal title="Add settlement line" onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (valid) onSubmit({ type, label: label.trim(), amount: Number(amount) })
        }}
      >
        <div>
          <label htmlFor="line-type" className="mb-1 block text-sm font-semibold text-on-surface">
            Type
          </label>
          <select
            id="line-type"
            value={type}
            onChange={(e) => setType(e.target.value as NewLine['type'])}
            className={inputClass}
          >
            <option value="EARNING">Earning (company pays)</option>
            <option value="DEDUCTION">Deduction (employee owes)</option>
          </select>
        </div>
        <div>
          <label htmlFor="line-label" className="mb-1 block text-sm font-semibold text-on-surface">
            Description
          </label>
          <input
            id="line-label"
            value={label}
            maxLength={200}
            onChange={(e) => setLabel(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="line-amount" className="mb-1 block text-sm font-semibold text-on-surface">
            Amount (₹)
          </label>
          <input
            id="line-amount"
            type="number"
            min="0.01"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button type="submit" disabled={!valid || pending} className={primaryButton}>
            {pending ? 'Adding…' : 'Add line'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const ReferenceDialog = ({
  pending,
  onSubmit,
  onClose,
}: {
  pending: boolean
  onSubmit: (reference: string) => void
  onClose: () => void
}) => {
  const [reference, setReference] = useState('')
  return (
    <Modal title="Mark settlement as paid" onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (reference.trim().length >= 2) onSubmit(reference.trim())
        }}
      >
        <div>
          <label htmlFor="pay-ref" className="mb-1 block text-sm font-semibold text-on-surface">
            Payment reference
          </label>
          <input
            id="pay-ref"
            autoFocus
            value={reference}
            maxLength={120}
            placeholder="Bank transfer or UTR number"
            onChange={(e) => setReference(e.target.value)}
            className={inputClass}
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button type="submit" disabled={reference.trim().length < 2 || pending} className={primaryButton}>
            {pending ? 'Saving…' : 'Mark paid'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

/** Full & final settlement for one exit: suggested lines, HR edits, approval and payment. */
const SettlementCard = ({ exitId, canPrepare }: { exitId: string; canPrepare: boolean }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const queryKey = ['exit', exitId, 'settlement']
  const [adding, setAdding] = useState(false)
  const [paying, setPaying] = useState(false)

  const { data, isLoading, error } = useQuery({ queryKey, queryFn: () => fetchSettlement(exitId) })

  const saved = (message?: string) => (settlement: Settlement) => {
    queryClient.setQueryData(queryKey, settlement)
    // The checklist's "settlement approved" item depends on this.
    void queryClient.invalidateQueries({ queryKey: ['exit', exitId], exact: true })
    if (message) toast.success(message)
  }

  const generate = useMutation({
    mutationFn: () => generateSettlement(exitId),
    onSuccess: saved(),
    onError: (err) => toastApiError(err, 'Could not prepare the settlement.'),
  })
  const recalc = useMutation({
    mutationFn: () => recalculateSettlement(exitId),
    onSuccess: saved('Suggestions refreshed.'),
    onError: (err) => toastApiError(err, 'Could not refresh the suggestions.'),
  })
  const approve = useMutation({
    mutationFn: () => approveSettlement(exitId),
    onSuccess: saved('Settlement approved.'),
    onError: (err) => toastApiError(err, 'Could not approve.'),
  })
  const pay = useMutation({
    mutationFn: (reference: string) => markSettlementPaid(exitId, reference),
    onSuccess: (settlement) => {
      setPaying(false)
      saved('Marked as paid.')(settlement)
    },
    onError: (err) => toastApiError(err, 'Could not mark as paid.'),
  })
  const edit = useMutation({
    mutationFn: ({ id, amount }: { id: string; amount: number }) => updateSettlementLine(id, { amount }),
    onSuccess: saved(),
    onError: (err) => toastApiError(err, 'Could not update the line.'),
  })
  const remove = useMutation({
    mutationFn: removeSettlementLine,
    onSuccess: saved(),
    onError: (err) => toastApiError(err, 'Could not remove the line.'),
  })
  const add = useMutation({
    mutationFn: (body: NewLine) => addSettlementLine(exitId, body),
    onSuccess: (settlement) => {
      setAdding(false)
      saved()(settlement)
    },
    onError: (err) => toastApiError(err, 'Could not add the line.'),
  })

  if (isLoading) return <TableSkeleton />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load the settlement.')} />

  if (!data) {
    return (
      <Card>
        <CardHeader title="Full & final settlement" subtitle="Not prepared yet." />
        {canPrepare && (
          <button
            type="button"
            disabled={generate.isPending}
            onClick={() => generate.mutate()}
            className={primaryButton}
          >
            {generate.isPending ? 'Preparing…' : 'Prepare settlement'}
          </button>
        )}
      </Card>
    )
  }

  const draft = data.status === 'DRAFT'
  const editable = draft && canPrepare
  const owed = data.netAmount < 0

  const handleRemove = async (id: string, label: string) => {
    if (await confirm({ title: 'Remove this line?', message: label, confirmLabel: 'Remove', tone: 'danger' })) {
      remove.mutate(id)
    }
  }

  return (
    <Card>
      <CardHeader
        title="Full & final settlement"
        subtitle={
          data.status === 'PAID'
            ? `Paid ${formatDate(data.paidAt)} · ${data.paymentReference}`
            : data.status === 'APPROVED'
              ? `Approved ${formatDate(data.approvedAt)}`
              : 'Draft: review the suggested lines before approving.'
        }
        action={<Badge status={data.status} />}
      />

      <table className="w-full text-sm">
        <tbody className="divide-y divide-border-base">
          {data.lines.map((line) => (
            <tr key={line.id}>
              <td className="py-2 pr-3">
                <p className="text-on-surface">{line.label}</p>
                {line.note && <p className="text-caption text-on-surface-variant">{line.note}</p>}
              </td>
              <td
                className={`whitespace-nowrap py-2 text-right ${line.type === 'DEDUCTION' ? 'text-danger-text' : 'text-on-surface'}`}
              >
                {line.type === 'DEDUCTION' && '− '}
                <AmountCell
                  value={line.amount}
                  editable={editable}
                  onSave={(amount) => edit.mutate({ id: line.id, amount })}
                />
              </td>
              {editable && (
                <td className="w-8 py-2 pl-2 text-right">
                  <button
                    type="button"
                    onClick={() => void handleRemove(line.id, line.label)}
                    aria-label={`Remove ${line.label}`}
                    className="rounded-control p-1 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              )}
            </tr>
          ))}
          {data.lines.length === 0 && (
            <tr>
              <td className="py-4 text-center text-on-surface-variant" colSpan={3}>
                No lines yet.
              </td>
            </tr>
          )}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-border-base">
            <td className="py-3 font-semibold text-on-surface">
              {owed ? 'Employee owes the company' : 'Net payable to employee'}
            </td>
            <td className={`py-3 text-right font-semibold ${owed ? 'text-danger-text' : 'text-on-surface'}`}>
              {formatInr(Math.abs(data.netAmount))}
            </td>
            {editable && <td />}
          </tr>
        </tfoot>
      </table>

      {canPrepare && (
        <div className="mt-4 flex flex-wrap gap-2">
          {draft && (
            <>
              <button type="button" onClick={() => setAdding(true)} className={ghostButton}>
                Add line
              </button>
              <button type="button" disabled={recalc.isPending} onClick={() => recalc.mutate()} className={ghostButton}>
                Refresh suggestions
              </button>
              <button
                type="button"
                disabled={approve.isPending || data.lines.length === 0}
                onClick={() => approve.mutate()}
                className={primaryButton}
              >
                Approve settlement
              </button>
            </>
          )}
          {data.status === 'APPROVED' && (
            <button type="button" onClick={() => setPaying(true)} className={primaryButton}>
              Mark as paid
            </button>
          )}
        </div>
      )}

      {adding && (
        <AddLineDialog pending={add.isPending} onClose={() => setAdding(false)} onSubmit={(body) => add.mutate(body)} />
      )}
      {paying && (
        <ReferenceDialog
          pending={pay.isPending}
          onClose={() => setPaying(false)}
          onSubmit={(reference) => pay.mutate(reference)}
        />
      )}
    </Card>
  )
}

export default SettlementCard
