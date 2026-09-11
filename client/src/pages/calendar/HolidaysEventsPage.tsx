import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'
import CalendarView from '../../components/calendar/CalendarView'
import { EmptyState, ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { CompanyEvent, Holiday } from '../../types/api'

const inputClass =
  'w-full px-3 py-2 bg-bg-subtle font-body text-body text-on-surface rounded-lg focus:outline-none focus:bg-surface-container transition-colors'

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

const HOLIDAY_TYPE_STYLE: Record<string, string> = {
  PUBLIC: 'bg-error-container text-on-error-container',
  RESTRICTED: 'bg-tertiary-fixed text-on-tertiary-fixed',
  COMPANY: 'bg-secondary-fixed text-on-secondary-fixed',
  NATIONAL: 'bg-success/15 text-success',
}

const KpiCard = ({ label, value, caption }: { label: string; value: string; caption?: string }) => (
  <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-surface-container-lowest p-4 shadow-sm">
    <span className="text-label-caps uppercase text-outline">{label}</span>
    <div className="mt-1">
      <span className="text-body-semibold block truncate text-on-surface">{value}</span>
      {caption && <span className="text-caption text-outline">{caption}</span>}
    </div>
  </div>
)

const HolidaysCard = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [showForm, setShowForm] = useState(false)

  const canRead = hasPermission('holidays:read')
  const canCreate = hasPermission('holidays:create')
  const canDelete = hasPermission('holidays:delete')

  const { data, isLoading, error } = useQuery({
    queryKey: ['holidays'],
    queryFn: async () => (await api.get<Holiday[]>('/holidays')).data,
    enabled: canRead,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<HolidayFormValues>({ resolver: zodResolver(holidaySchema) })

  const createMutation = useMutation({
    mutationFn: async (values: HolidayFormValues) => (await api.post('/holidays', values)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays'] })
      reset()
      setShowForm(false)
      toast.success('Holiday added')
    },
    onError: (error) => toastApiError(error, 'Could not add holiday.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/holidays/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holidays'] })
      toast.success('Holiday deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete holiday.'),
  })

  if (!canRead) 
    return null

  const today = new Date().toISOString().slice(0, 10)
  const upcoming = (data ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-section-heading text-on-surface">Holidays</h3>
        {canCreate && (
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-body-semibold text-on-primary shadow-sm transition-colors hover:bg-primary-container"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Holiday
          </button>
        )}
      </div>

      {showForm && (
        <form
          className="flex flex-col gap-3 rounded-lg border border-border-base p-4"
          onSubmit={handleSubmit((values) => createMutation.mutate(values))}
        >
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
            <p className="text-sm text-danger">
              {errors.name?.message || errors.holidayDate?.message || errors.holidayType?.message}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
            >
              {createMutation.isPending ? 'Saving...' : 'Save Holiday'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <Spinner label="Loading holidays..." />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load holidays.')} />
      ) : upcoming.length === 0 ? (
        <EmptyState message="No upcoming holidays." />
      ) : (
        <div className="flex flex-col gap-2.5">
          {upcoming.map((holiday) => (
            <div key={holiday.id} className="group flex flex-col gap-2 rounded-lg bg-bg-subtle p-3.5 transition-colors hover:bg-surface-container">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-body-semibold text-on-surface">{holiday.name}</span>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <span className={`text-label-caps rounded px-1.5 py-0.5 ${HOLIDAY_TYPE_STYLE[holiday.holidayType] ?? 'bg-surface-container-high text-on-surface-variant'}`}>
                      {holiday.holidayType}
                    </span>
                    {holiday.isOptional && (
                      <span className="text-label-caps rounded bg-tertiary-fixed px-1.5 py-0.5 text-on-tertiary-fixed">
                        Optional
                      </span>
                    )}
                  </div>
                </div>
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(holiday.id)}
                    className="rounded p-1 text-outline opacity-0 transition-opacity hover:bg-surface-container-lowest hover:text-danger group-hover:opacity-100"
                    aria-label="Delete holiday"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1 pt-1 text-caption text-on-surface-variant">
                <span className="material-symbols-outlined text-[15px] text-outline">event</span>
                {new Date(holiday.holidayDate).toLocaleDateString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

const EventsCard = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [showForm, setShowForm] = useState(false)

  const canRead = hasPermission('events:read')
  const canCreate = hasPermission('events:create')
  const canDelete = hasPermission('events:delete')

  const { data, isLoading, error } = useQuery({
    queryKey: ['events'],
    queryFn: async () => (await api.get<CompanyEvent[]>('/events')).data,
    enabled: canRead,
  })

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EventFormValues>({ resolver: zodResolver(eventSchema) })

  const createMutation = useMutation({
    mutationFn: async (values: EventFormValues) => (await api.post('/events', values)).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      reset()
      setShowForm(false)
      toast.success('Event added')
    },
    onError: (error) => toastApiError(error, 'Could not add event.'),
  })

  const deleteMutation = useMutation({
    mutationFn: (id: string) => api.delete(`/events/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['events'] })
      toast.success('Event deleted')
    },
    onError: (error) => toastApiError(error, 'Could not delete event.'),
  })

  if (!canRead) return null

  const now = new Date().toISOString()
  const upcoming = (data ?? []).filter((event) => event.startAt >= now).sort((a, b) => a.startAt.localeCompare(b.startAt))

  return (
    <div className="flex flex-col gap-4 rounded-xl bg-surface-container-lowest p-4 shadow-sm sm:p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-section-heading text-on-surface">Company Events</h3>
        {canCreate && (
          <button
            type="button"
            onClick={() => setShowForm((prev) => !prev)}
            className="flex items-center gap-1.5 rounded-lg border border-border-base bg-surface-container-lowest px-3.5 py-1.5 text-body-semibold text-on-surface shadow-sm transition-colors hover:bg-surface-container-high"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Add Event
          </button>
        )}
      </div>

      {showForm && (
        <form
          className="flex flex-col gap-3 rounded-lg border border-border-base p-4"
          onSubmit={handleSubmit((values) => createMutation.mutate(values))}
        >
          <input className={inputClass} placeholder="Event title" {...register('title')} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-caption mb-1 block text-on-surface-variant">Starts</span>
              <input type="datetime-local" className={inputClass} {...register('startAt')} />
            </label>
            <label className="block">
              <span className="text-caption mb-1 block text-on-surface-variant">Ends (optional)</span>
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
            <p className="text-sm text-danger">
              {errors.title?.message || errors.startAt?.message || errors.endAt?.message}
            </p>
          )}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={createMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-body-semibold text-on-primary hover:bg-primary-container disabled:opacity-60"
            >
              {createMutation.isPending ? 'Saving...' : 'Save Event'}
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-lg px-4 py-2 text-body-semibold text-on-surface-variant hover:bg-surface-container"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {isLoading ? (
        <Spinner label="Loading events..." />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load events.')} />
      ) : upcoming.length === 0 ? (
        <EmptyState message="No upcoming events." />
      ) : (
        <div className="flex flex-col gap-2.5">
          {upcoming.map((event) => (
            <div key={event.id} className="group flex flex-col gap-2 rounded-lg bg-bg-subtle p-3.5 transition-colors hover:bg-surface-container">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-body-semibold text-on-surface">{event.title}</span>
                  <span className="text-label-caps mt-0.5 w-fit rounded bg-primary-fixed px-1.5 py-0.5 text-on-primary-fixed">
                    Company Event
                  </span>
                </div>
                {canDelete && (
                  <button
                    type="button"
                    onClick={() => deleteMutation.mutate(event.id)}
                    className="rounded p-1 text-outline opacity-0 transition-opacity hover:bg-surface-container-lowest hover:text-danger group-hover:opacity-100"
                    aria-label="Delete event"
                  >
                    <span className="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                )}
              </div>
              <div className="flex items-center gap-1 pt-1 text-caption text-on-surface-variant">
                <span className="material-symbols-outlined text-[15px] text-outline">event</span>
                {new Date(event.startAt).toLocaleString(undefined, {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: 'numeric',
                  minute: '2-digit',
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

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

  const today = new Date().toISOString().slice(0, 10)
  const now = new Date().toISOString()
  const nextHoliday = (holidays ?? [])
    .filter((holiday) => holiday.holidayDate.slice(0, 10) >= today)
    .sort((a, b) => a.holidayDate.localeCompare(b.holidayDate))[0]
  const nextEvent = (events ?? []).filter((event) => event.startAt >= now).sort((a, b) => a.startAt.localeCompare(b.startAt))[0]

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

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Total Holidays" value={`${holidays?.length ?? 0}`} />
        <KpiCard
          label="Next Holiday"
          value={nextHoliday?.name ?? '—'}
          caption={nextHoliday ? new Date(nextHoliday.holidayDate).toLocaleDateString() : undefined}
        />
        <KpiCard label="Total Events" value={`${events?.length ?? 0}`} />
        <KpiCard
          label="Next Event"
          value={nextEvent?.title ?? '—'}
          caption={nextEvent ? new Date(nextEvent.startAt).toLocaleString() : undefined}
        />
      </div>

      <CalendarView holidays={holidays ?? []} events={events ?? []} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <HolidaysCard />
        <EventsCard />
      </div>
    </div>
  )
}

export default HolidaysEventsPage
