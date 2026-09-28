import { useQuery } from '@tanstack/react-query'
import { CalendarCheck2, CalendarClock, CalendarDays, Clock } from 'lucide-react'
import StatTile from '../ui/StatTile'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { CompanyEvent, Holiday } from '../../types/api'
import { formatDate, formatDateTime } from '../../lib/format'

const CalendarStatsRow = () => {
  const { hasPermission } = useAuth()
  const canHolidays = hasPermission('holidays:read')
  const canEvents = hasPermission('events:read')

  const { data: holidays } = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canHolidays,
  })
  const { data: events } = useQuery({
    queryKey: ['events'],
    queryFn: async () => (await api.get<CompanyEvent[]>('/events')).data,
    enabled: canEvents,
  })

  const today = new Date().toISOString().slice(0, 10)
  const now = new Date().toISOString()
  const nextHoliday = (holidays ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]
  const nextEvent = (events ?? []).filter((event) => event.startAt >= now).sort((a, b) => a.startAt.localeCompare(b.startAt))[0]

  return (
    <div className="grid grid-cols-2 gap-gutter xl:grid-cols-4">
      <StatTile icon={CalendarDays} tone="primary" label="Total Holidays" value={holidays?.length ?? 0} />
      <StatTile
        icon={CalendarClock}
        tone="warning"
        label="Next Holiday"
        value={nextHoliday?.name ?? '—'}
        sublabel={nextHoliday ? formatDate(nextHoliday.holidayDate) : undefined}
      />
      <StatTile icon={CalendarCheck2} tone="secondary" label="Total Events" value={events?.length ?? 0} />
      <StatTile
        icon={Clock}
        tone="success"
        label="Next Event"
        value={nextEvent?.title ?? '—'}
        sublabel={nextEvent ? formatDateTime(nextEvent.startAt) : undefined}
      />
    </div>
  )
}

export default CalendarStatsRow
