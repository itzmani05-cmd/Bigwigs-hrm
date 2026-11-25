import type { QueryClient } from '@tanstack/react-query'
import { format } from 'date-fns'
import { api } from '@/shared/api/client'
import type { Birthday, CompanyEvent, Holiday } from '@/shared/types/api'

export interface CalendarLeave {
  id: string
  employeeId: string
  employeeCode: string
  employeeName: string
  leaveType: string
  leaveTypeCode: string
  startDate: string
  endDate: string
  days: number
  isHalfDay: boolean
  halfDayType: string | null
}

export interface CalendarRangeData {
  from: string
  to: string
  leaveScope: 'COMPANY' | 'TEAM'
  holidays: Holiday[]
  events: CompanyEvent[]
  leaves: CalendarLeave[]
}

export type CalendarItem =
  | { kind: 'holiday'; key: string; holiday: Holiday }
  | { kind: 'event'; key: string; event: CompanyEvent }
  | { kind: 'leave'; key: string; leave: CalendarLeave }
  | { kind: 'birthday'; key: string; birthday: Birthday }

export interface EventInput {
  title: string
  startAt: string
  endAt: string | null
  location: string | null
  description: string | null
}

export interface HolidayInput {
  name: string
  holidayDate: string
  holidayType: string
  isOptional: boolean
  description: string | null
}

export const fetchCalendarYear = (year: number) =>
  api
    .get<CalendarRangeData>('/calendar', { params: { from: `${year}-01-01`, to: `${year}-12-31` } })
    .then((res) => res.data)

/** Holidays and events for a single day (YYYY-MM-DD). */
export const fetchCalendarDay = (dateKey: string) =>
  api.get<CalendarRangeData>('/calendar', { params: { from: dateKey, to: dateKey } }).then((res) => res.data)

export const fetchBirthdays = () => api.get<Birthday[]>('/calendar/birthdays').then((res) => res.data)

export const createEvent = (input: EventInput) => api.post<CompanyEvent>('/events', input).then((res) => res.data)

export const updateEvent = (id: string, input: EventInput) =>
  api.patch<CompanyEvent>(`/events/${id}`, input).then((res) => res.data)

export const deleteEvent = (id: string) => api.delete(`/events/${id}`)

export const createHoliday = (input: HolidayInput) => api.post<Holiday>('/holidays', input).then((res) => res.data)

export const updateHoliday = (id: string, input: HolidayInput) =>
  api.patch<Holiday>(`/holidays/${id}`, input).then((res) => res.data)

export const deleteHoliday = (id: string) => api.delete(`/holidays/${id}`)

export const toIsoFromLocalInput = (value: string) => new Date(value).toISOString()

export const toLocalInput = (iso: string) => format(new Date(iso), "yyyy-MM-dd'T'HH:mm")

export const invalidateCalendar = (queryClient: QueryClient) =>
  Promise.all(
    [['calendar'], ['holidays'], ['events']].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  )
