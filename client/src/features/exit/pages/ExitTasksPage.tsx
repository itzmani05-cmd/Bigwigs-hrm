import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import Badge from '@/shared/components/ui/Badge'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import PageHeader from '@/shared/components/ui/PageHeader'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  EXIT_TASKS_KEY,
  EXIT_TASK_ROLE_LABEL,
  fetchExitTasks,
  updateExitTask,
  type ExitTask,
} from '@/features/exit/api/exit'
import { formatDate } from '@/shared/utils/format'

const TaskRow = ({ task, pending, onDone }: { task: ExitTask; pending: boolean; onDone: () => void }) => (
  <li className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
    <div className="min-w-0">
      <p className="text-sm font-semibold text-on-surface">{task.title}</p>
      <p className="text-caption text-on-surface-variant">
        {task.exit.employeeName} · last day {formatDate(task.exit.lastWorkingDay)}
        {task.dueDate && ` · due ${formatDate(task.dueDate)}`}
      </p>
      {task.description && <p className="mt-0.5 text-caption text-on-surface-variant">{task.description}</p>}
    </div>
    <div className="flex shrink-0 items-center gap-2">
      {task.overdue && <Badge status="REJECTED" label="Overdue" />}
      {task.kind === 'MANUAL' ? (
        <button
          type="button"
          disabled={pending}
          onClick={onDone}
          className="rounded-control border border-border-base px-3 py-1.5 text-sm font-semibold text-on-surface hover:bg-surface-container disabled:opacity-60"
        >
          Mark done
        </button>
      ) : (
        <span className="text-caption text-on-surface-variant">Completes automatically</span>
      )}
    </div>
  </li>
)

/** What the signed-in person still owes on other people's exits, grouped by role. */
const ExitTasksPage = () => {
  const queryClient = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: EXIT_TASKS_KEY, queryFn: fetchExitTasks })

  const markDone = useMutation({
    mutationFn: (itemId: string) => updateExitTask(itemId, 'DONE'),
    onSuccess: () => {
      toast.success('Marked as done.')
      void queryClient.invalidateQueries({ queryKey: EXIT_TASKS_KEY })
    },
    onError: (err) => toastApiError(err, 'Could not update this step.'),
  })

  return (
    <div className="space-y-6">
      <PageHeader
        title="Exit tasks"
        subtitle={
          data && data.total > 0
            ? `${data.total} open${data.overdue > 0 ? `, ${data.overdue} overdue` : ''}`
            : 'Offboarding steps waiting on you.'
        }
      />
      {isLoading && <TableSkeleton />}
      {error && <ErrorState message={getApiErrorMessage(error, 'Could not load your exit tasks.')} />}
      {data && data.total === 0 && (
        <Card>
          <EmptyState
            message="Nothing to do"
            hint="Steps for people who are leaving show up here when they are assigned to you."
          />
        </Card>
      )}
      {data?.roles.map((role) => (
        <Card key={role}>
          <CardHeader title={EXIT_TASK_ROLE_LABEL[role].title} subtitle={EXIT_TASK_ROLE_LABEL[role].hint} />
          <ul className="divide-y divide-border-base">
            {data.tasks[role].map((task) => (
              <TaskRow
                key={task.itemId}
                task={task}
                pending={markDone.isPending && markDone.variables === task.itemId}
                onDone={() => markDone.mutate(task.itemId)}
              />
            ))}
          </ul>
        </Card>
      ))}
    </div>
  )
}

export default ExitTasksPage
