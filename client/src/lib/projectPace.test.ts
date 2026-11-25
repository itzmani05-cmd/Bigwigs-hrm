import { describe, expect, it } from 'vitest'
import { projectPace } from './projectPace'

describe('projectPace', () => {
  it('never reports "on pace" while the work trails the time used', () => {
    expect(projectPace(49, 50)).toEqual({ state: 'behind', gap: -1 })
    expect(projectPace(40, 50)).toEqual({ state: 'behind', gap: -10 })
  })

  it('is on pace when work matches or slightly leads the clock', () => {
    expect(projectPace(50, 50).state).toBe('on-pace')
    expect(projectPace(60, 50).state).toBe('on-pace')
  })

  it('is ahead beyond the ten point margin', () => {
    expect(projectPace(61, 50).state).toBe('ahead')
  })
})
