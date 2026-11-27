import { useState } from 'react'
import { toast } from 'sonner'
import { toastApiError } from '@/shared/api/client'
import { resolveAuditFlag, type AuditFlag } from '@/features/auditFlags/api/auditFlags'
import { Modal } from '@/shared/components/ui/Modal'
import { inputClass } from '@/shared/components/ui/formStyles'

const RESOLUTION_TYPES = [
  'Corrected attendance',
  'Employee confirmed',
  'System/network error',
  'Duplicate entry',
  'Other',
]

const ResolveFlagModal = ({
  flag,
  onClose,
  onResolved,
}: {
  flag: AuditFlag
  onClose: () => void
  onResolved: (flag: AuditFlag) => void
}) => {
  const [resolutionType, setResolutionType] = useState(RESOLUTION_TYPES[0])
  const [note, setNote] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const noteRequired = flag.priority === 'HIGH'
  const canSubmit = !noteRequired || note.trim().length > 0

  const handleSubmit = async () => {
    if (!canSubmit) return
    setSubmitting(true)
    try {
      const updated = await resolveAuditFlag(flag.id, {
        resolutionType,
        note: note.trim() || undefined,
      })
      toast.success('Audit flag resolved')
      onResolved(updated)
      onClose()
    } catch (error) {
      toastApiError(error, 'Could not resolve this flag.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Modal title="Resolve Audit Flag" subtitle={flag.reference} onClose={onClose}>
      <div className="flex flex-col gap-4">
        <label className="block">
          <span className="text-body-semibold mb-1 block text-on-surface">Resolution</span>
          <select
            className={inputClass}
            value={resolutionType}
            onChange={(event) => setResolutionType(event.target.value)}
          >
            {RESOLUTION_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="text-body-semibold mb-1 flex items-center gap-1 text-on-surface">
            Resolution note
            {noteRequired && <span className="block h-1 w-1 rounded-full bg-primary" />}
          </span>
          <textarea
            className={`${inputClass} resize-none`}
            rows={3}
            placeholder="Enter explanation..."
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
          {noteRequired && !note.trim() && (
            <p className="mt-1 text-xs text-on-surface-variant">A note is required for high-priority flags.</p>
          )}
        </label>
        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
          >
            {submitting ? 'Resolving...' : 'Resolve Flag'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

export default ResolveFlagModal
