import type { ReactNode } from 'react'
import FilterBar, { filterFieldClass, type FilterChip } from '@/shared/components/ui/FilterBar'

export const payrollSelectClass = filterFieldClass

interface PayrollFilterBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  children?: ReactNode
  onReset?: () => void
  hasFilters?: boolean
  chips?: FilterChip[]
  /** 36px controls (opt-in per page while payroll is migrated). */
  compact?: boolean
}

const PayrollFilterBar = ({
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  children,
  onReset,
  hasFilters,
  chips,
  compact,
}: PayrollFilterBarProps) => (
  <FilterBar
    search={
      onSearchChange ? { value: searchValue, onChange: onSearchChange, placeholder: searchPlaceholder } : undefined
    }
    onReset={onReset}
    hasFilters={hasFilters}
    chips={chips}
    compact={compact}
  >
    {children}
  </FilterBar>
)

export default PayrollFilterBar
