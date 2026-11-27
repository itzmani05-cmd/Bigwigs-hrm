import { useTaskActions } from '@/features/projects/hooks/useTaskActions'
import { initials, personName } from '@/features/projects/utils/taskDisplay'
import AvatarPhoto from '@/shared/components/ui/AvatarPhoto'
import { inputClass } from '@/shared/components/ui/formStyles'
import type { ProjectMember, Task } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { UserPlus, X } from 'lucide-react'

type Props = {
  task: Task
  members: ProjectMember[] | undefined
  canManage: boolean
  actions: ReturnType<typeof useTaskActions>
}

const TaskAssignees = ({ task, members, canManage, actions }: Props) => {
  const { newAssigneeId, setNewAssigneeId, addAssigneeMutation, removeAssigneeMutation } = actions
  const assignedIds = new Set(task.assignees.map((assignee) => assignee.employeeId))
  const availableMembers = (members ?? []).filter((member) => !assignedIds.has(member.employeeId))

  return (
    <div>
      <p className="mb-2 text-label-caps uppercase text-on-surface-variant">Assignees</p>
      <div className="space-y-2">
        {task.assignees.length === 0 && (
          <p className="text-xs text-on-surface-variant">No one assigned yet.</p>
        )}
        {task.assignees.map((assignee) => (
          <div key={assignee.id} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="relative flex h-6 w-6 items-center justify-center overflow-hidden rounded-full bg-primary-container text-[11px] font-bold text-on-primary">
                {initials(personName(assignee.employee))}
                <AvatarPhoto src={employeePhotoSrc(assignee.employee.id, assignee.employee.profilePhotoUrl)} />
              </div>
              <span className="text-sm text-on-surface">{personName(assignee.employee)}</span>
            </div>
            {canManage && (
              <button
                type="button"
                onClick={() => removeAssigneeMutation.mutate(assignee.employeeId)}
                className="text-on-surface-variant hover:text-danger-text"
                aria-label="Remove assignee"
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
      {canManage && (
        <div className="mt-2 flex items-center gap-2">
          <select
            value={newAssigneeId}
            onChange={(event) => setNewAssigneeId(event.target.value)}
            className={inputClass}
          >
            <option value="">Add assignee...</option>
            {availableMembers.map((member) => (
              <option key={member.employeeId} value={member.employeeId}>
                {personName(member.employee)}
              </option>
            ))}
          </select>
          <button
            type="button"
            disabled={!newAssigneeId}
            onClick={() => addAssigneeMutation.mutate(newAssigneeId)}
            className="shrink-0 rounded-control bg-primary p-2 text-on-primary transition hover:bg-primary-container disabled:opacity-50"
            aria-label="Assign"
          >
            <UserPlus size={16} />
          </button>
        </div>
      )}
    </div>
  )
}

export default TaskAssignees
