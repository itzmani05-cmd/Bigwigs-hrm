/** Further ahead of the clock than this many percentage points reads as "ahead of schedule". */
const AHEAD_MARGIN_POINTS = 10

export type PaceState = 'ahead' | 'on-pace' | 'behind'

export interface Pace {
  state: PaceState
  /** Percentage points between work done and time used; negative when the work trails. */
  gap: number
}

/** Compares work done with time used. Work that trails the clock at all is behind, never "on pace". */
export const projectPace = (workPercent: number, timeUsedPercent: number): Pace => {
  const gap = workPercent - timeUsedPercent
  if (gap < 0) return { state: 'behind', gap }
  return { state: gap > AHEAD_MARGIN_POINTS ? 'ahead' : 'on-pace', gap }
}
