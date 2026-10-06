import { useEffect, useState, type ReactNode } from 'react'
import { avatarPalette, initials } from '../../lib/payrollApi'

export const inputClass =
  'w-full rounded-lg border border-border-base bg-surface px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'
export const labelClass = 'mb-1 block text-xs font-semibold text-on-surface-variant'
export const primaryButtonClass =
  'flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50'
export const secondaryButtonClass =
  'flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-50'
export const dangerButtonClass =
  'flex items-center gap-1.5 rounded-lg border border-danger/30 px-3.5 py-2 text-sm font-semibold text-danger-text transition hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-50'

export const PAGE_SIZE = 10

export const useDebounced = <T,>(value: T, delay = 300) => {
  const [debounced, setDebounced] = useState(value)
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])
  return debounced
}

export const pageRange = (page: number, limit: number, total: number) => ({
  rangeStart: total === 0 ? 0 : (page - 1) * limit + 1,
  rangeEnd: Math.min(page * limit, total),
  totalPages: Math.max(1, Math.ceil(total / limit)),
})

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
      className="rounded-lg px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
    >
      Cancel
    </button>
    <button type="button" onClick={onSubmit} disabled={disabled || pending} className={primaryButtonClass}>
      {pending ? 'Saving...' : submitLabel}
    </button>
  </div>
)

export const EmployeeCell = ({ name, sub, index }: { name: string; sub?: string; index: number }) => (
  <div className="flex items-center gap-3">
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold ${avatarPalette[index % avatarPalette.length]}`}
    >
      {initials(name)}
    </span>
    <div className="min-w-0">
      <p className="font-semibold text-on-surface">{name}</p>
      {sub && <p className="truncate text-xs text-on-surface-variant">{sub}</p>}
    </div>
  </div>
)

export const AmountRow = ({ label, value, strong }: { label: ReactNode; value: ReactNode; strong?: boolean }) => (
  <div className={`flex items-center justify-between gap-3 text-sm ${strong ? 'font-bold text-on-surface' : ''}`}>
    <span className={strong ? '' : 'text-on-surface-variant'}>{label}</span>
    <span className={strong ? '' : 'font-semibold text-on-surface'}>{value}</span>
  </div>
)

/** Parses a money/percentage text box; '' stays undefined. */
export const parseAmount = (text: string): number | undefined => {
  const clean = text.replace(/,/g, '').trim()
  if (clean === '') return undefined
  const value = Number(clean)
  return Number.isFinite(value) && value >= 0 ? value : Number.NaN
}
