import type { TeamAttendanceFiltersState } from '@/features/attendance/hooks/useTeamAttendanceFilters'
import type { TeamDayOverview } from '@/features/attendance/hooks/useTeamDayOverview'
import { employeeName, selectClass } from '@/features/attendance/utils/teamAttendance'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'
import type { Department, Employee, Shift } from '@/shared/types/api'
import { Search } from 'lucide-react'

interface TeamAttendanceToolbarProps {
  filters: TeamAttendanceFiltersState
  counts: TeamDayOverview['counts']
  departments: Department[] | undefined
  shifts: Shift[] | undefined
  /** The employee whose days are being shown, if one was picked from the week or month list. */
  chipEmployee: Employee | undefined
}

const statusOption = (value: string, label: string, count: number, dot?: string) => ({
  id: value,
  label: (
    <>
      {dot && <span className="h-2 w-2 rounded-full" style={{ backgroundColor: dot }} aria-hidden="true" />}
      {label}
    </>
  ),
  count,
})

/** Status chips (day view), search, department and shift filters. */
export const TeamAttendanceToolbar = ({
  filters,
  counts,
  departments,
  shifts,
  chipEmployee,
}: TeamAttendanceToolbarProps) => {
  const {
    view,
    status,
    setStatus,
    setPage,
    employeeId,
    setEmployeeId,
    search,
    setSearch,
    departmentId,
    setDepartmentId,
    shiftId,
    setShiftId,
    hasFilters,
    resetFilters,
  } = filters
  const { present: presentCount, late: lateCount, early: earlyCount, absent: absentCount } = counts

  return (
    <div className="flex flex-col gap-3 border-b border-border-base px-4 py-3 xl:flex-row xl:items-center xl:justify-between">
      {view === 'day' ? (
        <SegmentedControl
          role="group"
          ariaLabel="Filter by status"
          value={status}
          onChange={(next) => {
            setStatus(next)
            setPage(1)
          }}
          size="sm"
          options={[
            statusOption('', 'All', presentCount + lateCount + earlyCount + absentCount),
            statusOption('PRESENT', 'Present', presentCount, 'var(--success-dot)'),
            statusOption('LATE', 'Late', lateCount, 'var(--warning-dot)'),
            statusOption('ABSENT', 'Absent', absentCount, 'var(--danger-dot)'),
            statusOption('EARLY_CHECKOUT', 'Early out', earlyCount, 'var(--neutral-dot)'),
          ]}
        />
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="text-sm font-semibold text-on-surface">
            {employeeId ? 'Days' : view === 'week' ? 'This week' : 'This month'}
          </h2>
          {chipEmployee && (
            <button
              type="button"
              onClick={() => {
                setEmployeeId('')
                setPage(1)
              }}
              className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              {employeeName(chipEmployee)} <span aria-hidden="true">×</span>
              <span className="sr-only">Show everyone</span>
            </button>
          )}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <label className="relative block w-full sm:w-60">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => {
              setSearch(event.target.value)
              setPage(1)
            }}
            placeholder="Name or employee ID"
            aria-label="Search employees"
            className="h-10 w-full rounded-full border border-border-base bg-surface-container-lowest pl-10 pr-4 text-sm text-on-surface placeholder:text-outline transition hover:border-outline focus:border-primary focus:outline-none focus:ring-[3px] focus:ring-primary/15"
          />
        </label>
        <select
          value={departmentId}
          onChange={(event) => {
            setDepartmentId(event.target.value)
            setPage(1)
          }}
          aria-label="Department"
          className={selectClass}
        >
          <option value="">Department</option>
          {departments?.map((department) => (
            <option key={department.id} value={department.id}>
              {department.name}
            </option>
          ))}
        </select>
        <select
          value={shiftId}
          onChange={(event) => {
            setShiftId(event.target.value)
            setPage(1)
          }}
          aria-label="Shift"
          className={selectClass}
        >
          <option value="">Shift</option>
          {shifts?.map((shift) => (
            <option key={shift.id} value={shift.id}>
              {shift.name}
            </option>
          ))}
        </select>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="h-10 rounded-full px-3 text-sm font-semibold text-on-surface-variant transition hover:bg-page hover:text-danger-text"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  )
}
