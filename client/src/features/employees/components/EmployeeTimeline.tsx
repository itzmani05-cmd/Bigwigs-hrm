import { useQuery } from '@tanstack/react-query'
import { format, formatDistanceToNow } from 'date-fns'
import {
  ArrowRight,
  Briefcase,
  CalendarDays,
  Clock,
  FileText,
  FolderKanban,
  LogOut,
  type LucideIcon,
  ShieldCheck,
  UserCog,
} from 'lucide-react'
import { useState } from 'react'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'

type Kind = 'EMPLOYMENT' | 'PROFILE' | 'ROLE' | 'LEAVE' | 'ATTENDANCE' | 'PROJECT' | 'DOCUMENT' | 'EXIT'
type Tone = 'positive' | 'negative' | 'warning' | 'neutral'

interface TimelineEvent {
  id: string
  at: string
  kind: Kind
  title: string
  detail?: string
  changes?: Array<{ field: string; label: string; from: string | null; to: string | null }>
  actor?: string | null
  tone?: Tone
}

const KINDS: Record<Kind, { label: string; icon: LucideIcon }> = {
  EMPLOYMENT: { label: 'Employment', icon: Briefcase },
  PROFILE: { label: 'Profile', icon: UserCog },
  ROLE: { label: 'Roles', icon: ShieldCheck },
  LEAVE: { label: 'Leave', icon: CalendarDays },
  ATTENDANCE: { label: 'Attendance', icon: Clock },
  PROJECT: { label: 'Projects', icon: FolderKanban },
  DOCUMENT: { label: 'Documents', icon: FileText },
  EXIT: { label: 'Exit', icon: LogOut },
}

const TONE_CLASS: Record<Tone, string> = {
  positive: 'bg-success/10 text-success-text',
  negative: 'bg-danger/10 text-danger-text',
  warning: 'bg-warning/10 text-warning-text',
  neutral: 'bg-primary/10 text-primary',
}

const PAGE_SIZE = 15

/** One chronological history of the employee: joining, profile and role changes, leave, corrections, projects, documents, exit. */
const EmployeeTimeline = ({ employeeId }: { employeeId: string }) => {
  const [filter, setFilter] = useState<Kind | 'ALL'>('ALL')
  const [visible, setVisible] = useState(PAGE_SIZE)

  const { data, isLoading, error } = useQuery({
    queryKey: ['employee-timeline', employeeId],
    queryFn: async () => (await api.get<{ items: TimelineEvent[] }>(`/employees/${employeeId}/timeline`)).data.items,
  })

  if (isLoading) return <CardSkeleton lines={6} label="Loading history" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load history.')} />

  const events = data ?? []
  const presentKinds = (Object.keys(KINDS) as Kind[]).filter((kind) => events.some((event) => event.kind === kind))
  const filtered = filter === 'ALL' ? events : events.filter((event) => event.kind === filter)
  const shown = filtered.slice(0, visible)

  const chip = (active: boolean) =>
    `rounded-full border px-3 py-1 text-xs font-semibold transition ${
      active
        ? 'border-primary bg-primary/10 text-primary'
        : 'border-border-base text-on-surface-variant hover:bg-surface-container-low'
    }`

  return (
    <Card>
      <CardHeader title="History" subtitle="Everything that has happened on this employee's record, newest first." />

      {presentKinds.length > 1 && (
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter history">
          <button
            type="button"
            className={chip(filter === 'ALL')}
            onClick={() => {
              setFilter('ALL')
              setVisible(PAGE_SIZE)
            }}
          >
            All
          </button>
          {presentKinds.map((kind) => (
            <button
              key={kind}
              type="button"
              className={chip(filter === kind)}
              onClick={() => {
                setFilter(kind)
                setVisible(PAGE_SIZE)
              }}
            >
              {KINDS[kind].label}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <EmptyState message="No history yet." />
      ) : (
        <ol className="relative">
          {shown.map((event, index) => {
            const { icon: Icon } = KINDS[event.kind]
            const at = new Date(event.at)
            return (
              <li key={event.id} className="relative flex gap-4 pb-6 last:pb-0">
                {index < shown.length - 1 && (
                  <span
                    className="absolute left-[17px] top-9 h-[calc(100%-2.25rem)] w-px bg-border-base"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${TONE_CLASS[event.tone ?? 'neutral']}`}
                >
                  <Icon size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 pt-0.5">
                  <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                    <p className="text-sm font-semibold text-on-surface">{event.title}</p>
                    <time
                      dateTime={event.at}
                      title={format(at, 'dd MMM yyyy, hh:mm a')}
                      className="shrink-0 text-xs text-on-surface-variant"
                    >
                      {format(at, 'dd MMM yyyy')} · {formatDistanceToNow(at, { addSuffix: true })}
                    </time>
                  </div>
                  {event.detail && <p className="mt-0.5 text-sm text-on-surface-variant">{event.detail}</p>}
                  {event.changes && (
                    <ul className="mt-1.5 space-y-1">
                      {event.changes.map((change) => (
                        <li
                          key={change.field}
                          className="flex flex-wrap items-center gap-1.5 text-sm text-on-surface-variant"
                        >
                          <span className="font-medium text-on-surface">{change.label}:</span>
                          <span>{change.from ?? '—'}</span>
                          <ArrowRight size={12} aria-hidden="true" />
                          <span className="font-medium text-on-surface">{change.to ?? '—'}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {event.actor && <p className="mt-1 text-xs text-outline">by {event.actor}</p>}
                </div>
              </li>
            )
          })}
        </ol>
      )}

      {filtered.length > visible && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
            className="rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Show more ({filtered.length - visible} older)
          </button>
        </div>
      )}
    </Card>
  )
}

export default EmployeeTimeline
