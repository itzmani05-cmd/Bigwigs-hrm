import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ArrowLeft, Check, Mail, Search, Settings2, Trash2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import Avatar from '@/shared/components/ui/Avatar'
import { Card } from '@/shared/components/ui/Card'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import Modal from '@/shared/components/ui/Modal'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { ListSkeleton, TableSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { formatDate, formatTime } from '@/shared/utils/format'
import { fetchAttendanceReport } from '@/features/attendance/api/attendanceReport'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { formatMinutes } from '@/shared/utils/duration'
import type { Employee, PaginatedResult, ProjectMember } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { inputClass } from '@/shared/components/ui/formStyles'
import { GrowBar } from '@/shared/components/anim/GrowBar'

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


/** Searchable employee picker + role choice. Lives inside the Manage window. */
const AddMemberForm = ({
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
    <>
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
            Back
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
    </>
  )
}

/** One place to add people, change their project role and remove them. */
const ManageMembersModal = ({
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
          <AddMemberForm projectId={projectId} existingIds={new Set(members.map((member) => member.employeeId))} onClose={() => setView('list')} />
        </div>
      ) : removing ? (
        <div className="flex flex-col gap-4">
          <p className="text-sm text-on-surface-variant">
            Remove <span className="font-semibold text-on-surface">{personName(removing.employee)}</span> from this project? They will lose
            access to the project and its chat.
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
              <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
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
                    <Avatar name={name} src={employeePhotoSrc(member.employeeId, member.employee.profilePhotoUrl)} seed={seedFor(member.employeeId)} size="sm" />
                    <div className="min-w-0 flex-1">
                      <p className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                        <span className="truncate">{name}</span>
                        {isMe && <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-primary">You</span>}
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

// Wide screens: with attendance the Joined column makes way for the attendance columns.
const GRID = 'lg:grid lg:grid-cols-[minmax(0,2.4fr)_minmax(0,1.6fr)_7.5rem_7rem] lg:items-center lg:gap-4'
const GRID_ATTENDANCE =
  'lg:grid lg:grid-cols-[minmax(220px,2.2fr)_minmax(150px,1.5fr)_minmax(110px,1fr)_minmax(150px,1.4fr)_minmax(120px,1.2fr)_88px] lg:items-center lg:gap-4'

type TodayState = { label: string; text: string; dot: string }
const TODAY_STATES: Record<string, TodayState> = {
  ON_TIME: { label: 'On time', text: 'text-success-text', dot: 'bg-success' },
  LATE: { label: 'Late', text: 'text-warning-text', dot: 'bg-warning' },
  ABSENT: { label: 'Absent', text: 'text-danger-text', dot: 'bg-danger' },
  ON_LEAVE: { label: 'On leave', text: 'text-warning-text', dot: 'bg-warning' },
  NOT_IN: { label: 'Not in yet', text: 'text-on-surface-variant', dot: 'bg-outline' },
}

const ProjectMembersTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission, profile } = useAuth()
  const [managing, setManaging] = useState<false | 'list' | 'add'>(false)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<Role | ''>('')

  const canManage = hasPermission('project-members:manage')
  const canOpenProfiles = hasPermission('employees:read')
  // Attendance is sensitive: only people who may see everyone's attendance get these columns.
  const showAttendance = hasPermission('attendance:read-all')

  const { data: members, isLoading, error } = useQuery({
    queryKey: ['project-members', projectId],
    queryFn: async () => (await api.get<ProjectMember[]>(`/projects/${projectId}/members`)).data,
  })

  const todayKey = todayKeyInCompanyZone()
  // Today's check-ins, and this month's totals per employee (one report call covers everyone).
  const todayQuery = useQuery({
    queryKey: ['attendance', 'project-members-today', todayKey],
    enabled: showAttendance,
    queryFn: () => fetchTeamAttendance({ range: { fromDate: todayKey, toDate: todayKey }, page: 1, limit: 500 }),
  })
  const monthQuery = useQuery({
    queryKey: ['attendance', 'project-members-month', todayKey.slice(0, 7)],
    enabled: showAttendance,
    queryFn: () => fetchAttendanceReport({ period: 'monthly', date: todayKey }),
  })
  const todayByEmployee = new Map((todayQuery.data?.items ?? []).map((record) => [record.employeeId, record]))
  const monthByEmployee = new Map((monthQuery.data?.rows ?? []).map((row) => [row.employeeId, row]))
  const grid = showAttendance ? GRID_ATTENDANCE : GRID

  const all = [...(members ?? [])].sort(
    (a, b) =>
      ROLES.indexOf(a.role as Role) - ROLES.indexOf(b.role as Role) ||
      personName(a.employee).localeCompare(personName(b.employee)),
  )
  const query = search.trim().toLowerCase()
  const visible = all.filter(
    (member) =>
      (!roleFilter || member.role === roleFilter) &&
      (!query ||
        personName(member.employee).toLowerCase().includes(query) ||
        member.employee.employeeCode?.toLowerCase().includes(query) ||
        member.employee.user.email.toLowerCase().includes(query) ||
        member.employee.designation?.name.toLowerCase().includes(query) ||
        member.employee.department?.name.toLowerCase().includes(query)),
  )
  const roleCounts = ROLES.map((role) => ({ role, count: all.filter((member) => member.role === role).length }))
  const hasFilters = Boolean(query || roleFilter)

  // Figures for the strip above the team table (attendance ones only for people who may see everyone's attendance).
  const memberIds = new Set(all.map((member) => member.employeeId))
  const viewers = all.filter((member) => member.role === 'VIEWER').length
  const todayRecords = (todayQuery.data?.items ?? []).filter((record) => memberIds.has(record.employeeId))
  const inToday = todayRecords.filter((record) => record.checkInAt).length
  const lateToday = todayRecords.filter((record) => record.status === 'LATE').length
  const notIn = all.filter((member) => !todayRecords.some((record) => record.employeeId === member.employeeId && record.checkInAt))
  const monthRows = all.map((member) => monthByEmployee.get(member.employeeId)).filter((row) => row !== undefined)
  const absences = monthRows.reduce((sum, row) => sum + row.absent, 0)
  const absentPeople = monthRows.filter((row) => row.absent > 0).length
  const monthMinutes = monthRows.reduce((sum, row) => sum + row.workMinutes, 0)
  const monthName = new Date(`${todayKey}T00:00:00`).toLocaleString('en-IN', { month: 'short' })
  const owners = all.filter((member) => member.role === 'OWNER').length
  const stripItems: StatItem[] = [
    {
      label: 'Members',
      value: all.length,
      chip: viewers ? { text: `${viewers} ${viewers === 1 ? 'viewer' : 'viewers'}`, tone: 'neutral' } : undefined,
      note: `${owners} ${owners === 1 ? 'owner' : 'owners'} · ${all.length - owners - viewers} members`,
    },
  ]
  if (showAttendance) {
    stripItems.push(
      {
        label: 'In today',
        value: inToday,
        loading: todayQuery.isLoading,
        chip: lateToday ? { text: `${lateToday} late`, tone: 'bad' } : undefined,
        note: notIn.length === 0 ? 'Everyone is in' : notIn.length === 1 ? `${personName(notIn[0].employee)} not checked in` : `${notIn.length} not checked in`,
      },
      {
        label: `Absences · ${monthName}`,
        value: absences,
        loading: monthQuery.isLoading,
        note: absences ? `across ${absentPeople} ${absentPeople === 1 ? 'person' : 'people'}` : 'No absences',
      },
      {
        label: `Hours · ${monthName}`,
        value: Math.round(monthMinutes / 60),
        loading: monthQuery.isLoading,
        note: monthRows.length ? `avg ${formatMinutes(Math.round(monthMinutes / monthRows.length))} per person` : undefined,
      },
    )
  }

  const maxMinutes = Math.max(0, ...monthRows.map((row) => row.workMinutes))
  const todayState = (employeeId: string): TodayState => {
    const record = todayByEmployee.get(employeeId)
    if (!record?.checkInAt) return record?.status === 'ABSENT' ? TODAY_STATES.ABSENT : record?.status === 'ON_LEAVE' ? TODAY_STATES.ON_LEAVE : TODAY_STATES.NOT_IN
    return record.status === 'LATE' ? TODAY_STATES.LATE : TODAY_STATES.ON_TIME
  }

  const filterChip = (value: Role | '', label: string, count: number) => (
    <button
      key={value || 'all'}
      type="button"
      onClick={() => setRoleFilter(value)}
      aria-pressed={roleFilter === value}
      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
        roleFilter === value ? 'bg-surface-container-lowest text-on-surface shadow-sm' : 'text-on-surface-variant hover:text-on-surface'
      }`}
    >
      {label}
      <span className="rounded-full bg-page px-1.5 text-[11px] tabular-nums text-on-surface-variant">{count}</span>
    </button>
  )

  return (
    <div className="space-y-gutter">
      {!isLoading && <StatStrip items={stripItems} />}
      <Card className="overflow-hidden p-0">
        <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <h2 className="text-base font-bold text-on-surface">Project team</h2>
            {all.length > 0 && (
              <div className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-page p-1" role="group" aria-label="Filter by role">
                {filterChip('', 'All', all.length)}
                {roleCounts.filter((entry) => entry.count > 0).map((entry) => filterChip(entry.role, ROLE_META[entry.role].label, entry.count))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {all.length > 0 && (
              <label className="relative block w-full sm:w-64">
                <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Name, email or team"
                  aria-label="Search members"
                  className={`${inputClass} h-10 rounded-full pl-9`}
                />
              </label>
            )}
            {canManage && all.length > 0 && (
              <button
                type="button"
                onClick={() => setManaging('list')}
                className="flex h-10 items-center justify-center gap-1.5 rounded-full border border-border-base px-4 text-sm font-semibold text-on-surface transition hover:bg-page"
              >
                <Settings2 size={15} />
                Manage
              </button>
            )}
            {canManage && (
              <button
                type="button"
                onClick={() => setManaging('add')}
                className="flex h-10 items-center justify-center gap-1.5 rounded-full bg-accent px-5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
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
                onClick={() => setManaging('add')}
                className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container"
              >
                Add the first member
              </button>
            )}
          </div>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-5 py-10 text-center">
            <EmptyState message="No members match your filters." />
            {hasFilters && (
              <button
                type="button"
                onClick={() => {
                  setSearch('')
                  setRoleFilter('')
                }}
                className="text-sm font-semibold text-primary hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>
        ) : (
          <div>
            <div className={`hidden border-b border-border-base bg-page/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant ${grid}`}>
              <span>Member</span>
              <span>Designation</span>
              {showAttendance ? (
                <>
                  <span>Today</span>
                  <span>{monthName} attendance</span>
                  <span>Hours</span>
                </>
              ) : (
                <span>Joined</span>
              )}
              <span>Role</span>
            </div>
            <ul className="divide-y divide-border-base">
              {visible.map((member) => {
                const name = personName(member.employee)
                const meta = roleMeta(member.role)
                const isMe = Boolean(profile?.employeeId) && member.employeeId === profile?.employeeId
                return (
                  <li key={member.id} className={`flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-surface-container-low/60 ${grid}`}>
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="relative shrink-0">
                        <Avatar name={name} src={employeePhotoSrc(member.employeeId, member.employee.profilePhotoUrl)} seed={seedFor(member.employeeId)} />
                        {showAttendance && !(todayQuery.isLoading || monthQuery.isLoading) && (
                          <span
                            title={todayState(member.employeeId).label}
                            className={`absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-surface-container-lowest ${todayState(member.employeeId).dot}`}
                          />
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-sm font-semibold text-on-surface">
                          {canOpenProfiles ? (
                            <Link to={`/employees/${member.employeeId}`} className="truncate hover:text-primary hover:underline">
                              {name}
                            </Link>
                          ) : (
                            <span className="truncate">{name}</span>
                          )}
                          {isMe && (
                            <span className="shrink-0 rounded-full bg-primary/10 px-1.5 py-0.5 text-[11px] font-semibold uppercase text-primary">
                              You
                            </span>
                          )}
                        </p>
                        <a
                          href={`mailto:${member.employee.user.email}`}
                          className="inline-flex max-w-full items-center gap-1 text-xs text-on-surface-variant hover:text-primary"
                        >
                          <Mail size={11} className="shrink-0" aria-hidden="true" />
                          <span className="truncate">{member.employee.user.email}</span>
                        </a>
                      </div>
                    </div>

                    <div className="min-w-0 text-sm">
                      <p className="truncate text-on-surface">{member.employee.designation?.name ?? '—'}</p>
                      <p className="truncate text-xs text-on-surface-variant">{member.employee.department?.name ?? ''}</p>
                    </div>

                    {showAttendance ? (
                      <>
                        {(() => {
                          const record = todayByEmployee.get(member.employeeId)
                          const month = monthByEmployee.get(member.employeeId)
                          const loading = todayQuery.isLoading || monthQuery.isLoading
                          const state = todayState(member.employeeId)
                          const days = month ? month.present + month.late + month.earlyCheckout : 0
                          const absent = month?.absent ?? 0
                          const total = Math.max(days + absent, 1)
                          const minutes = month?.workMinutes ?? 0
                          const dash = <span className="text-on-surface-variant">—</span>
                          return (
                            <>
                              <div className="text-sm">
                                {loading ? (
                                  dash
                                ) : (
                                  <>
                                    <p className={`font-semibold ${state.text}`}>{state.label}</p>
                                    <p className="text-xs tabular-nums text-on-surface-variant">
                                      {record?.checkInAt
                                        ? `In ${formatTime(record.checkInAt)}${record.status === 'LATE' && record.lateMinutes ? ` · +${record.lateMinutes} min` : ''}`
                                        : 'No check-in'}
                                    </p>
                                  </>
                                )}
                              </div>
                              <div className="text-sm">
                                {loading ? (
                                  dash
                                ) : (
                                  <>
                                    <p className="tabular-nums">
                                      <span className="font-semibold text-on-surface">{days}</span>
                                      <span className="text-on-surface-variant"> present · </span>
                                      <span className={absent > 0 ? 'font-semibold text-danger-text' : 'font-semibold text-on-surface'}>{absent}</span>
                                      <span className="text-on-surface-variant"> absent</span>
                                    </p>
                                    <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-page" role="img" aria-label={`${days} present, ${absent} absent`}>
                                      <GrowBar className="h-full bg-success" style={{ width: `${(days / total) * 100}%` }} />
                                      <GrowBar className="h-full bg-danger" style={{ width: `${(absent / total) * 100}%` }} />
                                    </div>
                                  </>
                                )}
                              </div>
                              <div className="text-sm">
                                {loading ? (
                                  dash
                                ) : (
                                  <>
                                    <p className="whitespace-nowrap tabular-nums text-on-surface">{minutes > 0 ? formatMinutes(minutes) : '—'}</p>
                                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-page">
                                      <GrowBar className="h-full rounded-full bg-chart-2" style={{ width: `${maxMinutes ? (minutes / maxMinutes) * 100 : 0}%` }} />
                                    </div>
                                  </>
                                )}
                              </div>
                            </>
                          )
                        })()}
                      </>
                    ) : (
                      <p className="text-xs text-on-surface-variant lg:text-sm">
                        <span className="lg:hidden">Joined </span>
                        <span className="font-medium text-on-surface lg:font-normal">{formatDate(member.joinedAt)}</span>
                      </p>
                    )}

                    <div>
                      <span
                        title={meta.hint}
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                          member.role === 'OWNER' ? 'border-primary/30 bg-primary/10 text-primary' : 'border-border-base text-on-surface-variant'
                        }`}
                      >
                        {meta.label}
                      </span>
                    </div>
                  </li>
                )
              })}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-base px-5 py-3 text-xs text-on-surface-variant">
              <span>
                {showAttendance && `Attendance and hours are for ${new Date(`${todayKey}T00:00:00`).toLocaleString('en-IN', { month: 'long', year: 'numeric' })} · `}
                {visible.length} of {all.length} members
              </span>
              {showAttendance && (
                <span className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" /> On time</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" /> Late</span>
                  <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-danger" /> Absent</span>
                </span>
              )}
            </div>
          </div>
        )}
      </Card>

      {managing && <ManageMembersModal projectId={projectId} members={all} startOnAdd={managing === 'add'} onClose={() => setManaging(false)} />}
    </div>
  )
}

export default ProjectMembersTab
