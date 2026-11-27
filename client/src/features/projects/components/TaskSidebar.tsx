import TaskAssignees from './TaskAssignees'
import { useTaskActions } from '@/features/projects/hooks/useTaskActions'
import { PRIORITIES } from '@/features/projects/utils/taskDisplay'
import { inputClass } from '@/shared/components/ui/formStyles'
import type { ProjectMember, Task } from '@/shared/types/api'
import { formatDate } from '@/shared/utils/format'

type Props = {
  task: Task
  members: ProjectMember[] | undefined
  canUpdate: boolean
  canManageAssignees: boolean
  actions: ReturnType<typeof useTaskActions>
  showDates: boolean
}

/** Priority, due date, assignees and when the task was created and changed. */
const TaskSidebar = ({ task, members, canUpdate, canManageAssignees, actions, showDates }: Props) => {
  const { updateMutation } = actions

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Priority</p>
        <select
          defaultValue={task.priority}
          disabled={!canUpdate}
          className={inputClass}
          onChange={(event) => updateMutation.mutate({ priority: event.target.value })}
        >
          {PRIORITIES.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </div>

      <div>
        <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Due date</p>
        <input
          type="date"
          defaultValue={task.dueDate ? task.dueDate.slice(0, 10) : ''}
          disabled={!canUpdate}
          className={inputClass}
          onChange={(event) => updateMutation.mutate({ dueDate: event.target.value || undefined })}
        />
      </div>

      <TaskAssignees task={task} members={members} canManage={canManageAssignees} actions={actions} />

      {showDates && (
        <p className="text-[11px] text-on-surface-variant">
          Created {formatDate(task.createdAt)} · Updated{' '}
          {formatDate(task.updatedAt)}
        </p>
      )}
    </div>
  )
}

export default TaskSidebar
