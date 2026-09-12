const STATUS_STYLES: Record<string, string> = {
  ACTIVE: 'bg-success/10 text-success',
  APPROVED: 'bg-success/10 text-success',
  PENDING: 'bg-warning/10 text-warning',
  SENT_BACK: 'bg-warning/10 text-warning',
  INACTIVE: 'bg-danger/10 text-danger',
  REJECTED: 'bg-danger/10 text-danger',
  CANCELLED: 'bg-on-surface-variant/10 text-on-surface-variant',
  PRESENT: 'bg-success/10 text-success',
  LATE: 'bg-warning/10 text-warning',
  EARLY_CHECKOUT: 'bg-warning/10 text-warning',
  ABSENT: 'bg-danger/10 text-danger',
  PLANNING: 'bg-outline/10 text-outline',
  ON_HOLD: 'bg-warning/10 text-warning',
  COMPLETED: 'bg-primary/10 text-primary',
  OPEN: 'bg-info/10 text-info',
  UNDER_REVIEW: 'bg-warning/10 text-warning',
  RESOLVED: 'bg-success/10 text-success',
  DISMISSED: 'bg-on-surface-variant/10 text-on-surface-variant',
}

const Badge = ({ status, label }: { status: string; label?: string }) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${
      STATUS_STYLES[status] ?? 'bg-info/10 text-info'
    }`}
  >
    {(label ?? status).toLowerCase().replace(/_/g, ' ')}
  </span>
)

export default Badge
