import { RefreshCw, Search, X } from 'lucide-react'
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'
import { inputInlineClass } from './formStyles'

/**
 * The one filter design. Change it here (and in the `.filter-bar` rules in index.css) and every
 * page's filters follow: no card background, 48px controls, 8px control radius, Reset pinned right.
 */
const CONTROL = `${inputInlineClass} h-12 rounded-lg`

/** Base class for a dropdown / date input. FilterBar's `.filter-bar` rules finish the styling. */
export const filterFieldClass = CONTROL

interface FilterSearchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'> {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  compact?: boolean
}

/** Search field with a leading icon. Full width on small screens, a fixed width on large ones. */
export const FilterSearch = ({ value, onChange, placeholder = 'Search...', className = 'lg:w-80', compact = false, ...rest }: FilterSearchProps) => (
  <div className={`relative w-full ${className}`}>
    <Search size={compact ? 15 : 18} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
    <input
      type="search"
      aria-label={rest['aria-label'] ?? placeholder}
      {...rest}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      placeholder={placeholder}
      className={`${compact ? `${inputInlineClass} h-9 text-[13px]` : CONTROL} w-full pl-9 pr-3`}
    />
  </div>
)
export const SearchInput = FilterSearch

interface FilterDropdownProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange' | 'value'> {
  value: string
  onChange: (value: string) => void
  /** Accessible name; also used for the "All …" option unless `allLabel` is given. */
  label: string
  allLabel?: string
  options: ReadonlyArray<{ value: string; label: string }>
  loading?: boolean
}

/** A select with an "All …" first option and a loading state. Pages with custom options can keep a plain <select className={filterFieldClass}>. */
export const FilterDropdown = ({ value, onChange, label, allLabel, options, loading = false, disabled, ...rest }: FilterDropdownProps) => (
  <select
    {...rest}
    aria-label={label}
    value={value}
    disabled={disabled || loading}
    onChange={(event) => onChange(event.target.value)}
    className={`${CONTROL} w-full min-w-0 sm:w-auto sm:min-w-44 sm:max-w-60`}
  >
    <option value="">{loading ? 'Loading…' : (allLabel ?? `All ${label}`)}</option>
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
)

interface FilterDatePickerProps {
  value: string
  onChange: (value: string) => void
  label: string
  type?: 'date' | 'month'
  min?: string
  max?: string
}

export const FilterDatePicker = ({ value, onChange, label, type = 'date', min, max }: FilterDatePickerProps) => (
  <input
    type={type}
    aria-label={label}
    value={value}
    min={min}
    max={max}
    onChange={(event) => onChange(event.target.value)}
    className={`${CONTROL} w-full min-w-0 px-3 sm:w-auto sm:min-w-40`}
  />
)

export const FilterResetButton = ({ onClick, disabled, compact = false }: { onClick: () => void; disabled: boolean; compact?: boolean }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    className={`flex ${compact ? 'h-9 rounded-control px-3 text-[13px]' : 'h-12 rounded-lg px-4 text-sm'} shrink-0 items-center justify-center gap-2 border border-border-base bg-surface-container-lowest font-semibold text-on-surface-variant shadow-sm transition hover:bg-surface-container-low hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none disabled:hover:bg-surface-container-lowest disabled:hover:text-on-surface-variant ${compact ? '' : 'max-sm:w-full'}`}
  >
    <RefreshCw size={compact ? 14 : 16} />
    Reset
  </button>
)

export interface FilterChip {
  label: string
  onRemove: () => void
}

interface FilterBarProps {
  /** Omit for pages that have no search box. */
  search?: { value: string; onChange: (value: string) => void; placeholder?: string }
  /** The dropdowns / date inputs. */
  children?: ReactNode
  onReset?: () => void
  hasFilters?: boolean
  /** Removable chips for the filters that are active; a Clear all link shows when there are two or more. */
  chips?: FilterChip[]
  /** Extra content beside Reset (counts, toggles). */
  trailing?: ReactNode
  /** 36px controls instead of 48px, for dense data pages. */
  compact?: boolean
}

/** The one filter container: search, filters, Reset on the far right, optional active-filter chips underneath. */
const FilterBar = ({ search, children, onReset, hasFilters = false, chips = [], trailing, compact = false }: FilterBarProps) => (
  <div className={`filter-bar ${compact ? 'filter-bar--compact' : ''} flex flex-col gap-3 ${compact ? '' : 'border-b border-outline-variant pb-4'}`}>
    <div className={compact ? 'flex flex-wrap items-center gap-2' : 'flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center'}>
      {search && <FilterSearch {...search} compact={compact} />}
      {children}
      {(onReset || trailing) && (
        <div className={`flex items-center gap-3 sm:ml-auto ${compact ? '' : 'max-sm:w-full max-sm:flex-col max-sm:items-stretch'}`}>
          {trailing}
          {onReset && <FilterResetButton onClick={onReset} disabled={!hasFilters} compact={compact} />}
        </div>
      )}
    </div>
    {chips.length > 0 && (
      <div className="flex flex-wrap items-center gap-2" aria-label="Active filters">
        {chips.map((chip) => (
          <span
            key={chip.label}
            className="flex items-center gap-1 rounded-full bg-primary/10 py-1 pl-3 pr-1.5 text-caption font-semibold text-primary"
          >
            {chip.label}
            <button
              type="button"
              onClick={chip.onRemove}
              aria-label={`Remove filter ${chip.label}`}
              className="flex h-4 w-4 items-center justify-center rounded-full hover:bg-primary/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
            >
              <X size={12} />
            </button>
          </span>
        ))}
        {chips.length > 1 && onReset && (
          <button type="button" onClick={onReset} className="px-1 text-caption font-semibold text-on-surface-variant hover:text-primary">
            Clear all
          </button>
        )}
      </div>
    )}
  </div>
)

export default FilterBar
