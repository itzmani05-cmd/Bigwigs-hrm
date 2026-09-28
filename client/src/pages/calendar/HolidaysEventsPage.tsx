import { useQuery } from '@tanstack/react-query'
import CalendarStatsRow from '../../components/calendar/CalendarStatsRow'
import CalendarView from '../../components/calendar/CalendarView'
import EventsCard from '../../components/calendar/EventsCard'
import HolidaysCard from '../../components/calendar/HolidaysCard'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { CompanyEvent, Holiday } from '../../types/api'

const HolidaysEventsPage = () => {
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

  return (
    <div className="mx-auto flex w-full max-w-container-max flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-page-title text-on-surface tracking-tight">Holidays &amp; Company Events</h1>
          <p className="max-w-3xl text-body text-on-surface-variant">
            Manage official company holidays, festival breaks, optional leaves, and company-wide events.
          </p>
        </div>
      </div>

      <CalendarStatsRow />

      <CalendarView holidays={holidays ?? []} events={events ?? []} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <HolidaysCard />
        <EventsCard />
      </div>
    </div>
  )
}

export default HolidaysEventsPage
