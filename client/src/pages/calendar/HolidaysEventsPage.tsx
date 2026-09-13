import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CalendarDays, Clock, Download, MapPin, Pencil, Plus, Sparkles, Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import CalendarView, { type CalendarMode, type DayInfo } from '../../components/calendar/CalendarView'
import DownloadCalendarModal from '../../components/calendar/DownloadCalendarModal'
import Drawer from '../../components/ui/Drawer'
import Modal from '../../components/ui/Modal'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import RequirePermission from '../../components/layout/RequirePermission'
import { useAuth } from '../../context/AuthContext'
import { calendarYearQueryKey, useCalendarYear, type CalendarYearData } from '../../hooks/useCalendarYear'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { CompanyEvent, Holiday } from '../../types/api'

export const inputClass =
  'w-full rounded-lg border border-border-base bg-bg-subtle px-3 py-2 text-sm text-on-surface transition-colors focus:border-primary focus:bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary/20'

const holidaySchema = z.object({
  name: z.string().min(2, 'Name is required'),
  holidayDate: z.string().min(1, 'Date is required'),
  holidayType: z.string().min(1, 'Select a type'),
  description: z.string().optional(),
  isOptional: z.boolean().optional(),
})
type HolidayFormValues = z.infer<typeof holidaySchema>

const eventSchema = z
  .object({
    title: z.string().min(2, 'Title is required'),
    startAt: z.string().min(1, 'Start date/time is required'),
    endAt: z.string().optional(),
    description: z.string().optional(),
  })
  .refine((values) => !values.endAt || values.endAt >= values.startAt, {
    message: 'End must be after start',
    path: ['endAt'],
  })
type EventFormValues = z.infer<typeof eventSchema>

const HOLIDAY_CHIP: Record<string, string> = {
  PUBLIC: 'bg-danger/10 text-danger',
  RESTRICTED: 'bg-tertiary/10 text-tertiary',
  COMPANY: 'bg-secondary/10 text-secondary',
  NATIONAL: 'bg-success/10 text-success',
}

const toDatetimeLocal = (iso: string) => {
  const date = new Date(iso)
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

const KpiTile = ({ label, value, caption }: { label: string; value: string; caption?: string }) => (
  <div className="flex flex-col gap-0.5 rounded-xl bg-surface-container-lowest p-3.5 shadow-sm">
    <span className="text-label-caps uppercase text-outline">{label}</span>
    <span className="truncate text-body-semibold text-on-surface">{value}</span>
    {caption && <span className="truncate text-caption text-on-surface-variant">{caption}</span>}
  </div>
)

type UpcomingItem =
  | { kind: 'holiday'; date: string; data: Holiday }
  | { kind: 'event'; date: string; data: CompanyEvent }

const UpcomingRow = ({ item }: { item: UpcomingItem }) => {
  const isHoliday = item.kind === 'holiday'
  const label = isHoliday ? item.data.name : item.data.title
  const chipClass = isHoliday ? (HOLIDAY_CHIP[item.data.holidayType] ?? 'bg-outline/10 text-outline') : 'bg-primary/10 text-primary'
  const chipLabel = isHoliday ? item.data.holidayType.toLowerCase() : 'event'

  return (
    <div className="flex items-start gap-3 rounded-lg p-2.5 transition-colors hover:bg-bg-subtle">
      <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-surface-container-high text-on-surface-variant">
        {isHoliday ? <Sparkles size={15} /> : <CalendarDays size={15} />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-body-semibold text-on-surface">{label}</p>
        <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
          <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold capitalize ${chipClass}`}>{chipLabel}</span>
          <span className="text-caption text-on-surface-variant">
            {new Date(item.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
          </span>
        </div>
      </div>
    </div>
  )
}

interface DayDetailDrawerProps {
  day: DayInfo
  onClose: () => void
  canEditHoliday: boolean
  canDeleteHoliday: boolean
  canEditEvent: boolean
  canDeleteEvent: boolean
  onEditHoliday: (holiday: Holiday) => void
  onDeleteHoliday: (holiday: Holiday) => void
  onEditEvent: (event: CompanyEvent) => void
  onDeleteEvent: (event: CompanyEvent) => void
}

const DayDetailDrawer = ({
  day,
  onClose,
  canEditHoliday,
  canDeleteHoliday,
  canEditEvent,
  canDeleteEvent,
  onEditHoliday,
  onDeleteHoliday,
  onEditEvent,
  onDeleteEvent,
}: DayDetailDrawerProps) => {
  const hasItems = day.holidays.length > 0 || day.events.length > 0

  return (
    <Drawer
      title={day.date.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
      onClose={onClose}
    >
      {!hasItems ? (
        <EmptyState message="Nothing scheduled for this day." />
      ) : (
        <div className="flex flex-col gap-4">
          {day.holidays.map((holiday) => (
            <div key={holiday.id} className="rounded-lg border border-border-base p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-body-semibold text-on-surface">{holiday.name}</p>
                  <span className={`mt-1 inline-block rounded px-1.5 py-0.5 text-[10px] font-semibold capitalize ${HOLIDAY_CHIP[holiday.holidayType] ?? 'bg-outline/10 text-outline'}`}>
                    {holiday.holidayType.toLowerCase()}
                  </span>
                  {holiday.isOptional && (
                    <span className="ml-1.5 inline-block rounded bg-outline/10 px-1.5 py-0.5 text-[10px] font-semibold text-outline">
                      Optional
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {canEditHoliday && (
                    <button
                      type="button"
                      onClick={() => onEditHoliday(holiday)}
                      className="rounded p-1.5 text-outline transition hover:bg-surface-container-high hover:text-on-surface"
                      aria-label="Edit holiday"
                    >
                      <Pencil size={15} />
                    </button>
                  )}
                  {canDeleteHoliday && (
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete "${holiday.name}"? This cannot be undone.`)) {
                          onDeleteHoliday(holiday)
                        }
                      }}
                      className="rounded p-1.5 text-outline transition hover:bg-danger/10 hover:text-danger"
                      aria-label="Delete holiday"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
              {holiday.description && <p className="mt-2 text-sm text-on-surface-variant">{holiday.description}</p>}
            </div>
          ))}
          {day.events.map((event) => (
            <div key={event.id} className="rounded-lg border border-border-base p-3.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-body-semibold text-on-surface">{event.title}</p>
                  <div className="mt-1 flex items-center gap-1 text-caption text-on-surface-variant">
                    <Clock size={12} />
                    {new Date(event.startAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}
                    {event.endAt && ` – ${new Date(event.endAt).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`}
                  </div>
                  {event.location && (
                    <div className="mt-0.5 flex items-center gap-1 text-caption text-on-surface-variant">
                      <MapPin size={12} />
                      {event.location}
                    </div>
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  {canEditEvent && (
                    <button
                      type="button"
                      onClick={() => onEditEvent(event)}
                      className="rounded p-1.5 text-outline transition hover:bg-surface-container-high hover:text-on-surface"
                      aria-label="Edit event"
                    >
                      <Pencil size={15} />
                    </button>
                  )}
                  {canDeleteEvent && (
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(`Delete "${event.title}"? This cannot be undone.`)) {
                          onDeleteEvent(event)
                        }
                      }}
                      className="rounded p-1.5 text-outline transition hover:bg-danger/10 hover:text-danger"
                      aria-label="Delete event"
                    >
                      <Trash2 size={15} />
                    </button>
                  )}
                </div>
              </div>
              {event.description && <p className="mt-2 text-sm text-on-surface-variant">{event.description}</p>}
            </div>
          ))}
        </div>
      )}
    </Drawer>
  )
}

const HolidayFormModal = ({
  year,
  defaultDate,
  holiday,
  onClose,
}: {
  year: number
  defaultDate?: string
  holiday?: Holiday
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const isEdit = !!holiday
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HolidayFormValues>({
    resolver: zodResolver(holidaySchema),
    defaultValues: holiday
      ? {
          name: holiday.name,
          holidayDate: holiday.holidayDate.slice(0, 10),
          holidayType: holiday.holidayType,
          description: holiday.description ?? undefined,
          isOptional: holiday.isOptional,
        }
      : { holidayDate: defaultDate },
  })

  const mutation = useMutation({
    mutationFn: async (values: HolidayFormValues) =>
      isEdit
        ? (await api.patch<Holiday>(`/holidays/${holiday.id}`, values)).data
        : (await api.post<Holiday>('/holidays', values)).data,
    onSuccess: (saved) => {
      const savedYear = Number(saved.holidayDate.slice(0, 4))

      queryClient.setQueryData<CalendarYearData>(calendarYearQueryKey(year), (prev) => {
        if (!prev) return prev
        if (savedYear !== year) {
          // Edited across a year boundary — drop it from this year's cache.
          return { ...prev, holidays: prev.holidays.filter((item) => item.id !== saved.id) }
        }
        const exists = prev.holidays.some((item) => item.id === saved.id)
        return {
          ...prev,
          holidays: exists
            ? prev.holidays.map((item) => (item.id === saved.id ? saved : item))
            : [...prev.holidays, saved],
        }
      })
      if (savedYear !== year) {
        queryClient.invalidateQueries({ queryKey: calendarYearQueryKey(savedYear) })
      }

      toast.success(isEdit ? 'Holiday updated' : 'Holiday added')
      onClose()
    },
    onError: (error) => toastApiError(error, isEdit ? 'Could not update holiday.' : 'Could not add holiday.'),
  })

  return (
    <Modal title={isEdit ? 'Edit Holiday' : 'Add Holiday'} onClose={onClose}>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
        <input className={inputClass} placeholder="e.g. New Year's Day" {...register('name')} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input type="date" className={inputClass} {...register('holidayDate')} />
          <select className={inputClass} {...register('holidayType')}>
            <option value="">Select type</option>
            <option value="NATIONAL">National</option>
            <option value="PUBLIC">Public</option>
            <option value="RESTRICTED">Restricted</option>
            <option value="COMPANY">Company</option>
          </select>
        </div>
        <label className="flex items-center gap-2 text-sm text-on-surface-variant">
          <input type="checkbox" {...register('isOptional')} />
          Optional holiday
        </label>
        <textarea className={`${inputClass} resize-none`} rows={2} placeholder="Description (optional)" {...register('description')} />
        {(errors.name || errors.holidayDate || errors.holidayType) && (
          <p className="text-sm text-danger">{errors.name?.message || errors.holidayDate?.message || errors.holidayType?.message}</p>
        )}
        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container">
            Cancel
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
          >
            {mutation.isPending ? 'Saving...' : isEdit ? 'Update Holiday' : 'Save Holiday'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const EventFormModal = ({
  year,
  defaultStartAt,
  event,
  onClose,
}: {
  year: number
  defaultStartAt?: string
  event?: CompanyEvent
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const isEdit = !!event
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: event
      ? {
          title: event.title,
          startAt: toDatetimeLocal(event.startAt),
          endAt: event.endAt ? toDatetimeLocal(event.endAt) : undefined,
          description: event.description ?? undefined,
        }
      : { startAt: defaultStartAt },
  })

  const mutation = useMutation({
    mutationFn: async (values: EventFormValues) =>
      isEdit
        ? (await api.patch<CompanyEvent>(`/events/${event.id}`, values)).data
        : (await api.post<CompanyEvent>('/events', values)).data,
    onSuccess: (saved) => {
      const savedYear = new Date(saved.startAt).getFullYear()

      queryClient.setQueryData<CalendarYearData>(calendarYearQueryKey(year), (prev) => {
        if (!prev) return prev
        if (savedYear !== year) {
          return { ...prev, events: prev.events.filter((item) => item.id !== saved.id) }
        }
        const exists = prev.events.some((item) => item.id === saved.id)
        return {
          ...prev,
          events: exists
            ? prev.events.map((item) => (item.id === saved.id ? saved : item))
            : [...prev.events, saved],
        }
      })
      if (savedYear !== year) {
        queryClient.invalidateQueries({ queryKey: calendarYearQueryKey(savedYear) })
      }

      toast.success(isEdit ? 'Event updated' : 'Event added')
      onClose()
    },
    onError: (error) => toastApiError(error, isEdit ? 'Could not update event.' : 'Could not add event.'),
  })

  return (
    <Modal title={isEdit ? 'Edit Company Event' : 'Add Company Event'} onClose={onClose}>
      <form className="flex flex-col gap-3" onSubmit={handleSubmit((values) => mutation.mutate(values))}>
        <input className={inputClass} placeholder="Event title" {...register('title')} />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-caption text-on-surface-variant">Starts</span>
            <input type="datetime-local" className={inputClass} {...register('startAt')} />
          </label>
          <label className="block">
            <span className="mb-1 block text-caption text-on-surface-variant">Ends (optional)</span>
            <input type="datetime-local" className={inputClass} {...register('endAt')} />
          </label>
        </div>
        <textarea
          className={`${inputClass} resize-none`}
          rows={2}
          placeholder="Add details for team leads, emergency cover protocols, or event links..."
          {...register('description')}
        />
        {(errors.title || errors.startAt || errors.endAt) && (
          <p className="text-sm text-danger">{errors.title?.message || errors.startAt?.message || errors.endAt?.message}</p>
        )}
        <div className="flex justify-end gap-2 pt-1">
          <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container">
            Cancel
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
          >
            {mutation.isPending ? 'Saving...' : isEdit ? 'Update Event' : 'Save Event'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

type ModalState =
  | { type: 'holiday'; record?: Holiday }
  | { type: 'event'; record?: CompanyEvent }
  | null

const HolidaysEventsPageContent = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const canEditHolidays = hasPermission('holidays:update')
  const canCreateHolidays = hasPermission('holidays:create')
  const canDeleteHolidays = hasPermission('holidays:delete')
  const canEditEvents = hasPermission('events:update')
  const canCreateEvents = hasPermission('events:create')
  const canDeleteEvents = hasPermission('events:delete')
  const canDownload = hasPermission('calendar:download')

  const [anchor, setAnchor] = useState(() => new Date())
  const [mode, setMode] = useState<CalendarMode>('month')
  const [selectedDay, setSelectedDay] = useState<DayInfo | null>(null)
  const [activeModal, setActiveModal] = useState<ModalState>(null)
  const [showDownloadModal, setShowDownloadModal] = useState(false)

  const year = anchor.getFullYear()
  const { data, isLoading, error: loadError } = useCalendarYear(year)
  const holidays = useMemo(() => data?.holidays ?? [], [data])
  const events = useMemo(() => data?.events ?? [], [data])

  const deleteHolidayMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/holidays/${id}`),
    onSuccess: (_, id) => {
      queryClient.setQueryData<CalendarYearData>(calendarYearQueryKey(year), (prev) =>
        prev ? { ...prev, holidays: prev.holidays.filter((item) => item.id !== id) } : prev,
      )
      toast.success('Holiday deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete holiday.'),
  })

  const deleteEventMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/events/${id}`),
    onSuccess: (_, id) => {
      queryClient.setQueryData<CalendarYearData>(calendarYearQueryKey(year), (prev) =>
        prev ? { ...prev, events: prev.events.filter((item) => item.id !== id) } : prev,
      )
      toast.success('Event deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete event.'),
  })

  const today = new Date().toISOString().slice(0, 10)
  const now = new Date().toISOString()

  const nextHoliday = holidays
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]
  const nextEvent = events.filter((event) => event.startAt >= now).sort((a, b) => a.startAt.localeCompare(b.startAt))[0]

  const upcoming = useMemo<UpcomingItem[]>(() => {
    const holidayItems: UpcomingItem[] = holidays
      .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
      .map((holiday) => ({ kind: 'holiday', date: holiday.holidayDate, data: holiday }))
    const eventItems: UpcomingItem[] = events
      .filter((event) => event.startAt >= now)
      .map((event) => ({ kind: 'event', date: event.startAt, data: event }))
    return [...holidayItems, ...eventItems].sort((a, b) => a.date.localeCompare(b.date)).slice(0, 8)
  }, [holidays, events, today, now])

  return (
    <div className="mx-auto flex w-full max-w-container-max flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-page-title text-on-surface tracking-tight">Calendar</h1>
          <p className="max-w-3xl text-body text-on-surface-variant">
            Holidays, festival breaks, optional leaves, and company-wide events — all in one place.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {canDownload && (
            <button
              type="button"
              onClick={() => setShowDownloadModal(true)}
              className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-body-semibold text-on-surface shadow-sm transition-colors hover:bg-surface-container-high"
            >
              <Download size={16} />
              Download
            </button>
          )}
          {canCreateHolidays && (
            <button
              type="button"
              onClick={() => setActiveModal({ type: 'holiday' })}
              className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-2 text-body-semibold text-on-surface shadow-sm transition-colors hover:bg-surface-container-high"
            >
              <Plus size={16} />
              Holiday
            </button>
          )}
          {canCreateEvents && (
            <button
              type="button"
              onClick={() => setActiveModal({ type: 'event' })}
              className="flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-body-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
            >
              <Plus size={16} />
              Event
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="rounded-2xl bg-surface-container-lowest p-8 shadow-sm">
          <Spinner label="Loading calendar..." />
        </div>
      ) : loadError ? (
        <div className="rounded-2xl bg-surface-container-lowest p-8 shadow-sm">
          <ErrorState message={getApiErrorMessage(loadError, 'Could not load calendar data.')} />
        </div>
      ) : (
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
          <div className="min-w-0 flex-1">
            <CalendarView
              holidays={holidays}
              events={events}
              onSelectDay={setSelectedDay}
              selectedDate={selectedDay?.date}
              anchor={anchor}
              mode={mode}
              onAnchorChange={setAnchor}
              onModeChange={setMode}
            />
          </div>

          <div className="flex w-full flex-col gap-4 lg:w-80 lg:shrink-0">
            <div className="grid grid-cols-2 gap-3">
              <KpiTile label="Holidays" value={`${holidays.length}`} caption={nextHoliday?.name} />
              <KpiTile label="Events" value={`${events.length}`} caption={nextEvent?.title} />
            </div>

            <div className="flex flex-col gap-1 rounded-2xl bg-surface-container-lowest p-3.5 shadow-sm">
              <h3 className="px-1.5 pb-1 text-section-heading text-on-surface">Upcoming</h3>
              {upcoming.length === 0 ? (
                <div className="p-3">
                  <EmptyState message="Nothing coming up." />
                </div>
              ) : (
                upcoming.map((item) => <UpcomingRow key={`${item.kind}-${item.data.id}`} item={item} />)
              )}
            </div>
          </div>
        </div>
      )}

      {selectedDay && (
        <DayDetailDrawer
          day={selectedDay}
          onClose={() => setSelectedDay(null)}
          canEditHoliday={canEditHolidays}
          canDeleteHoliday={canDeleteHolidays}
          canEditEvent={canEditEvents}
          canDeleteEvent={canDeleteEvents}
          onEditHoliday={(holiday) => setActiveModal({ type: 'holiday', record: holiday })}
          onDeleteHoliday={(holiday) => deleteHolidayMutation.mutate(holiday.id)}
          onEditEvent={(event) => setActiveModal({ type: 'event', record: event })}
          onDeleteEvent={(event) => deleteEventMutation.mutate(event.id)}
        />
      )}

      {activeModal?.type === 'holiday' && (
        <HolidayFormModal
          year={year}
          holiday={activeModal.record}
          defaultDate={!activeModal.record && selectedDay ? selectedDay.date.toISOString().slice(0, 10) : undefined}
          onClose={() => setActiveModal(null)}
        />
      )}
      {activeModal?.type === 'event' && (
        <EventFormModal
          year={year}
          event={activeModal.record}
          defaultStartAt={!activeModal.record && selectedDay ? selectedDay.date.toISOString().slice(0, 16) : undefined}
          onClose={() => setActiveModal(null)}
        />
      )}

      {showDownloadModal && <DownloadCalendarModal year={year} onClose={() => setShowDownloadModal(false)} />}
    </div>
  )
}

const HolidaysEventsPage = () => (
  <RequirePermission permission="calendar:read">
    <HolidaysEventsPageContent />
  </RequirePermission>
)

export default HolidaysEventsPage
