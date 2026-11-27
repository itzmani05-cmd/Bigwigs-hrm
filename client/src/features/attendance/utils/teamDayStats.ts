import { shortName } from './teamAttendance'
import { timeInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import type { TeamDayOverview } from '@/features/attendance/hooks/useTeamDayOverview'
import type { StatItem } from '@/shared/components/ui/StatStrip'
import type { Employee } from '@/shared/types/api'

/** The figures strip above the day view. */
export const teamDayStats = (
  overview: TeamDayOverview,
  employees: Employee[] | undefined,
  isToday: boolean,
): StatItem[] => {
  const { counts, loading, dayItems, notCheckedInAll } = overview
  const activeCount = (employees ?? []).filter((employee) => employee.employmentStatus === 'ACTIVE').length
  const firstLate = dayItems.find((record) => record.status === 'LATE')
  const firstAbsent = dayItems.find((record) => record.status === 'ABSENT')
  return [
    {
      label: 'Present',
      dot: 'var(--success-dot)',
      value: counts.present,
      loading: loading.present,
      chip:
        activeCount && counts.present
          ? { text: `${Math.round((counts.present / activeCount) * 100)}%`, tone: 'good' }
          : undefined,
      note: activeCount ? `of ${activeCount} active employees` : 'No one present yet',
    },
    {
      label: 'Late',
      dot: 'var(--warning-dot)',
      value: counts.late,
      loading: loading.late,
      chip: firstLate?.employee ? { text: shortName(firstLate.employee), tone: 'warn' } : undefined,
      note: firstLate?.checkInAt
        ? `in at ${timeInCompanyZone(firstLate.checkInAt)} · ${firstLate.lateMinutes} min late${counts.late > 1 ? ` (+${counts.late - 1} more)` : ''}`
        : 'no late check-ins',
    },
    {
      label: 'Early checkout',
      dot: 'var(--neutral-dot)',
      value: counts.early,
      loading: loading.early,
      note: counts.early ? 'left before shift end' : 'no one left before shift end',
    },
    {
      label: 'Absent',
      dot: 'var(--danger-dot)',
      value: counts.absent,
      loading: loading.absent,
      chip: firstAbsent?.employee ? { text: shortName(firstAbsent.employee), tone: 'bad' } : undefined,
      note: counts.absent ? 'marked absent by HR' : 'no one absent',
    },
    {
      label: 'Not checked in',
      value: notCheckedInAll.length,
      loading: loading.records,
      chip: notCheckedInAll.length && isToday ? { text: 'Act now', tone: 'warn' } : undefined,
      note: 'no check-in, no leave, not marked',
    },
  ]
}
