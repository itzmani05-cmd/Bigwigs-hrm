import { ChevronDown, Search, X } from 'lucide-react'
import type { IdName } from '@/features/assets/api/assets'

interface AssetFilterBarProps {
  search: string
  categoryId: string
  departmentId: string
  categories: IdName[]
  departments: IdName[]
  hasFilters: boolean
  /** How many assets match right now, shown at the end of the row. */
  total?: number
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onDepartmentChange: (value: string) => void
  onReset: () => void
}

/** A pill dropdown: shows its label until something is picked, then the choice, highlighted. */
const FilterSelect = ({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: string
  options: IdName[]
  onChange: (value: string) => void
}) => {
  const active = Boolean(value)
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={label}
        className={`h-10 cursor-pointer appearance-none rounded-full border pl-4 pr-9 text-sm font-medium transition focus:outline-none focus:ring-[3px] focus:ring-primary/15 ${
          active
            ? 'border-accent bg-accent-tint-2 text-accent-on-tint'
            : 'border-border-base bg-surface-container-lowest text-on-surface-variant hover:border-outline hover:text-on-surface'
        }`}
      >
        <option value="">{label}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className={`pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 ${active ? 'text-accent' : 'text-on-surface-variant'}`}
        aria-hidden="true"
      />
    </div>
  )
}

const AssetFilterBar = ({
  search,
  categoryId,
  departmentId,
  categories,
  departments,
  hasFilters,
  total,
  onSearchChange,
  onCategoryChange,
  onDepartmentChange,
  onReset,
}: AssetFilterBarProps) => (
  <div className="flex flex-wrap items-center gap-2 border-t border-border-base pt-3">
    <label className="relative block min-w-[220px] flex-1 lg:max-w-sm">
      <Search
        size={16}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
      />
      <input
        type="search"
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        placeholder="Search by name, tag, serial or person"
        aria-label="Search assets"
        className="h-10 w-full rounded-full border border-border-base bg-surface-container-lowest pl-10 pr-4 text-sm text-on-surface placeholder:text-outline transition hover:border-outline focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15"
      />
    </label>
    <FilterSelect label="Category" value={categoryId} options={categories} onChange={onCategoryChange} />
    <FilterSelect label="Department" value={departmentId} options={departments} onChange={onDepartmentChange} />
    {hasFilters && (
      <button
        type="button"
        onClick={onReset}
        className="flex h-10 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-on-surface-variant transition hover:bg-page hover:text-danger-text"
      >
        <X size={14} aria-hidden="true" /> Clear
      </button>
    )}
    {total !== undefined && (
      <span className="ml-auto text-sm text-on-surface-variant">
        <span className="font-semibold text-on-surface">{total}</span> {total === 1 ? 'asset' : 'assets'}
      </span>
    )}
  </div>
)

export default AssetFilterBar
