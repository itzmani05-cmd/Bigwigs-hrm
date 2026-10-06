import { describe, expect, it } from 'vitest'
import { formatDuration } from './activityApi'

describe('formatDuration', () => {
  it.each([
    [0, '0s'],
    [-5, '0s'],
    [42, '42s'],
    [60, '1m'],
    [89, '1m'],
    [90, '2m'],
    [59 * 60, '59m'],
    [60 * 60, '1h'],
    [80 * 60, '1h 20m'],
    [26 * 60 * 60, '26h'],
  ])('%i seconds → %s', (seconds, expected) => {
    expect(formatDuration(seconds)).toBe(expected)
  })
})
