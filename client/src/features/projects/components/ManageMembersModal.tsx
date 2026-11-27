import { AddMemberForm } from './AddMemberForm'
import { ROLES, ROLE_META, personName, roleMeta, seedFor } from '@/features/projects/utils/members'
import { api, toastApiError } from '@/shared/api/client'
import Avatar from '@/shared/components/ui/Avatar'
import { inputClass } from '@/shared/components/ui/formStyles'
import Modal from '@/shared/components/ui/Modal'
import { useAuth } from '@/shared/context/AuthContext'
import type { ProjectMember } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Search, Trash2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

/** One place to add people, change their project role and remove them. */
export const ManageMembersModal = ({
  projectId,
  members,
  startOnAdd = false,
  onClose,
}: {
  projectId: string
  members: ProjectMember[]
  startOnAdd?: boolean
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const [view, setView] = useState<'list' | 'add'>(startOnAdd ? 'add' : 'list')
  const [removing, setRemoving] = useState<ProjectMember | null>(null)
  const [search, setSearch] = useState('')

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['project-members', projectId] })
    queryClient.invalidateQueries({ queryKey: ['project', projectId] })
  }

  const roleMutation = useMutation({
    mutationFn: async ({ memberId, role }: { memberId: string; role: string }) =>
      (await api.patch(`/projects/${projectId}/members/${memberId}`, { role })).data,
    onSuccess: () => {
      invalidate()
      toast.success('Role updated')
    },
    onError: (err) => toastApiError(err, 'Could not update member role.'),
  })

  const removeMutation = useMutation({
    mutationFn: async (memberId: string) => api.delete(`/projects/${projectId}/members/${memberId}`),
    onSuccess: () => {
      invalidate()
      setRemoving(null)
      toast.success('Member removed')
    },
    onError: (err) => toastApiError(err, 'Could not remove member.'),
  })

  const query = search.trim().toLowerCase()
  const shown = members.filter(
    (member) =>
      !query ||
      personName(member.employee).toLowerCase().includes(query) ||
      member.employee.employeeCode?.toLowerCase().includes(query) ||
      member.employee.designation?.name.toLowerCase().includes(query),
  )

  return (
    <Modal
      title="Manage members"
      subtitle={
        view === 'add'
          ? "Pick a person and the role they'll have on this project."
          : 'Add people, change their project role or remove them.'
      }
      onClose={onClose}
      widthClassName="max-w-2xl"
    >
      {view === 'add' ? (
        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={() => setView('list')}
            className="flex w-fit items-center gap-1.5 text-sm font-semibold text-on-surface-variant hover:text-primary"
          >
            <ArrowLeft size={14} /> Back to members
          </button>
          <AddMemberForm
            projectId={projectId}
            existingIds={new Set(members.map((member) => member.employeeId))}
            onClose={() => setView('list')}
          />
        </div>
      ) : removing ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-on-surface-variant">
            Remove <span className="font-semibold text-on-surface">{personName(removing.employee)}</span> from this
            project? They will lose access to the project and its chat.
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setRemoving(null)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={removeMutation.isPending}
              onClick={() => removeMutation.mutate(removing.id)}
              className="rounded-control bg-danger-text px-4 py-2 text-sm font-semibold text-on-primary transition hover:opacity-90 disabled:opacity-60"
            >
              {removeMutation.isPending ? 'Removing...' : 'Remove'}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <label className="relative block sm:w-64">
              <Search
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search members"
                aria-label="Search members"
                className={`${inputClass} h-9 pl-9`}
              />
            </label>
            <button
              type="button"
              onClick={() => setView('add')}
              className="flex items-center justify-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
            >
              <UserPlus size={16} />
              Add member
            </button>
          </div>

          <ul className="max-h-[26rem] divide-y divide-border-base overflow-y-auto rounded-control border border-border-base">
            {shown.length === 0 ? (
              <li className="px-4 py-6 text-center text-sm text-on-surface-variant">
                {members.length === 0 ? 'No one on this project yet.' : `No members match "${search}".`}
              </li>
            ) : (
              shown.map((member) => {
                const name = personName(member.employee)
                const isMe = Boolean(profile?.employeeId) && member.employeeId === profile?.employeeId
                return (
                  <li key={member.id} className="flex items-center gap-3 px-3 py-2.5">
                    <Avatar
                      name={name}
                      src={employeePhotoSrc(member.employeeId, member.employee.profilePhotoUrl)}
                      seed={seedFor(member.employeeId)}
                      size="sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                        <span className="truncate">{name}</span>
                        {isMe && (
                          <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-primary">
                            You
                          </span>
                        )}
                      </p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {[member.employee.designation?.name, member.employee.employeeCode].filter(Boolean).join(' · ')}
                      </p>
                    </div>
                    <select
                      value={member.role}
                      disabled={roleMutation.isPending}
                      onChange={(event) => roleMutation.mutate({ memberId: member.id, role: event.target.value })}
                      aria-label={`Role for ${name}`}
                      title={roleMeta(member.role).hint}
                      className={`h-8 shrink-0 cursor-pointer rounded-full border-0 py-0 pl-3 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30 ${roleMeta(member.role).pill}`}
                    >
                      {ROLES.map((role) => (
                        <option key={role} value={role}>
                          {ROLE_META[role].label}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => setRemoving(member)}
                      aria-label={`Remove ${name} from project`}
                      title="Remove from project"
                      className="shrink-0 rounded-control p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                    >
                      <Trash2 size={15} />
                    </button>
                  </li>
                )
              })
            )}
          </ul>
          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-control border border-border-base px-4 py-2 text-sm font-semibold text-on-surface transition hover:bg-surface-container-low"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </Modal>
  )
}
