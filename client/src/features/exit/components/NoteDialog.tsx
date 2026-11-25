import { useState } from 'react'
import { Modal } from '@/shared/components/ui/Modal'

interface NoteDialogProps {
  title: string
  label: string
  confirmLabel: string
  pending?: boolean
  onSubmit: (note: string) => void
  onClose: () => void
}

/** Asks for a short required note before a decision such as rejecting a resignation. */
const NoteDialog = ({ title, label, confirmLabel, pending = false, onSubmit, onClose }: NoteDialogProps) => {
  const [note, setNote] = useState('')
  const valid = note.trim().length >= 3

  return (
    <Modal title={title} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (valid) onSubmit(note.trim())
        }}
      >
        <div>
          <label htmlFor="exit-note" className="mb-1 block text-sm font-semibold text-on-surface">
            {label}
          </label>
          <textarea
            id="exit-note"
            value={note}
            autoFocus
            rows={4}
            maxLength={1000}
            onChange={(event) => setNote(event.target.value)}
            className="w-full rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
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
          <button
            type="submit"
            disabled={!valid || pending}
            className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary hover:bg-primary-container disabled:opacity-50"
          >
            {pending ? 'Saving…' : confirmLabel}
          </button>
        </div>
      </form>
    </Modal>
  )
}

export default NoteDialog
