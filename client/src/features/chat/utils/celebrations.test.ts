import { describe, expect, it } from 'vitest'
import type { Birthday, Holiday } from '@/shared/types/api'
import { celebrationsForDay } from './celebrations'

const holiday = (overrides: Partial<Holiday>): Holiday =>
  ({
    id: 'h1',
    name: 'Diwali',
    description: null,
    holidayDate: '2026-11-08T00:00:00.000Z',
    holidayType: 'PUBLIC',
    isOptional: false,
    isActive: true,
    ...overrides,
  }) as Holiday

const birthday = (name: string, month: number, day: number): Birthday => ({ employeeId: name, name, month, day })

describe('celebrationsForDay', () => {
  it('greets the whole company on a festival', () => {
    expect(celebrationsForDay('2026-11-08', [holiday({})], [])).toEqual([
      { key: 'holiday-h1', emoji: '🪔', text: 'Happy Diwali to all!' },
    ])
  })

  it('ignores optional, restricted, inactive and other-day holidays', () => {
    const holidays = [
      holiday({ id: 'a', isOptional: true }),
      holiday({ id: 'b', holidayType: 'RESTRICTED' }),
      holiday({ id: 'c', isActive: false }),
      holiday({ id: 'd', holidayDate: '2026-11-09T00:00:00.000Z' }),
    ]
    expect(celebrationsForDay('2026-11-08', holidays, [])).toEqual([])
  })

  it('wishes everyone with a birthday today in one line', () => {
    const result = celebrationsForDay(
      '2026-03-14',
      [],
      [birthday('Anisha', 3, 14), birthday('Ravi', 3, 14), birthday('Meera', 3, 15)],
    )
    expect(result.map((item) => item.text)).toEqual(['Happy Birthday, Anisha and Ravi!'])
  })

  it('celebrates Feb 29 birthdays on Feb 28 in non-leap years only', () => {
    const leaper = [birthday('Leo', 2, 29)]
    expect(celebrationsForDay('2027-02-28', [], leaper)).toHaveLength(1)
    expect(celebrationsForDay('2028-02-28', [], leaper)).toHaveLength(0)
  })
})
