import { useState } from 'react'
import { toast } from 'sonner'
import { useAuth } from '../../context/AuthContext'
import { dismissAuditFlag, type AuditFlag } from '../../lib/auditFlagsMock'
import { Modal } from '../ui/Modal'

const DISMISS_REASONS = ['Not an issue', 'Expected behavior', 'Duplicate flag', 'Insufficient evidence', 'Other']

const inputClass =
  'w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const DismissFlagModal = ({
  flag,
  onClose,
  onDismissed,
}: {
  flag: AuditFlag
  onClose: () => void
  onDismissed: (flag: AuditFlag) => void
}) => {
  const { profile } = useAuth()
  const [reason, setReason] = useState(DISMISS_REASONS[0])
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async () => {
    setSubmitting(true)
    try {
      const updated = await dismissAuditFlag(flag.id, {
        reason,
        note: note.trim(),
        actor: profile?.user.fullName ?? profile?.user.email ?? 'You',
      })
      toast.success('Audit flag dismissed')
      onDismissed(updated)
      onClose()
    } catch {
      toast.error('Could not dismiss this flag.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title="Dismiss Audit Flag" subtitle={flag.id} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <label className="block">
          <span className="text-body-semibold mb-1 block text-on-surface">Reason</span>
          <select className={inputClass} value={reason} onChange={(event) => setReason(event.target.value)}>
            {DISMISS_REASONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-body-semibold mb-1 block text-on-surface">Note (optional)</span>
          <textarea
            className={`${inputClass} resize-none`}
            rows={3}
            placeholder="Add note..."
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={submitting}
            className="rounded-lg border border-danger/30 bg-danger/10 px-4 py-2 text-sm font-semibold text-danger-text transition hover:bg-danger/20 disabled:opacity-50"
          >
            {submitting ? 'Dismissing...' : 'Dismiss Flag'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default DismissFlagModal
