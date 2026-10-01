import { useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import CalendarStatsRow from '../../components/calendar/CalendarStatsRow'
import CalendarView from '../../components/calendar/CalendarView'
import EventForm from '../../components/calendar/EventForm'
import HolidayForm from '../../components/calendar/HolidayForm'
import { useAuth } from '../../context/AuthContext'
import { api } from '../../lib/api'
import type { Birthday, CompanyEvent, Holiday } from '../../types/api'

const HolidaysEventsPage = () => {
  const { hasPermission } = useAuth()
  const canHolidays = hasPermission('holidays:read')
  const canEvents = hasPermission('events:read')
  const canCalendar = hasPermission('calendar:read')
  const canCreateHoliday = hasPermission('holidays:create')
  const canCreateEvent = hasPermission('events:create')
  const [openForm, setOpenForm] = useState<'holiday' | 'event' | null>(null)
  const toggleForm = (form: 'holiday' | 'event') => setOpenForm((prev) => (prev === form ? null : form))
  const closeForm = () => setOpenForm(null)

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
  const { data: birthdays } = useQuery({
    queryKey: ['calendar', 'birthdays'],
    queryFn: async () => (await api.get<Birthday[]>('/calendar/birthdays')).data,
    enabled: canCalendar,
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
        {(canCreateHoliday || canCreateEvent) && (
          <div className="flex shrink-0 gap-2">
            {canCreateHoliday && (
              <button
                type="button"
                onClick={() => toggleForm('holiday')}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
              >
                <Plus size={16} />
                Add Holiday
              </button>
            )}
            {canCreateEvent && (
              <button
                type="button"
                onClick={() => toggleForm('event')}
                className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
              >
                <Plus size={16} />
                Add Event
              </button>
            )}
          </div>
        )}
      </div>

      {openForm && (
        <div className="rounded-xl bg-surface-container-lowest shadow-sm">
          {openForm === 'holiday' ? (
            <HolidayForm onSaved={closeForm} onCancel={closeForm} />
          ) : (
            <EventForm onSaved={closeForm} onCancel={closeForm} />
          )}
        </div>
      )}

      <CalendarStatsRow />

      <CalendarView holidays={holidays ?? []} events={events ?? []} birthdays={birthdays ?? []} />
    </div>
  )
}

export default HolidaysEventsPage
