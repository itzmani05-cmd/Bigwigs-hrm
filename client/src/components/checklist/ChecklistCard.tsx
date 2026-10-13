import { CheckCircle2, Circle, ClipboardCheck, Lock, SkipForward } from 'lucide-react'
import { formatDate } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'

export type ChecklistItemStatus = 'PENDING' | 'DONE' | 'SKIPPED' | 'BLOCKED'

export interface ChecklistItem {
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
const ChecklistCard = ({ title, checklist, canUpdate, allowSkip = true, updating = false, onUpdate }: ChecklistCardProps) => {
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
          <span className="flex items-center gap-1.5 text-caption font-semibold text-on-surface-variant">
            <ClipboardCheck size={16} />
            {progress.percent}%
          </span>
        }
      />

      <div
        className="mb-5 h-2 overflow-hidden rounded-full bg-surface-container-high"
        role="progressbar"
        aria-valuenow={progress.percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${title} progress`}
      >
        <div className="h-full rounded-full bg-primary transition-all" style={{ width: `${progress.percent}%` }} />
      </div>

      <ul className="divide-y divide-border-base">
        {checklist.items.map((item) => {
          const closed = item.status === 'DONE' || item.status === 'SKIPPED'
          const auto = item.kind === 'AUTO'
          const editable = typeof canUpdate === 'function' ? canUpdate(item) : canUpdate

          return (
            <li key={item.id} className="flex items-start gap-3 py-3">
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
                <p className={`text-sm font-semibold ${closed ? 'text-on-surface-variant line-through' : 'text-on-surface'}`}>
                  {item.title}
                  {!item.isRequired && (
                    <span className="ml-2 text-caption font-normal text-on-surface-variant">Optional</span>
                  )}
                </p>
                {item.description && <p className="text-caption text-on-surface-variant">{item.description}</p>}
                <p className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-caption text-on-surface-variant">
                  {item.assigneeRole && <span>{ROLE_LABEL[item.assigneeRole] ?? item.assigneeRole}</span>}
                  {item.dueDate && (
                    <span className={item.overdue ? 'font-semibold text-danger-text' : undefined}>
                      {item.overdue ? 'Overdue · ' : 'Due '}
                      {formatDate(item.dueDate)}
                    </span>
                  )}
                  {auto && (
                    <span className="flex items-center gap-1">
                      <Lock size={11} /> Verified by system
                    </span>
                  )}
                </p>
              </div>

              {editable && (
                <div className="flex shrink-0 gap-1">
                  {!auto && (
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => onUpdate(item.id, item.status === 'DONE' ? 'PENDING' : 'DONE')}
                      className="rounded-md px-2 py-1 text-caption font-semibold text-primary hover:bg-primary/10 disabled:opacity-50"
                    >
                      {item.status === 'DONE' ? 'Reopen' : 'Mark done'}
                    </button>
                  )}
                  {allowSkip && (item.status === 'PENDING' || item.status === 'SKIPPED') && (
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() => onUpdate(item.id, item.status === 'SKIPPED' ? 'PENDING' : 'SKIPPED')}
                      className="rounded-md px-2 py-1 text-caption font-semibold text-on-surface-variant hover:bg-surface-container-low disabled:opacity-50"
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
