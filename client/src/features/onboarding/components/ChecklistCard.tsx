import { CheckCircle2, Circle, ClipboardCheck, SkipForward } from 'lucide-react'
import { formatDate } from '@/shared/utils/format'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { GrowBar } from '@/shared/components/anim/GrowBar'

export type ChecklistItemStatus = 'PENDING' | 'DONE' | 'SKIPPED' | 'BLOCKED'

interface ChecklistItem {
  id: string
  title: string
  description: string | null
  kind: 'MANUAL' | 'AUTO'
  assigneeRole: string | null
  isRequired: boolean
  dueDate: string | null
  status: ChecklistItemStatus
  overdue: boolean
}

export interface Checklist {
  id: string
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
  items: ChecklistItem[]
  progress: { done: number; total: number; percent: number }
}

const ROLE_LABEL: Record<string, string> = {
  HR: 'HR',
  IT: 'IT',
  MANAGER: 'Manager',
  EMPLOYEE: 'Employee',
  FINANCE: 'Finance',
}

interface ChecklistCardProps {
  title: string
  checklist: Checklist
  /** Whether the viewer may tick and reopen items: for all of them, or decided per item. */
  canUpdate: boolean | ((item: ChecklistItem) => boolean)
  /** Employees working through their own list can tick steps but not skip them. */
  allowSkip?: boolean
  updating?: boolean
  onUpdate: (itemId: string, status: ChecklistItemStatus) => void
}

/** Progress bar plus the item list, shared by the onboarding and offboarding checklists. */
const ChecklistCard = ({
  title,
  checklist,
  canUpdate,
  allowSkip = true,
  updating = false,
  onUpdate,
}: ChecklistCardProps) => {
  const { progress } = checklist

  return (
    <Card>
      <CardHeader
        title={title}
        subtitle={
          checklist.status === 'COMPLETED'
            ? 'All required steps are complete.'
            : `${progress.done} of ${progress.total} required steps complete`
        }
        action={
          <span className="flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-bold tabular-nums text-primary">
            <ClipboardCheck size={16} />
            {progress.percent}%
          </span>
        }
      />

      <div
        className="mb-5 h-2.5 overflow-hidden rounded-full bg-surface-container-high"
        role="progressbar"
        aria-valuenow={progress.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${title} progress`}
      >
        <GrowBar className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress.percent}%` }} />
      </div>

      <ul className="flex flex-col gap-2">
        {checklist.items.map((item) => {
          const closed = item.status === 'DONE' || item.status === 'SKIPPED'
          const auto = item.kind === 'AUTO'
          const editable = typeof canUpdate === 'function' ? canUpdate(item) : canUpdate

          return (
            <li
              key={item.id}
              className={`flex flex-col gap-3 rounded-control border px-4 py-3 transition-colors sm:flex-row sm:items-center ${
                item.status === 'DONE'
                  ? 'border-success/25 bg-success/5'
                  : item.overdue && !closed
                    ? 'border-danger/30 bg-danger/5'
                    : 'border-border-base bg-surface-container-lowest hover:border-primary/30'
              }`}
            >
              <div className="flex min-w-0 flex-1 items-start gap-3">
                <span className={`mt-0.5 shrink-0 ${item.status === 'DONE' ? 'text-success-text' : 'text-outline'}`}>
                  {item.status === 'DONE' ? (
                    <CheckCircle2 size={20} />
                  ) : item.status === 'SKIPPED' ? (
                    <SkipForward size={20} />
                  ) : (
                    <Circle size={20} />
                  )}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-semibold ${closed ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}
                  >
                    {item.title}
                  </p>
                  {item.description && (
                    <p className="mt-0.5 text-caption text-on-surface-variant">{item.description}</p>
                  )}
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-caption">
                    {item.assigneeRole && (
                      <span className="rounded-full bg-surface-container px-2 py-0.5 font-medium text-on-surface-variant">
                        {ROLE_LABEL[item.assigneeRole] ?? item.assigneeRole}
                      </span>
                    )}
                    {!item.isRequired && (
                      <span className="rounded-full bg-surface-container px-2 py-0.5 text-on-surface-variant">
                        Optional
                      </span>
                    )}
                    {item.dueDate && (
                      <span
                        className={`rounded-full px-2 py-0.5 font-medium ${
                          item.overdue && !closed
                            ? 'bg-danger/10 text-danger-text'
                            : 'bg-surface-container text-on-surface-variant'
                        }`}
                      >
                        {item.overdue && !closed ? 'Overdue · ' : 'Due '}
                        {formatDate(item.dueDate)}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {editable && (
                <div className="flex shrink-0 gap-2 pl-8 sm:pl-0">
                  {!auto && (
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => onUpdate(item.id, item.status === 'DONE' ? 'PENDING' : 'DONE')}
                      className={`rounded-control px-3 py-1.5 text-caption font-semibold transition-colors disabled:opacity-50 ${
                        item.status === 'DONE'
                          ? 'border border-border-base text-on-surface-variant hover:bg-surface-container-low'
                          : 'bg-primary text-on-primary hover:bg-primary-container'
                      }`}
                    >
                      {item.status === 'DONE' ? 'Reopen' : 'Mark done'}
                    </button>
                  )}
                  {allowSkip && (item.status === 'PENDING' || item.status === 'SKIPPED') && (
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => onUpdate(item.id, item.status === 'SKIPPED' ? 'PENDING' : 'SKIPPED')}
                      className="rounded-control border border-border-base px-3 py-1.5 text-caption font-semibold text-on-surface-variant transition-colors hover:bg-surface-container-low disabled:opacity-50"
                    >
                      {item.status === 'SKIPPED' ? 'Reopen' : 'Skip'}
                    </button>
                  )}
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

export default ChecklistCard
