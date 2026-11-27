import { describe, expect, it } from 'vitest'
import type { Attendance } from '@/shared/types/api'
import {
  approvedLeaveDays,
  attendedDayCount,
  averageWorkedMinutes,
  employeesOnWholeDayLeave,
  isAbsenceCoveredByLeave,
  shiftIdOfRecord,
} from './attendanceRules'
import type { CalendarLeave } from '@/features/calendar/api/calendar'

const leave = (overrides: Partial<CalendarLeave> = {}): CalendarLeave => ({
  id: 'l1',
  employeeId: 'emp-1',
  employeeCode: 'E1',
  employeeName: 'Asha',
  leaveType: 'Casual',
  leaveTypeCode: 'CL',
  startDate: '2026-11-09',
  endDate: '2026-11-10',
  days: 2,
  isHalfDay: false,
  halfDayType: null,
  ...overrides,
})

const record = (overrides: Partial<Attendance> = {}) =>
  ({
    attendanceDate: '2026-11-09T00:00:00.000Z',
    status: 'PRESENT',
    checkInAt: '2026-11-09T03:30:00.000Z',
    checkOutAt: '2026-11-09T12:30:00.000Z',
    totalWorkMinutes: 480,
    shiftId: null,
    employee: { shiftId: 'current-shift' },
    ...overrides,
  }) as Attendance

describe('approved leave', () => {
  it('lists each covered day for that person only', () => {
    const days = approvedLeaveDays(
      [leave(), leave({ employeeId: 'emp-2', startDate: '2026-11-12', endDate: '2026-11-12' })],
      'emp-1',
    )
    expect([...days.all]).toEqual(['2026-11-09', '2026-11-10'])
  })

  it('keeps half days out of the whole-day set', () => {
    const days = approvedLeaveDays([leave({ isHalfDay: true, endDate: '2026-11-09' })], 'emp-1')
    expect(days.all.has('2026-11-09')).toBe(true)
    expect(days.wholeDays.size).toBe(0)
  })

  it('treats an absence on a whole leave day as covered', () => {
    const days = approvedLeaveDays([leave()], 'emp-1')
    expect(isAbsenceCoveredByLeave(record({ status: 'ABSENT', checkInAt: null }), days)).toBe(true)
    expect(isAbsenceCoveredByLeave(record(), days)).toBe(false)
    expect(
      isAbsenceCoveredByLeave(record({ status: 'ABSENT', attendanceDate: '2026-11-11T00:00:00.000Z' }), days),
    ).toBe(false)
  })

  it('finds who is off for the whole of a given day', () => {
    const off = employeesOnWholeDayLeave(
      [
        leave(),
        leave({ employeeId: 'emp-2', isHalfDay: true }),
        leave({ employeeId: 'emp-3', startDate: '2026-11-20', endDate: '2026-11-20' }),
      ],
      '2026-11-10',
    )
    expect([...off]).toEqual(['emp-1'])
  })
})

describe('present days and hours', () => {
  it('counts late and early-checkout days as attended, like the hours total does', () => {
    expect(attendedDayCount({ present: 15, late: 4, earlyCheckout: 1 })).toBe(20)
  })

  it('averages finished days only', () => {
    const open = record({ checkOutAt: null, totalWorkMinutes: 0 })
    const absent = record({ status: 'ABSENT', checkInAt: null, checkOutAt: null, totalWorkMinutes: 0 })
    expect(averageWorkedMinutes([record(), record({ totalWorkMinutes: 420 }), open, absent])).toBe(450)
    expect(averageWorkedMinutes([open])).toBe(0)
  })
})

describe('shift of a record', () => {
  it('prefers the shift saved on the record over the current one', () => {
    expect(shiftIdOfRecord(record({ shiftId: 'night' }))).toBe('night')
    expect(shiftIdOfRecord(record())).toBe('current-shift')
  })
})
