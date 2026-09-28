// Holiday types are categories, not statuses, so they use the categorical
// theme colors (never success/warning/danger, which mean state).

/** Solid fill for calendar bars and legend dots. */
export const HOLIDAY_TYPE_FILL: Record<string, string> = {
  NATIONAL: 'bg-primary text-on-primary',
  PUBLIC: 'bg-tertiary text-on-tertiary',
  RESTRICTED: 'bg-on-surface-variant text-surface-container-lowest',
  COMPANY: 'bg-secondary text-on-secondary',
}

/** Tinted badge for lists. */
export const HOLIDAY_TYPE_BADGE_CLASS: Record<string, string> = {
  NATIONAL: 'bg-primary/10 text-primary',
  PUBLIC: 'bg-tertiary/10 text-tertiary',
  RESTRICTED: 'bg-on-surface-variant/10 text-on-surface-variant',
  COMPANY: 'bg-secondary/10 text-secondary',
}

export const holidayTypeBadgeClass = (holidayType: string) =>
  HOLIDAY_TYPE_BADGE_CLASS[holidayType] ?? 'bg-surface-container-high text-on-surface-variant'
