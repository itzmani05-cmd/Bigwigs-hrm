import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { buildBirthdayMap, buildDayMap } from '../../components/calendar/calendarItems'
import CalendarItemModal from '../../components/calendar/CalendarItemModal'
import CalendarStatsRow from '../../components/calendar/CalendarStatsRow'
import CalendarView from '../../components/calendar/CalendarView'
import DayItemsModal from '../../components/calendar/DayItemsModal'
import EventForm from '../../components/calendar/EventForm'
import HolidayForm from '../../components/calendar/HolidayForm'
import { ErrorState } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage } from '../../lib/api'
import { fetchBirthdays, fetchCalendarYear, type CalendarItem } from '../../lib/calendarApi'

const HolidaysEventsPage = () => {
  const { hasPermission } = useAuth()
  const canCalendar = hasPermission('calendar:read')
  const canCreateHoliday = hasPermission('holidays:create')
  const canCreateEvent = hasPermission('events:create')

  const [anchor, setAnchor] = useState(() => new Date())
  const [openForm, setOpenForm] = useState<'holiday' | 'event' | null>(null)
  const [selectedItem, setSelectedItem] = useState<CalendarItem | null>(null)
  const [selectedDay, setSelectedDay] = useState<{ date: Date; items: CalendarItem[] } | null>(null)
  const year = anchor.getFullYear()

  const toggleForm = (form: 'holiday' | 'event') => setOpenForm((prev) => (prev === form ? null : form))
  const closeForm = () => setOpenForm(null)

  const { data, isFetching, error } = useQuery({
    queryKey: ['calendar', 'year', year],
    queryFn: () => fetchCalendarYear(year),
    enabled: canCalendar,
    placeholderData: keepPreviousData,
  })
  const { data: birthdays } = useQuery({
    queryKey: ['calendar', 'birthdays'],
    queryFn: fetchBirthdays,
    enabled: canCalendar,
    staleTime: 60 * 60_000,
  })

  const holidays = useMemo(() => data?.holidays ?? [], [data])
  const events = useMemo(() => data?.events ?? [], [data])
  const dayMap = useMemo(() => buildDayMap(holidays, events, data?.leaves ?? []), [holidays, events, data])
  const birthdayMap = useMemo(() => buildBirthdayMap(birthdays ?? []), [birthdays])

  const yearEvents = events.filter((event) => new Date(event.startAt).getFullYear() === year)

  return (
    <div className="mx-auto flex w-full max-w-container-max flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-page-title text-on-surface tracking-tight">Holidays &amp; Company Events</h1>
          <p className="max-w-3xl text-body text-on-surface-variant">
            Company holidays, events and {data?.leaveScope === 'COMPANY' ? 'everyone’s' : 'your team’s'} approved leave. Click any
            item for details.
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

      {error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load the calendar.')} />
      ) : (
        <>
          <CalendarStatsRow year={year} holidays={holidays} events={yearEvents} />
          <CalendarView
            anchor={anchor}
            onAnchorChange={setAnchor}
            dayMap={dayMap}
            birthdayMap={birthdayMap}
            loading={isFetching}
            onSelectItem={setSelectedItem}
            onSelectDay={(date, items) => setSelectedDay({ date, items })}
          />
        </>
      )}

      {selectedDay && !selectedItem && (
        <DayItemsModal
          date={selectedDay.date}
          items={selectedDay.items}
          onSelect={setSelectedItem}
          onClose={() => setSelectedDay(null)}
        />
      )}
      {selectedItem && (
        <CalendarItemModal
          key={selectedItem.key}
          item={selectedItem}
          onClose={() => {
            setSelectedItem(null)
            setSelectedDay(null)
          }}
        />
      )}
    </div>
  )
}

export default HolidaysEventsPage
