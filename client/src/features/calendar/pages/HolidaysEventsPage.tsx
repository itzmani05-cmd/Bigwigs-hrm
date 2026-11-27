import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { buildBirthdayMap, buildDayMap } from '@/features/calendar/utils/calendarItems'
import CalendarItemModal from '@/features/calendar/components/CalendarItemModal'
import CalendarView from '@/features/calendar/components/CalendarView'
import DayItemsModal from '@/features/calendar/components/DayItemsModal'
import EventForm from '@/features/calendar/components/EventForm'
import HolidayForm from '@/features/calendar/components/HolidayForm'
import { ErrorState } from '@/shared/components/ui/States'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchBirthdays, fetchCalendarYear, type CalendarItem } from '@/features/calendar/api/calendar'
import PageHeader from '@/shared/components/ui/PageHeader'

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

  return (
    <div className="mx-auto flex w-full max-w-container-max flex-col gap-6">
      <PageHeader
        title="Holidays &amp; Company Events"
        subtitle={
          <>
            Company holidays, events and {data?.leaveScope === 'COMPANY' ? 'everyone’s' : 'your team’s'} approved leave.
            Click any item for details.
          </>
        }
        actions={
          <>
            {(canCreateHoliday || canCreateEvent) && (
              <div className="flex shrink-0 gap-2">
                {canCreateHoliday && (
                  <button
                    type="button"
                    onClick={() => toggleForm('holiday')}
                    className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
                  >
                    <Plus size={16} />
                    Add Holiday
                  </button>
                )}
                {canCreateEvent && (
                  <button
                    type="button"
                    onClick={() => toggleForm('event')}
                    className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
                  >
                    <Plus size={16} />
                    Add Event
                  </button>
                )}
              </div>
            )}
          </>
        }
      />

      {openForm && (
        <div className="rounded-surface bg-surface-container-lowest shadow-sm">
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
