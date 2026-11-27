import { useQuery } from '@tanstack/react-query'
import { ChevronRight, ClipboardCheck, ListChecks, UserMinus, type LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchMyOnboarding, MY_ONBOARDING_KEY } from '@/features/onboarding/api/checklist'
import { EXIT_TASKS_KEY, fetchExitTasks, fetchMyExit } from '@/features/exit/api/exit'
import { formatDate } from '@/shared/utils/format'

interface Attention {
  key: string
  to: string
  icon: LucideIcon
  title: string
  detail: string
  /** Overdue or time-critical items use the warning tone; the rest stay neutral. */
  urgent?: boolean
}

/** One row per thing waiting on the signed-in employee; renders nothing when all is clear. */
const EmployeeAttentionBar = () => {
  const { hasPermission } = useAuth()

  const { data: onboarding } = useQuery({
    queryKey: MY_ONBOARDING_KEY,
    queryFn: fetchMyOnboarding,
    staleTime: 5 * 60_000,
  })
  const { data: myExit } = useQuery({ queryKey: ['exit', 'mine'], queryFn: fetchMyExit, staleTime: 5 * 60_000 })
  const { data: exitTasks } = useQuery({
    queryKey: EXIT_TASKS_KEY,
    queryFn: fetchExitTasks,
    enabled: hasPermission('exit:submit'),
    staleTime: 5 * 60_000,
  })

  const items: Attention[] = []

  if (onboarding?.status === 'IN_PROGRESS') {
    items.push({
      key: 'onboarding',
      to: '/onboarding',
      icon: ClipboardCheck,
      title: 'Finish your onboarding',
      detail: `${onboarding.progress.done} of ${onboarding.progress.total} steps done`,
    })
  }
  if (exitTasks && exitTasks.total > 0) {
    items.push({
      key: 'exit-tasks',
      to: '/exit-tasks',
      icon: ListChecks,
      title: `${exitTasks.total} exit ${exitTasks.total === 1 ? 'task' : 'tasks'} waiting on you`,
      detail: exitTasks.overdue > 0 ? `${exitTasks.overdue} overdue` : 'Handover for people who are leaving',
      urgent: exitTasks.overdue > 0,
    })
  }
  if (
    myExit &&
    (myExit.status === 'NOTICE_PERIOD' || myExit.status === 'MANAGER_APPROVED' || myExit.status === 'SUBMITTED')
  ) {
    items.push({
      key: 'my-exit',
      to: '/settings?tab=resignation',
      icon: UserMinus,
      title: myExit.status === 'NOTICE_PERIOD' ? 'Your notice period is running' : 'Your resignation is in progress',
      detail:
        myExit.status === 'NOTICE_PERIOD' && myExit.approvedLastDay
          ? `Last working day ${formatDate(myExit.approvedLastDay)}`
          : 'Waiting for approval',
    })
  }

  if (items.length === 0) return null

  return (
    <section aria-label="Needs your attention" className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Link
          key={item.key}
          to={item.to}
          className={`flex items-center gap-3 rounded-surface border p-3.5 transition hover:shadow-sm ${
            item.urgent ? 'border-warning/40 bg-warning/10' : 'border-primary/25 bg-primary/5'
          }`}
        >
          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-control ${
              item.urgent ? 'bg-warning/20 text-warning-text' : 'bg-primary/10 text-primary'
            }`}
          >
            <item.icon size={18} aria-hidden="true" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold text-on-surface">{item.title}</span>
            <span className="block truncate text-xs text-on-surface-variant">{item.detail}</span>
          </span>
          <ChevronRight size={14} className="shrink-0 text-outline" aria-hidden="true" />
        </Link>
      ))}
    </section>
  )
}

export default EmployeeAttentionBar
