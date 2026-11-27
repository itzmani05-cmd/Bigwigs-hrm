import { pillButton } from '@/features/exit/utils/exitProgress'
import { inputClass } from '@/shared/components/ui/formStyles'
import { Modal } from '@/shared/components/ui/Modal'
import { useState } from 'react'

export const DateDialog = ({
  title,
  label,
  hint,
  initial,
  confirmLabel,
  pending,
  onSubmit,
  onClose,
}: {
  title: string
  label: string
  hint: string
  initial: string
  confirmLabel: string
  pending: boolean
  onSubmit: (date: string) => void
  onClose: () => void
}) => {
  const [value, setValue] = useState(initial.slice(0, 10))
  return (
    <Modal title={title} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(value)
        }}
      >
        <div>
          <label htmlFor="exit-date" className="mb-1.5 block text-sm font-semibold text-on-surface">
            {label}
          </label>
          <input
            id="exit-date"
            type="date"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            className={inputClass}
          />
          <p className="mt-1.5 text-caption text-on-surface-variant">{hint}</p>
        </div>
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={`${pillButton} text-on-surface-variant hover:bg-page`}>
            Cancel
          </button>
          <button
            type="submit"
            disabled={!value || pending}
            className={`${pillButton} bg-accent text-on-accent hover:bg-accent-hover`}
          >
            {pending ? 'Saving…' : confirmLabel}
          </button>
        </div>
      </form>
    </Modal>
  )
}
