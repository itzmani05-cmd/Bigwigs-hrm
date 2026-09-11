const STATUS_COLORS: Record<string, string> = {
  PLANNING: 'bg-outline',
  ACTIVE: 'bg-success',
  ON_HOLD: 'bg-warning',
  COMPLETED: 'bg-primary',
  CANCELLED: 'bg-danger',
}

const ProjectStatusDot = ({ status, className }: { status: string; className?: string }) => {
  const label = status.toLowerCase().replace(/_/g, ' ')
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
