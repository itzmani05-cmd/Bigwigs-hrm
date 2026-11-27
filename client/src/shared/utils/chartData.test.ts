import { describe, expect, it } from 'vitest'
import { hasAttendanceTrend, hasPayrollSummary, hasRevenue } from './chartData'

describe('hasRevenue', () => {
  it('is false with no months, or months that are all zero', () => {
    expect(hasRevenue([])).toBe(false)
    expect(
      hasRevenue([
        { invoiced: 0, paid: 0 },
        { invoiced: 0, paid: 0 },
      ]),
    ).toBe(false)
  })

  it('is true as soon as one month has anything invoiced or received', () => {
    expect(
      hasRevenue([
        { invoiced: 0, paid: 0 },
        { invoiced: 5000, paid: 0 },
      ]),
    ).toBe(true)
    expect(hasRevenue([{ invoiced: 0, paid: 1200 }])).toBe(true)
  })
})

describe('hasAttendanceTrend', () => {
  it('is false with no weeks, or weeks with nothing expected or attended', () => {
    expect(hasAttendanceTrend([])).toBe(false)
    expect(hasAttendanceTrend([{ expectedDays: 0, attendedDays: 0 }])).toBe(false)
  })

  it('is true when any week has working days to compare', () => {
    expect(hasAttendanceTrend([{ expectedDays: 20, attendedDays: 0 }])).toBe(true)
    expect(hasAttendanceTrend([{ expectedDays: 0, attendedDays: 3 }])).toBe(true)
  })
})

describe('hasPayrollSummary', () => {
  it('is false with no runs, or only zeros', () => {
    expect(hasPayrollSummary([])).toBe(false)
    expect(hasPayrollSummary([{ netSalary: 0, deductions: 0, employerContribution: 0 }])).toBe(false)
  })

  it('is true once any month has pay, deductions or employer cost', () => {
    expect(hasPayrollSummary([{ netSalary: 400000, deductions: 0, employerContribution: 0 }])).toBe(true)
    expect(hasPayrollSummary([{ netSalary: 0, deductions: 0, employerContribution: 900 }])).toBe(true)
  })
})
