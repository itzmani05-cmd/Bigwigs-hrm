import type { ReactNode } from 'react'
import PersonCell from '@/shared/components/ui/PersonCell'
import { buttonClass } from '@/shared/components/ui/Button'

export { inputClass } from '@/shared/components/ui/formStyles'
const labelClass = 'mb-1 block text-xs font-semibold text-on-surface-variant'
export const primaryButtonClass = buttonClass()
export const secondaryButtonClass = buttonClass('secondary')
export const dangerButtonClass =
  'flex items-center gap-1.5 rounded-control border border-danger/30 px-3.5 py-2 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50'

export const Field = ({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) => (
  <div>
    <label className={labelClass}>{label}</label>
    {children}
    {hint && <p className="mt-1 text-xs text-on-surface-variant">{hint}</p>}
  </div>
)

export const ModalActions = ({
  onCancel,
  onSubmit,
  submitLabel,
  pending,
  disabled,
}: {
  onCancel: () => void
  onSubmit: () => void
  submitLabel: string
  pending?: boolean
  disabled?: boolean
}) => (
  <div className="mt-5 flex justify-end gap-2">
    <button
      type="button"
      onClick={onCancel}
      className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
    >
      Cancel
    </button>
    <button type="button" onClick={onSubmit} disabled={disabled || pending} className={primaryButtonClass}>
      {pending ? 'Saving...' : submitLabel}
    </button>
  </div>
)

export const EmployeeCell = ({ name, sub, index }: { name: string; sub?: string; index: number }) => (
  <PersonCell name={name} secondary={sub} seed={index} />
)

export const AmountRow = ({ label, value, strong }: { label: ReactNode; value: ReactNode; strong?: boolean }) => (
  <div className={`flex items-center justify-between gap-3 text-sm ${strong ? 'font-bold text-on-surface' : ''}`}>
    <span className={strong ? '' : 'text-on-surface-variant'}>{label}</span>
    <span className={strong ? '' : 'font-semibold text-on-surface'}>{value}</span>
  </div>
)

