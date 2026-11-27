import { NOT_CHECKED_IN_STEP, employeeName } from '@/features/attendance/utils/teamAttendance'
import PersonCell from '@/shared/components/ui/PersonCell'
import type { Employee } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { Plus } from 'lucide-react'

interface NotCheckedInListProps {
  employees: Employee[]
  /** How many are listed; the rest sit behind "Show more". */
  shown: number
  onShowMore: () => void
  isToday: boolean
  canCorrect: boolean
  onMark: (employeeId: string) => void
}

export const NotCheckedInList = ({
  employees,
  shown,
  onShowMore,
  isToday,
  canCorrect,
  onMark,
}: NotCheckedInListProps) => (
  <section
    aria-label="Not checked in"
    className="overflow-hidden rounded-surface border border-warning-dot/40 bg-warning-bg"
  >
    <div className="px-4 py-3">
      <h2 className="flex items-center gap-2 text-sm font-semibold text-on-surface">
        Not checked in{' '}
        <span className="rounded-full bg-warning/20 px-2 py-0.5 text-xs font-semibold text-warning-text">
          {employees.length}
        </span>
      </h2>
      <p className="mt-0.5 text-xs text-on-surface-variant">
        Active employees with no check-in and no attendance marked {isToday ? 'today' : 'on this day'}.
      </p>
    </div>
    <ul className="grid grid-cols-1 border-t border-warning-dot/70 sm:grid-cols-2 xl:grid-cols-3">
      {employees.slice(0, shown).map((employee, index) => (
        <li key={employee.id} className="flex items-center gap-3 border-b border-warning-dot/50 px-4 py-2.5">
          <div className="min-w-0 flex-1">
            <PersonCell
              name={employeeName(employee)}
              src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)}
              seed={index}
              secondary={`${employee.employeeCode} · no check-in yet`}
            />
          </div>
          {canCorrect && (
            <button
              type="button"
              onClick={() => onMark(employee.id)}
              className="flex h-8 shrink-0 items-center gap-1 rounded-full bg-accent-tint px-3.5 text-xs font-semibold text-accent-on-tint transition hover:bg-accent-border"
            >
              <Plus size={13} />
              Mark
            </button>
          )}
        </li>
      ))}
    </ul>
    {employees.length > shown && (
      <div className="px-4 py-3 text-center">
        <button type="button" onClick={onShowMore} className="text-sm font-semibold text-accent hover:underline">
          Show {Math.min(NOT_CHECKED_IN_STEP, employees.length - shown)} more
          {employees.length - shown > NOT_CHECKED_IN_STEP ? ` (${employees.length - shown} remaining)` : ''}
        </button>
      </div>
    )}
  </section>
)
