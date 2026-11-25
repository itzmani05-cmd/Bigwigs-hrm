import type { AuditFlagPriority } from '@/features/auditFlags/api/auditFlags'

const PRIORITY_STYLES: Record<AuditFlagPriority, string> = {
  HIGH: 'bg-danger',
  MEDIUM: 'bg-warning',
  LOW: 'bg-outline',
}

const PRIORITY_LABELS: Record<AuditFlagPriority, string> = {
  HIGH: 'High',
  MEDIUM: 'Medium',
  LOW: 'Low',
}

const PriorityIndicator = ({ priority }: { priority: AuditFlagPriority }) => (
  <span className="inline-flex items-center gap-1.5 text-sm text-on-surface">
    <span className={`h-2 w-2 shrink-0 rounded-full ${PRIORITY_STYLES[priority]}`} aria-hidden="true" />
    {PRIORITY_LABELS[priority]}
  </span>
)

export default PriorityIndicator
