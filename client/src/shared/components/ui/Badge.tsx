const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-success/10 text-success-text',
  APPROVED: 'bg-success/10 text-success-text',
  PENDING: 'bg-warning/10 text-warning-text',
  SENT_BACK: 'bg-warning/10 text-warning-text',
  INACTIVE: 'bg-danger/10 text-danger-text',
  REJECTED: 'bg-danger/10 text-danger-text',
  CANCELLED: 'bg-on-surface-variant/10 text-on-surface-variant',
  PRESENT: 'bg-success/10 text-success-text',
  LATE: 'bg-warning/10 text-warning-text',
  EARLY_CHECKOUT: 'bg-warning/10 text-warning-text',
  ABSENT: 'bg-danger/10 text-danger-text',
  PLANNING: 'bg-outline/10 text-outline',
  ON_HOLD: 'bg-warning/10 text-warning-text',
  COMPLETED: 'bg-primary/10 text-primary',
  OPEN: 'bg-info/10 text-info-text',
  UNDER_REVIEW: 'bg-warning/10 text-warning-text',
  RESOLVED: 'bg-success/10 text-success-text',
  DISMISSED: 'bg-on-surface-variant/10 text-on-surface-variant',
  FINALIZED: 'bg-success/10 text-success-text',
  DRAFT: 'bg-on-surface-variant/10 text-on-surface-variant',
  IN_PROGRESS: 'bg-warning/10 text-warning-text',
  SUBMITTED: 'bg-success/10 text-success-text',
  EXPIRED: 'bg-danger/10 text-danger-text',
  ON_LEAVE: 'bg-warning/10 text-warning-text',
  YES: 'bg-success/10 text-success-text',
  NO: 'bg-danger/10 text-danger-text',
  PAID: 'bg-success/10 text-success-text',
  PARTIALLY_PAID: 'bg-info/10 text-info-text',
  OVERDUE: 'bg-danger/10 text-danger-text',
  SENT: 'bg-info/10 text-info-text',
  NOT_CHECKED_IN: 'bg-on-surface-variant/10 text-on-surface-variant',
  OFF: 'bg-on-surface-variant/10 text-on-surface-variant',
  ON_TRACK: 'bg-success/10 text-success-text',
  AT_RISK: 'bg-warning/10 text-warning-text',
  DELAYED: 'bg-danger/10 text-danger-text',
  TODO: 'bg-on-surface-variant/10 text-on-surface-variant',
  IN_REVIEW: 'bg-info/10 text-info-text',
  DONE: 'bg-success/10 text-success-text',
  BLOCKED: 'bg-danger/10 text-danger-text',
  CALCULATED: 'bg-info/10 text-info-text',
  HOLD: 'bg-warning/10 text-warning-text',
  VERIFIED: 'bg-success/10 text-success-text',
  NOT_SUBMITTED: 'bg-on-surface-variant/10 text-on-surface-variant',
  UPCOMING: 'bg-info/10 text-info-text',
  GENERATED: 'bg-info/10 text-info-text',
  PUBLISHED: 'bg-success/10 text-success-text',
  PROCESSING: 'bg-info/10 text-info-text',
  FAILED: 'bg-danger/10 text-danger-text',
  REVERSED: 'bg-on-surface-variant/10 text-on-surface-variant',
  HIGH: 'bg-danger/10 text-danger-text',
  MEDIUM: 'bg-warning/10 text-warning-text',
  LOW: 'bg-on-surface-variant/10 text-on-surface-variant',
}

const Badge = ({ status, label, dot = false }: { status: string; label?: string; dot?: boolean }) => (
  <span
    className={`ui-badge inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
      STATUS_STYLES[status] ?? 'bg-info/10 text-info-text'
    }`}
  >
    {dot && <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" aria-hidden="true" />}
    {(label ?? status).toLowerCase().replace(/_/g, ' ')}
  </span>
)

export default Badge
