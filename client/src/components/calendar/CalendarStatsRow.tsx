import { CalendarCheck2, CalendarClock, CalendarDays, Clock } from 'lucide-react'
import { useState } from 'react'
import { formatDate, formatDateTime } from '../../lib/format'
import type { CompanyEvent, Holiday } from '../../types/api'
import StatTile from '../ui/StatTile'

interface CalendarStatsRowProps {
  year: number
  holidays: Holiday[]
  events: CompanyEvent[]
}

const localToday = () => {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

const CalendarStatsRow = ({ year, holidays, events }: CalendarStatsRowProps) => {
  const [today] = useState(localToday)
  const [now] = useState(() => Date.now())
  const nextHoliday = holidays
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]
  const nextEvent = events
    .filter((event) => new Date(event.endAt ?? event.startAt).getTime() >= now)
    .sort((a, b) => a.startAt.localeCompare(b.startAt))[0]
  const workingDayHolidays = holidays.filter((holiday) => !holiday.isOptional).length

  return (
    <div className="grid grid-cols-2 gap-gutter xl:grid-cols-4">
      <StatTile
        icon={CalendarDays}
        tone="primary"
        label={`Holidays in ${year}`}
        value={holidays.length}
        sublabel={holidays.length !== workingDayHolidays ? `${holidays.length - workingDayHolidays} optional` : undefined}
      />
      <StatTile
        icon={CalendarClock}
        tone="warning"
        label="Next Holiday"
        value={nextHoliday?.name ?? '—'}
        sublabel={nextHoliday ? formatDate(nextHoliday.holidayDate) : undefined}
      />
      <StatTile icon={CalendarCheck2} tone="secondary" label={`Events in ${year}`} value={events.length} />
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
