import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check, Mail, Search, Trash2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import Avatar from '../ui/Avatar'
import { Card } from '../ui/Card'
import Modal from '../ui/Modal'
import { EmptyState, ErrorState } from '../ui/States'
import { ListSkeleton, TableSkeleton } from '../ui/Skeleton'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { formatDate } from '../../lib/format'
import type { Employee, PaginatedResult, ProjectMember } from '../../types/api'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import { inputClass } from '../ui/formStyles'

const ROLES = ['OWNER', 'MANAGER', 'MEMBER', 'VIEWER'] as const
type Role = (typeof ROLES)[number]

const ROLE_META: Record<Role, { label: string; hint: string; pill: string }> = {
  OWNER: { label: 'Owner', hint: 'Full control of the project', pill: 'bg-primary/10 text-primary' },
  MANAGER: { label: 'Manager', hint: 'Runs the project and its team', pill: 'bg-secondary/10 text-secondary' },
  MEMBER: { label: 'Member', hint: 'Works on tasks', pill: 'bg-tertiary/10 text-tertiary' },
  VIEWER: { label: 'Viewer', hint: 'Can follow along, read-only', pill: 'bg-on-surface-variant/10 text-on-surface-variant' },
}

const roleMeta = (role: string) => ROLE_META[role as Role] ?? { label: role, hint: '', pill: 'bg-surface-container-high text-on-surface-variant' }

const personName = (person: { displayName: string | null; firstName: string; lastName: string | null }) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

/** Stable avatar colour per person, not per row position. */
const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)


/** Searchable employee picker + role choice, in a modal instead of an always-open form. */
const AddMemberModal = ({
  projectId,
  existingIds,
  onClose,
}: {
  projectId: string
  existingIds: Set<string>
  onClose: () => void
}) => {
  const queryClient = useQueryClient()
  const [search, setSearch] = useState('')
  const [employeeId, setEmployeeId] = useState('')
  const [role, setRole] = useState<Role>('MEMBER')

  const { data: employees, isLoading, isError } = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  const query = search.trim().toLowerCase()
  const activeEmployees = (employees ?? []).filter((employee) => employee.employmentStatus === 'ACTIVE')
  const candidates = activeEmployees
    .filter((employee) => !existingIds.has(employee.id))
    .filter(
      (employee) =>
        !query ||
        personName(employee).toLowerCase().includes(query) ||
        employee.employeeCode.toLowerCase().includes(query) ||
        employee.designation?.name.toLowerCase().includes(query),
    )

  const addMutation = useMutation({
    mutationFn: async () => (await api.post(`/projects/${projectId}/members`, { employeeId, role })).data,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['project-members', projectId] })
      queryClient.invalidateQueries({ queryKey: ['project', projectId] })
      toast.success('Member added')
      onClose()
    },
    onError: (err) => toastApiError(err, 'Could not add member.'),
  })

  return (
    <Modal title="Add member" subtitle="Pick a person and the role they'll have on this project." onClose={onClose}>
      <div className="flex flex-col gap-4">
        <label className="relative block">
          <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
          <input
            autoFocus
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by name, code or designation"
            aria-label="Search employees"
            className={`${inputClass} pl-9`}
          />
        </label>

        <div className="max-h-64 overflow-y-auto rounded-control border border-border-base" role="listbox" aria-label="Employees">
          {isLoading ? (
            <div className="px-4 py-3"><ListSkeleton rows={4} label="Loading people" /></div>
          ) : candidates.length === 0 ? (
            <p className="px-4 py-6 text-center text-sm text-on-surface-variant">
              {isError
                ? 'Could not load employees. Please try again.'
                : query
                  ? `No one matches "${search}".`
                  : activeEmployees.length === 0
                    ? 'No active employees found. Add employees first, then add them to this project.'
                    : 'Everyone is already on this project.'}
            </p>
          ) : (
            <ul className="divide-y divide-border-base">
              {candidates.map((employee) => {
                const selected = employee.id === employeeId
                return (
                  <li key={employee.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={selected}
                      onClick={() => setEmployeeId(employee.id)}
                      className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition ${
                        selected ? 'bg-primary/10' : 'hover:bg-surface-container-low'
                      }`}
                    >
                      <Avatar name={personName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={seedFor(employee.id)} size="sm" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-on-surface">{personName(employee)}</span>
                        <span className="block truncate text-xs text-on-surface-variant">
                          {employee.designation?.name ?? 'No designation'} · {employee.employeeCode}
                        </span>
                      </span>
                      {selected && <Check size={16} className="shrink-0 text-primary" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <fieldset>
          <legend className="mb-2 text-xs font-semibold text-on-surface-variant">Role on this project</legend>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {ROLES.map((option) => (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-2.5 rounded-control border px-3 py-2.5 transition ${
                  role === option ? 'border-primary bg-primary/5' : 'border-border-base hover:bg-surface-container-low'
                }`}
              >
                <input
                  type="radio"
                  name="project-role"
                  value={option}
                  checked={role === option}
                  onChange={() => setRole(option)}
                  className="mt-0.5 accent-primary"
                />
                <span>
                  <span className="block text-sm font-semibold text-on-surface">{ROLE_META[option].label}</span>
                  <span className="block text-xs text-on-surface-variant">{ROLE_META[option].hint}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex justify-end gap-2 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!employeeId || addMutation.isPending}
            onClick={() => addMutation.mutate()}
            className="flex items-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UserPlus size={16} />
            {addMutation.isPending ? 'Adding...' : 'Add to project'}
          </button>
        </div>
      </div>
    </Modal>
  )
}

const ProjectMembersTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission, profile } = useAuth()
  const queryClient = useQueryClient()
  const [adding, setAdding] = useState(false)
  const [search, setSearch] = useState('')
  const [removing, setRemoving] = useState<ProjectMember | null>(null)

  const canManage = hasPermission('project-members:manage')
  const canOpenProfiles = hasPermission('employees:read')

  const { data: members, isLoading, error } = useQuery({
    queryKey: ['project-members', projectId],
    queryFn: async () => (await api.get<ProjectMember[]>(`/projects/${projectId}/members`)).data,
  })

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

  const all = [...(members ?? [])].sort(
    (a, b) =>
      ROLES.indexOf(a.role as Role) - ROLES.indexOf(b.role as Role) ||
      personName(a.employee).localeCompare(personName(b.employee)),
  )
  const query = search.trim().toLowerCase()
  const visible = all.filter(
    (member) =>
      !query ||
      personName(member.employee).toLowerCase().includes(query) ||
      member.employee.user.email.toLowerCase().includes(query) ||
      member.employee.designation?.name.toLowerCase().includes(query),
  )
  const roleCounts = ROLES.map((role) => ({ role, count: all.filter((member) => member.role === role).length })).filter(
    (entry) => entry.count > 0,
  )

  return (
    <div className="space-y-gutter">
      <Card className="p-0">
        <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-on-surface">
              Members <span className="font-normal text-on-surface-variant">({all.length})</span>
            </h2>
            {roleCounts.length > 0 && (
              <p className="mt-1 flex flex-wrap gap-1.5">
                {roleCounts.map(({ role, count }) => (
                  <span key={role} className={`rounded-full px-2 py-0.5 text-xs font-semibold ${ROLE_META[role].pill}`}>
                    {count} {ROLE_META[role].label.toLowerCase()}
                    {count === 1 ? '' : 's'}
                  </span>
                ))}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            {all.length > 4 && (
              <label className="relative block sm:w-56">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search members"
                  aria-label="Search members"
                  className={`${inputClass} h-9 pl-9`}
                />
              </label>
            )}
            {canManage && (
              <button
                type="button"
                onClick={() => setAdding(true)}
                className="flex items-center justify-center gap-1.5 rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                <UserPlus size={16} />
                Add member
              </button>
            )}
          </div>
        </div>

        {isLoading ? (
          <TableSkeleton columns={4} rows={5} label="Loading members" />
        ) : error ? (
          <div className="p-5">
            <ErrorState message={getApiErrorMessage(error, 'Could not load members.')} />
          </div>
        ) : all.length === 0 ? (
          <div className="flex flex-col items-center gap-3 px-5 py-12 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
              <UserPlus size={22} />
            </span>
            <div>
              <p className="text-body-semibold text-on-surface">No one on this project yet</p>
              <p className="mt-1 text-sm text-on-surface-variant">Add people so they can see the project and join its chat.</p>
            </div>
            {canManage && (
              <button
                type="button"
                onClick={() => setAdding(true)}
                className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                Add the first member
              </button>
            )}
          </div>
        ) : visible.length === 0 ? (
          <EmptyState message={`No members match "${search}".`} />
        ) : (
          <ul className="divide-y divide-border-base">
            {visible.map((member) => {
              const name = personName(member.employee)
              const meta = roleMeta(member.role)
              const isMe = Boolean(profile?.employeeId) && member.employeeId === profile?.employeeId
              const details = [member.employee.designation?.name, member.employee.department?.name].filter(Boolean).join(' · ')
              return (
                <li key={member.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-5 py-3.5 sm:flex-nowrap">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Avatar name={name} src={employeePhotoSrc(member.employeeId, member.employee.profilePhotoUrl)} seed={seedFor(member.employeeId)} />
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 truncate text-sm font-semibold text-on-surface">
                        {canOpenProfiles ? (
                          <Link to={`/employees/${member.employeeId}`} className="truncate hover:text-primary hover:underline">
                            {name}
                          </Link>
                        ) : (
                          <span className="truncate">{name}</span>
                        )}
                        {isMe && (
                          <span className="shrink-0 rounded-full bg-surface-container-high px-1.5 py-0.5 text-[11px] font-semibold uppercase text-on-surface-variant">
                            You
                          </span>
                        )}
                      </p>
                      <p className="truncate text-xs text-on-surface-variant">{details || 'No designation'}</p>
                      <a
                        href={`mailto:${member.employee.user.email}`}
                        className="mt-0.5 inline-flex max-w-full items-center gap-1 truncate text-xs text-on-surface-variant hover:text-primary"
                      >
                        <Mail size={11} className="shrink-0" />
                        <span className="truncate">{member.employee.user.email}</span>
                      </a>
                    </div>
                  </div>

                  <p className="hidden w-28 shrink-0 text-xs text-on-surface-variant md:block">
                    Joined
                    <span className="block font-medium text-on-surface">{formatDate(member.joinedAt)}</span>
                  </p>

                  <div className="flex shrink-0 items-center gap-1">
                    {canManage ? (
                      <select
                        value={member.role}
                        disabled={roleMutation.isPending}
                        onChange={(event) => roleMutation.mutate({ memberId: member.id, role: event.target.value })}
                        aria-label={`Role for ${name}`}
                        className={`h-8 cursor-pointer rounded-full border-0 py-0 pl-3 pr-8 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-primary/30 ${meta.pill}`}
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {ROLE_META[role].label}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${meta.pill}`}>{meta.label}</span>
                    )}
                    {canManage && (
                      <button
                        type="button"
                        onClick={() => setRemoving(member)}
                        aria-label={`Remove ${name} from project`}
                        title="Remove from project"
                        className="rounded-control p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      {adding && (
        <AddMemberModal
          projectId={projectId}
          existingIds={new Set(all.map((member) => member.employeeId))}
          onClose={() => setAdding(false)}
        />
      )}

      {removing && (
        <Modal title="Remove member" onClose={() => setRemoving(null)} widthClassName="max-w-sm">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-on-surface-variant">
              Remove <span className="font-semibold text-on-surface">{personName(removing.employee)}</span> from this project?
              They will lose access to the project and its chat.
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
        </Modal>
      )}
    </div>
  )
}

export default ProjectMembersTab
