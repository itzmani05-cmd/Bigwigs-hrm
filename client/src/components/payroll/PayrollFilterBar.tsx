import type { ReactNode } from 'react'
import FilterBar, { filterFieldClass, type FilterChip } from '../ui/FilterBar'

export const payrollSelectClass = filterFieldClass

interface PayrollFilterBarProps {
  searchValue?: string
  onSearchChange?: (value: string) => void
  searchPlaceholder?: string
  children?: ReactNode
  onReset?: () => void
  hasFilters?: boolean
  chips?: FilterChip[]
}

const PayrollFilterBar = ({
  searchValue = '',
  onSearchChange,
  searchPlaceholder = 'Search...',
  children,
  onReset,
  hasFilters,
  chips,
}: PayrollFilterBarProps) => (
  <FilterBar
    search={onSearchChange ? { value: searchValue, onChange: onSearchChange, placeholder: searchPlaceholder } : undefined}
    onReset={onReset}
    hasFilters={hasFilters}
    chips={chips}
  >
    {children}
  </FilterBar>
)

export default PayrollFilterBar
