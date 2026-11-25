// Wide screens: with attendance the Joined column makes way for the attendance columns.
export const GRID = 'lg:grid lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.6fr)_7.5rem_7rem] lg:items-center lg:gap-4'

export const GRID_ATTENDANCE =
  'lg:grid lg:grid-cols-[minmax(220px,2.2fr)_minmax(150px,1.5fr)_minmax(110px,1fr)_minmax(150px,1.4fr)_minmax(120px,1.2fr)_88px] lg:items-center lg:gap-4'

export type TodayState = { label: string; text: string; dot: string }

export const TODAY_STATES: Record<string, TodayState> = {
  ON_TIME: { label: 'On time', text: 'text-success-text', dot: 'bg-success' },
  LATE: { label: 'Late', text: 'text-warning-text', dot: 'bg-warning' },
  ABSENT: { label: 'Absent', text: 'text-danger-text', dot: 'bg-danger' },
  ON_LEAVE: { label: 'On leave', text: 'text-warning-text', dot: 'bg-warning' },
  NOT_IN: { label: 'Not in yet', text: 'text-on-surface-variant', dot: 'bg-outline' },
}
