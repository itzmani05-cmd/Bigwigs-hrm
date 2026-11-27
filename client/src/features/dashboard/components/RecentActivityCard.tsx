import { useQuery } from '@tanstack/react-query'
import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { ACTION_META, DEFAULT_ACTION_META, humanizeAction } from '@/features/dashboard/utils/dashboardActivity'
import { api } from '@/shared/api/client'
import type { AuditLog } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton } from '@/shared/components/ui/Skeleton'
import { formatDate, formatTime } from '@/shared/utils/format'

const RecentActivityCard = () => {
  const { hasPermission } = useAuth()
  const canAudit = hasPermission('audit-logs:read')

  const auditLogs = useQuery({
    queryKey: ['audit-logs-recent'],
    queryFn: async () => (await api.get<AuditLog[]>('/audit-logs', { params: { limit: 5 } })).data,
    enabled: canAudit,
  })

  if (!canAudit) return null

  return (
    <Card>
      <CardHeader
        title="Recent Activity"
        subtitle="Latest actions across your workspace."
        action={
          <Link
            to="/audit-flags"
            className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-primary hover:underline"
          >
            View all
            <ChevronRight size={14} />
          </Link>
        }
      />
      {auditLogs.isLoading ? (
        <ListSkeleton rows={5} label="Loading recent activity" />
      ) : auditLogs.error ? (
        <ErrorState message="Could not load recent activity." />
      ) : !auditLogs.data || auditLogs.data.length === 0 ? (
        <EmptyState
          message="No activity yet."
          hint="Approvals, payroll runs and other changes are listed here as they happen."
        />
      ) : (
        <ul className="flex flex-col divide-y divide-border-base">
          {auditLogs.data.map((log) => {
            const meta = ACTION_META[log.action]
            const Icon = meta?.icon ?? DEFAULT_ACTION_META.icon
            const iconClass = meta?.iconClass ?? DEFAULT_ACTION_META.iconClass
            const title = meta?.title ?? humanizeAction(log.action)
            const verb = meta?.verb ?? humanizeAction(log.action).toLowerCase()
            const createdAt = new Date(log.createdAt)
            return (
              <li key={log.id} className="flex items-start justify-between gap-3 py-3.5 first:pt-0 last:pb-0">
                <div className="flex min-w-0 items-start gap-3">
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${iconClass}`}>
                    <Icon size={16} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-body-semibold text-on-surface">{title}</p>
                    <p className="truncate text-caption text-on-surface-variant">
                      <span className="font-semibold text-on-surface-variant">{log.actor?.email ?? 'System'}</span>{' '}
                      {verb}
                    </p>
                  </div>
                </div>
                <div className="shrink-0 whitespace-nowrap text-right text-caption text-on-surface-variant">
                  <p>{formatDate(createdAt)}</p>
                  <p>{formatTime(createdAt)}</p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

export default RecentActivityCard
