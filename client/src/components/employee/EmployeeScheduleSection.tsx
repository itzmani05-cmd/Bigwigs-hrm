import { useQuery } from '@tanstack/react-query'
import { addDays, format } from 'date-fns'
import { CalendarDays, PartyPopper, Plane } from 'lucide-react'
import type { ReactNode } from 'react'
import { api, getApiErrorMessage } from '../../lib/api'
import type { CalendarRangeData } from '../../lib/calendarApi'
import { formatDate, formatDateTime } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'
import { ListSkeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/States'

const DAYS_AHEAD = 90

type Entry = { key: string; sortKey: string; icon: ReactNode; title: string; when: string; detail?: string }

const dateRange = (start: string, end: string) =>
  start.slice(0, 10) === end.slice(0, 10) ? formatDate(start) : `${formatDate(start)} – ${formatDate(end)}`

/**
 * The employee's next 90 days: their approved leave, events they're attending
 * and company holidays. The server limits this to yourself, your team, or
 * everyone for HR/admins.
 */
const EmployeeScheduleSection = ({ employeeId }: { employeeId: string }) => {
  const today = new Date()
  const from = format(today, 'yyyy-MM-dd')
  const to = format(addDays(today, DAYS_AHEAD), 'yyyy-MM-dd')

  const { data, isLoading, error } = useQuery({
    queryKey: ['calendar', 'employee', employeeId, from],
    queryFn: async () =>
      (await api.get<Omit<CalendarRangeData, 'leaveScope'>>(`/employees/${employeeId}/calendar`, { params: { from, to } })).data,
  })

  const entries: Entry[] = data
    ? [
        ...data.leaves.map((leave) => ({
          key: `leave-${leave.id}`,
          sortKey: leave.startDate,
          icon: <Plane size={16} className="text-warning-text" />,
          title: leave.leaveType,
          when: dateRange(leave.startDate, leave.endDate),
          detail: leave.isHalfDay ? 'Half day' : `${leave.days} working day${leave.days === 1 ? '' : 's'}`,
        })),
        ...data.events.map((event) => ({
          key: `event-${event.id}`,
          sortKey: event.startAt,
          icon: <PartyPopper size={16} className="text-primary" />,
          title: event.title,
          when: formatDateTime(event.startAt),
          detail: event.location ?? undefined,
        })),
        ...data.holidays.map((holiday) => ({
          key: `holiday-${holiday.id}`,
          sortKey: holiday.holidayDate,
          icon: <CalendarDays size={16} className="text-on-surface-variant" />,
          title: holiday.name,
          when: formatDate(holiday.holidayDate),
          detail: holiday.isOptional ? 'Optional holiday' : 'Holiday',
        })),
      ].sort((a, b) => a.sortKey.localeCompare(b.sortKey))
    : []

  return (
    <Card>
      <CardHeader title="Upcoming" subtitle={`Leave, events and holidays in the next ${DAYS_AHEAD} days.`} />
      {isLoading ? (
        <ListSkeleton rows={4} label="Loading schedule" />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load this calendar.')} />
      ) : entries.length === 0 ? (
        <EmptyState message="Nothing scheduled in the next 90 days." />
      ) : (
        <ul className="divide-y divide-border-base">
          {entries.map((entry) => (
            <li key={entry.key} className="flex items-start gap-3 py-3">
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-control bg-surface-container-high">
                {entry.icon}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-on-surface">{entry.title}</p>
                <p className="text-xs text-on-surface-variant">
                  {entry.when}
                  {entry.detail ? ` · ${entry.detail}` : ''}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export default EmployeeScheduleSection
