import { RefreshCw, Search } from 'lucide-react'
import type { IdName } from '../../lib/assetsApi'
import { selectClass } from './constants'

interface AssetFilterBarProps {
  search: string
  categoryId: string
  departmentId: string
  categories: IdName[]
  departments: IdName[]
  hasFilters: boolean
  onSearchChange: (value: string) => void
  onCategoryChange: (value: string) => void
  onDepartmentChange: (value: string) => void
  onReset: () => void
}

const AssetFilterBar = ({
  search,
  categoryId,
  departmentId,
  categories,
  departments,
  hasFilters,
  onSearchChange,
  onCategoryChange,
  onDepartmentChange,
  onReset,
}: AssetFilterBarProps) => (
  <div className="flex flex-col gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-3.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
    <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-center">
      <div className="relative w-full lg:w-64">
        <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by asset name, ID, serial, employee..."
          className="w-full rounded-control border border-border-base bg-surface py-2 pl-9 pr-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>
      <select value={categoryId} onChange={(e) => onCategoryChange(e.target.value)} className={selectClass}>
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select value={departmentId} onChange={(e) => onDepartmentChange(e.target.value)} className={selectClass}>
        <option value="">All Departments</option>
        {departments.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
    </div>
    <button
      type="button"
      onClick={onReset}
      disabled={!hasFilters}
      className="flex shrink-0 items-center gap-1.5 self-end rounded-control border border-border-base px-3 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low disabled:cursor-not-allowed disabled:opacity-50 lg:self-auto"
    >
      <RefreshCw size={14} />
      Reset
    </button>
  </div>
)

export default AssetFilterBar
