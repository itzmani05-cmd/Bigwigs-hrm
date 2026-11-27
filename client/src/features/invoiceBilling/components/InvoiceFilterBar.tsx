import type { ReactNode } from 'react'
import FilterBar, { filterFieldClass, type FilterChip } from '@/shared/components/ui/FilterBar'

export const selectClass = filterFieldClass

interface InvoiceFilterBarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  children?: ReactNode
  onReset: () => void
  hasFilters: boolean
  chips?: FilterChip[]
  /** 36px controls (opt-in; other billing pages keep the 48px default until migrated). */
  compact?: boolean
}

const InvoiceFilterBar = ({
  searchValue,
  onSearchChange,
  searchPlaceholder,
  children,
  onReset,
  hasFilters,
  chips,
  compact,
}: InvoiceFilterBarProps) => (
  <FilterBar
    search={{ value: searchValue, onChange: onSearchChange, placeholder: searchPlaceholder }}
    onReset={onReset}
    hasFilters={hasFilters}
    chips={chips}
    compact={compact}
  >
    {children}
  </FilterBar>
)

export default InvoiceFilterBar
