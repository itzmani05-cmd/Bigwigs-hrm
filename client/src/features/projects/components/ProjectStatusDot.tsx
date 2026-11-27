const STATUS_COLORS: Record<string, string> = {
  PLANNING: 'bg-outline',
  ACTIVE: 'bg-success',
  ON_HOLD: 'bg-warning',
  COMPLETED: 'bg-primary',
  CANCELLED: 'bg-danger',
}

const ProjectStatusDot = ({
  status,
  className,
  showLabel = false,
}: {
  status: string
  className?: string
  /** Render the status name next to the dot (a bare dot is only for tight spots). */
  showLabel?: boolean
}) => {
  const label = status.toLowerCase().replace(/_/g, ' ')
  if (showLabel) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-sm font-semibold capitalize text-on-surface ${className ?? ''}`}
      >
        <span className={`h-2 w-2 shrink-0 rounded-full ${STATUS_COLORS[status] ?? 'bg-info'}`} aria-hidden="true" />
        {label}
      </span>
    )
  }
  return (
    <span
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${STATUS_COLORS[status] ?? 'bg-info'} ${className ?? ''}`}
      role="img"
      aria-label={`Status: ${label}`}
      title={label}
    />
  )
}

export default ProjectStatusDot
