import { QueryClientProvider } from '@tanstack/react-query'
import { renderHook, waitFor } from '@testing-library/react'
import type { ReactNode } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchTeamAttendance } from '@/features/attendance/api/attendanceQueries'
import { periodOf } from '@/features/attendance/utils/teamPeriod'
import { fetchCalendarDay } from '@/features/calendar/api/calendar'
import { api } from '@/shared/api/client'
import type { Employee } from '@/shared/types/api'
import { createTestQueryClient } from '@/test/utils'
import type { TeamAttendanceFiltersState } from './useTeamAttendanceFilters'
import { useTeamDayOverview } from './useTeamDayOverview'

vi.mock('@/features/attendance/api/attendanceQueries', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/attendance/api/attendanceQueries')>()),
  fetchTeamAttendance: vi.fn(),
}))
vi.mock('@/features/calendar/api/calendar', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/features/calendar/api/calendar')>()),
  fetchCalendarDay: vi.fn(),
}))

const person = (id: string, over: Partial<Employee> = {}) =>
  ({
    id,
    firstName: id,
    lastName: '',
    displayName: null,
    employeeCode: `BW-${id}`,
    employmentStatus: 'ACTIVE',
    departmentId: 'dev',
    ...over,
  }) as Employee

const everyone = [
  person('present'),
  person('marked-absent'),
  person('on-leave'),
  person('half-day'),
  person('missing'),
  person('other-team', { departmentId: 'sales' }),
  person('left', { employmentStatus: 'TERMINATED' }),
]

const noFilters = {
  view: 'day',
  status: '',
  departmentId: '',
  shiftId: '',
  employeeId: '',
  debouncedSearch: '',
} as unknown as TeamAttendanceFiltersState

const day = periodOf('day', new Date(2026, 9, 7))

/** Who the day view lists as not checked in, once its queries have answered. */
const notCheckedIn = async (filters: Partial<TeamAttendanceFiltersState> = {}) => {
  const queryClient = createTestQueryClient()
  const { result } = renderHook(() => useTeamDayOverview({ ...noFilters, ...filters }, day, everyone), {
    wrapper: ({ children }: { children: ReactNode }) => (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    ),
  })
  await waitFor(() => expect(queryClient.isFetching()).toBe(0))
  await waitFor(() => expect(result.current.loading.records).toBe(false))
  return { all: result.current.notCheckedInAll.map((e) => e.id), listed: result.current.notCheckedIn.map((e) => e.id) }
}

beforeEach(() => {
  vi.mocked(fetchTeamAttendance).mockResolvedValue({
    items: [
      { employeeId: 'present', status: 'PRESENT' },
      { employeeId: 'marked-absent', status: 'ABSENT' },
    ],
    total: 2,
  } as never)
  vi.mocked(fetchCalendarDay).mockResolvedValue({
    leaves: [
      { employeeId: 'on-leave', startDate: '2026-10-07', endDate: '2026-10-08', isHalfDay: false },
      { employeeId: 'half-day', startDate: '2026-10-07', endDate: '2026-10-07', isHalfDay: true },
    ],
  } as never)
})

describe('not checked in', () => {
  it('lists active people with no record who are expected in', async () => {
    // A half-day leave still expects the person; a record of any kind, whole-day
    // leave or having left the company takes them off the list.
    expect((await notCheckedIn()).all).toEqual(['half-day', 'missing', 'other-team'])
  })

  it('follows the department and search filters', async () => {
    expect((await notCheckedIn({ departmentId: 'sales' })).all).toEqual(['other-team'])
    expect((await notCheckedIn({ debouncedSearch: 'bw-miss' })).all).toEqual(['missing'])
  })

  it('counts only people rostered on the chosen shift that day', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: { employeeIds: ['missing', 'present'] } })

    expect((await notCheckedIn({ shiftId: 'night' })).all).toEqual(['missing'])
    expect(api.get).toHaveBeenCalledWith('/shifts/night/roster', { params: { date: '2026-10-07' } })
  })

  it('keeps the count but hides the list while a status filter is on', async () => {
    const result = await notCheckedIn({ status: 'LATE' })

    expect(result.all).toHaveLength(3)
    expect(result.listed).toEqual([])
  })
})
