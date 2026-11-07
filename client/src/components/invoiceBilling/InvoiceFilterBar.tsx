import type { ReactNode } from 'react'
import FilterBar, { filterFieldClass, type FilterChip } from '../ui/FilterBar'

export const selectClass = filterFieldClass

interface InvoiceFilterBarProps {
  searchValue: string
  onSearchChange: (value: string) => void
  searchPlaceholder: string
  children?: ReactNode
  onReset: () => void
  hasFilters: boolean
  chips?: FilterChip[]
}

const InvoiceFilterBar = ({ searchValue, onSearchChange, searchPlaceholder, children, onReset, hasFilters, chips }: InvoiceFilterBarProps) => (
  <FilterBar
    search={{ value: searchValue, onChange: onSearchChange, placeholder: searchPlaceholder }}
    onReset={onReset}
    hasFilters={hasFilters}
    chips={chips}
  >
    {children}
  </FilterBar>
)

export default InvoiceFilterBar
