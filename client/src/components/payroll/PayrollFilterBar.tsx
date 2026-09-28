import { Search, SlidersHorizontal } from 'lucide-react'
import type { ReactNode } from 'react'

export const payrollSelectClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

interface PayrollFilterBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  children?: ReactNode
  onReset?: () => void
  hasFilters?: boolean
}

const PayrollFilterBar = ({
  searchValue,
  onSearchChange,
  searchPlaceholder = 'Search...',
  children,
  onReset,
  hasFilters,
}: PayrollFilterBarProps) => (
  <div className="flex flex-col gap-3 rounded-xl border border-border-base bg-surface-container-lowest p-3.5 lg:flex-row lg:items-center lg:justify-between">
    <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
      {onSearchChange && (
        <div className="relative w-full lg:w-64">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            value={searchValue}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-border-base bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      )}
      {children}
    </div>
    <div className="flex shrink-0 items-center gap-2 self-end lg:self-auto">
      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className="rounded-lg px-3 py-2 text-caption font-semibold text-on-surface-variant transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Reset
      </button>
      <button
        type="button"
        className="flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2 text-caption font-semibold text-primary transition hover:bg-primary/20"
      >
        <SlidersHorizontal size={14} />
        Filter
      </button>
    </div>
  </div>
)

export default PayrollFilterBar
