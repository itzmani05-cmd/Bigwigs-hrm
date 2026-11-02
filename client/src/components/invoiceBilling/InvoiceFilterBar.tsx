import type { ReactNode } from 'react'

export const selectClass =
  'rounded-control border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

interface InvoiceFilterBarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  children?: ReactNode
  onReset: () => void
  hasFilters: boolean
}

const InvoiceFilterBar = ({ searchValue, onSearchChange, searchPlaceholder, children, onReset, hasFilters }: InvoiceFilterBarProps) => (
  <div className="flex flex-col gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-3.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
    <div className="relative w-full lg:w-64">
      <input
        value={searchValue}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder={searchPlaceholder}
        className="w-full rounded-control border border-border-base bg-surface py-2 pl-3 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
      />
    </div>
    <div className="flex flex-1 flex-wrap items-center gap-3">
      {children}
      <button
        type="button"
        onClick={onReset}
        disabled={!hasFilters}
        className="rounded-control px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:text-primary disabled:cursor-not-allowed disabled:opacity-50"
      >
        Reset
      </button>
    </div>
  </div>
)

export default InvoiceFilterBar
