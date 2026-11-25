import { describe, expect, it } from 'vitest'
import { formatFinal, formatTween } from './formatStat'
import { MAX_STAGGER_ITEMS, duration, stagger, staggerDelay } from './motion'

describe('motion tokens', () => {
  it('staggers short lists and drops the stagger past ten items', () => {
    expect(staggerDelay(3, 8)).toBeCloseTo(3 * stagger)
    expect(staggerDelay(3, MAX_STAGGER_ITEMS)).toBeCloseTo(3 * stagger)
    expect(staggerDelay(3, MAX_STAGGER_ITEMS + 1)).toBe(0)
  })

  it('keeps the agreed timings', () => {
    expect(duration).toMatchObject({ fast: 0.15, base: 0.25, slow: 0.4, count: 0.9 })
  })
})

describe('count-up formatting', () => {
  it('shows the finished value in Indian grouping, with paise only for currency', () => {
    expect(formatFinal(418424, 'currency')).toBe('₹4,18,424')
    expect(formatFinal(418424.5, 'currency')).toBe('₹4,18,424.5')
    expect(formatFinal(1245000)).toBe('12,45,000')
    expect(formatFinal(7472, 'duration')).toBe('124h 32m')
    expect(formatFinal(85.5, 'percent')).toBe('85.5%')
  })

  it('matches the final format while counting, with currency in whole rupees', () => {
    expect(formatTween(418424.49, 'currency')).toBe('₹4,18,424')
    expect(formatTween(7471.6, 'duration')).toBe('124h 32m')
    expect(formatTween(85.46, 'percent')).toBe('85.5%')
    expect(formatTween(1234.6)).toBe('1,235')
  })
})
