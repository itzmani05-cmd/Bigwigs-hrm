import { endOfMonth, format, startOfMonth } from 'date-fns'
import { api } from './api'
import type { Attendance, PaginatedResult, WorkSession } from '../types/api'

export const TODAY_ATTENDANCE_QUERY_KEY = ['attendance', 'today'] as const

export const workSessionsQueryKey = (attendanceId: string) => ['work-sessions', attendanceId] as const

/**
 * Matches the server's default COMPANY_TIMEZONE (see server/src/common/timezone.util.ts).
 * "Today" for attendance purposes is always decided by this timezone, never by the
 * viewer's OS/browser timezone — comparing with a plain `isSameDay(new Date(...), new Date())`
 * silently breaks check-in/check-out for anyone whose machine clock isn't in this zone
 * during the daily window where the two dates disagree (e.g. a browser set to UTC).
 */
const COMPANY_TIME_ZONE = 'Asia/Kolkata'

const dateKeyInCompanyZone = (instant: Date): string =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: COMPANY_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(instant)

/**
 * `attendanceDate` is always serialized as UTC midnight of the correct company-local
 * calendar day, so its UTC date part already *is* that day's key — no zone conversion
 * needed on that side, only for "now".
 */
export const isAttendanceRecordForToday = (attendanceDateIso: string): boolean =>
  attendanceDateIso.slice(0, 10) === dateKeyInCompanyZone(new Date())

/**
 * Reads always go through /employees/:employeeId/attendance with the *viewer's own*
 * employeeId, never the bare /attendance list. That list endpoint returns every
 * employee's records once the caller holds the attendance:read-all bypass (Admin/HR/
 * Super Admin) — every elevated account would otherwise see the same globally-latest
 * record instead of their own on this self-service page.
 */
export async function fetchTodayAttendance(employeeId: string): Promise<Attendance | null> {
  const { data } = await api.get<PaginatedResult<Attendance>>(`/employees/${employeeId}/attendance`, {
    params: { limit: 1 },
  })
  const latest = data.items[0]
  return latest && isAttendanceRecordForToday(latest.attendanceDate) ? latest : null
}

export async function fetchWorkSessions(attendanceId: string): Promise<WorkSession[]> {
  const { data } = await api.get<WorkSession[]>(`/attendance/${attendanceId}/sessions`)
  return data
}

export interface MonthRange {
  fromDate: string
  toDate: string
}

export const monthRange = (month: Date): MonthRange => ({
  fromDate: format(startOfMonth(month), 'yyyy-MM-dd'),
  toDate: format(endOfMonth(month), 'yyyy-MM-dd'),
})

export async function fetchAttendanceForMonth(employeeId: string, month: Date): Promise<Attendance[]> {
  const { fromDate, toDate } = monthRange(month)
  const { data } = await api.get<PaginatedResult<Attendance>>(`/employees/${employeeId}/attendance`, {
    params: { fromDate, toDate, limit: 62 },
  })
  return data.items
}

export interface AttendanceHistoryQuery {
  employeeId: string
  month: Date
  page: number
  limit: number
  status?: string
}

export async function fetchAttendanceHistory(query: AttendanceHistoryQuery): Promise<PaginatedResult<Attendance>> {
  const { fromDate, toDate } = monthRange(query.month)
  const { data } = await api.get<PaginatedResult<Attendance>>(`/employees/${query.employeeId}/attendance`, {
    params: { fromDate, toDate, page: query.page, limit: query.limit, status: query.status },
  })
  return data
}

export interface TeamAttendanceQuery {
  month: Date
  page: number
  limit: number
  employeeId?: string
  departmentId?: string
  status?: string
}

/**
 * Hits the bare /attendance list, which the server scopes to every employee's
 * records for callers holding attendance:read-all (Admin/HR/Super Admin) —
 * unlike fetchAttendanceHistory above, this is meant only for that elevated view.
 */
export async function fetchTeamAttendance(query: TeamAttendanceQuery): Promise<PaginatedResult<Attendance>> {
  const { fromDate, toDate } = monthRange(query.month)
  const { data } = await api.get<PaginatedResult<Attendance>>('/attendance', {
    params: {
      fromDate,
      toDate,
      page: query.page,
      limit: query.limit,
      status: query.status,
      employeeId: query.employeeId,
      departmentId: query.departmentId,
    },
  })
  return data
}
