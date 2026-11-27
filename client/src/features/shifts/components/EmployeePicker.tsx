import { useQuery } from '@tanstack/react-query'
import { useMemo, useState } from 'react'
import { api } from '@/shared/api/client'
import type { Employee, PaginatedResult } from '@/shared/types/api'
import { inputClass } from '@/shared/components/ui/formStyles'
import { personName } from '@/features/shifts/api/shiftPlannerApi'

/** Pick several active employees, with a name/code search and select-all for what is showing. */
const EmployeePicker = ({ value, onChange }: { value: string[]; onChange: (ids: string[]) => void }) => {
  const [search, setSearch] = useState('')
  const { data, isLoading } = useQuery({
    queryKey: ['employees', 'shift-planner-picker'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500 } })).data.items.filter(
        (e) => e.employmentStatus === 'ACTIVE',
      ),
    staleTime: 60 * 1000,
  })

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase()
    return (data ?? []).filter(
      (e) => !q || personName(e).toLowerCase().includes(q) || e.employeeCode.toLowerCase().includes(q),
    )
  }, [data, search])

  const selected = new Set(value)
  const allVisibleSelected = visible.length > 0 && visible.every((e) => selected.has(e.id))
  const toggle = (id: string) => onChange(selected.has(id) ? value.filter((v) => v !== id) : [...value, id])
  const toggleVisible = () =>
    onChange(
      allVisibleSelected
        ? value.filter((id) => !visible.some((e) => e.id === id))
        : [...new Set([...value, ...visible.map((e) => e.id)])],
    )

  return (
    <div className="rounded-control border border-border-base bg-surface-container-lowest">
      <div className="flex items-center gap-2 border-b border-border-base p-2">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name or code"
          aria-label="Search employees"
          className={inputClass}
        />
        <button
          type="button"
          onClick={toggleVisible}
          className="shrink-0 text-xs font-semibold text-primary hover:underline"
        >
          {allVisibleSelected ? 'Clear shown' : 'Select shown'}
        </button>
      </div>
      <ul className="max-h-56 overflow-y-auto p-1">
        {isLoading && <li className="px-3 py-2 text-sm text-on-surface-variant">Loading employees…</li>}
        {visible.map((e) => (
          <li key={e.id}>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-control px-2 py-1.5 text-sm hover:bg-surface-container">
              <input type="checkbox" checked={selected.has(e.id)} onChange={() => toggle(e.id)} />
              <span className="font-medium text-on-surface">{personName(e)}</span>
              <span className="text-xs text-on-surface-variant">
                {e.employeeCode}
                {e.shift ? ` · ${e.shift.name}` : ''}
              </span>
            </label>
          </li>
        ))}
        {!isLoading && visible.length === 0 && (
          <li className="px-3 py-2 text-sm text-on-surface-variant">No employees match.</li>
        )}
      </ul>
      <p className="border-t border-border-base px-3 py-1.5 text-xs text-on-surface-variant">{value.length} selected</p>
    </div>
  )
}

export default EmployeePicker
