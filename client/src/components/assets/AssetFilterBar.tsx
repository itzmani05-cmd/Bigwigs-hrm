import type { IdName } from '../../lib/assetsApi'
import FilterBar, { filterFieldClass, type FilterChip } from '../ui/FilterBar'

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
}: AssetFilterBarProps) => {
  const chips: FilterChip[] = []
  const category = categories.find((item) => item.id === categoryId)
  const department = departments.find((item) => item.id === departmentId)
  if (category) chips.push({ label: `Category: ${category.name}`, onRemove: () => onCategoryChange('') })
  if (department) chips.push({ label: `Department: ${department.name}`, onRemove: () => onDepartmentChange('') })

  return (
    <FilterBar
      search={{ value: search, onChange: onSearchChange, placeholder: 'Search by asset name, ID, serial, employee...' }}
      onReset={onReset}
      hasFilters={hasFilters}
      chips={chips.length > 1 ? chips : undefined}
    >
      <select value={categoryId} onChange={(e) => onCategoryChange(e.target.value)} aria-label="Category" className={filterFieldClass}>
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
      <select value={departmentId} onChange={(e) => onDepartmentChange(e.target.value)} aria-label="Department" className={filterFieldClass}>
        <option value="">All Departments</option>
        {departments.map((d) => (
          <option key={d.id} value={d.id}>
            {d.name}
          </option>
        ))}
      </select>
    </FilterBar>
  )
}

export default AssetFilterBar
