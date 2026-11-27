import { billingInputClass } from '@/features/invoiceBilling/utils/formStyles'
import { Modal } from '@/shared/components/ui/Modal'
import { useState } from 'react'

export const CancelInvoiceModal = ({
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
    <Modal
      title={`Cancel ${invoiceNo}?`}
      subtitle="The invoice stays on record but no longer counts as billed."
      onClose={onClose}
    >
      <label className="mb-1 block text-xs font-semibold text-on-surface-variant">Reason (optional)</label>
      <textarea rows={3} value={reason} onChange={(e) => setReason(e.target.value)} className={billingInputClass} />
      <div className="mt-5 flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
        >
          Keep Invoice
        </button>
        <button
          type="button"
          onClick={() => onConfirm(reason.trim())}
          disabled={pending}
          className="rounded-control bg-danger px-4 py-2 text-sm font-semibold text-on-primary transition disabled:opacity-50"
        >
          {pending ? 'Cancelling...' : 'Cancel Invoice'}
        </button>
      </div>
    </Modal>
  )
}
