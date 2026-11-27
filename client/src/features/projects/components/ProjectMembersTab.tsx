import { useQuery } from '@tanstack/react-query'
import { Mail, Search, Settings2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Avatar from '@/shared/components/ui/Avatar'
import { Card } from '@/shared/components/ui/Card'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { formatDate, formatTime } from '@/shared/utils/format'
import { fetchAttendanceReport } from '@/features/attendance/api/attendanceReport'
import { fetchTeamAttendance, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import { formatMinutes } from '@/shared/utils/duration'
import type { ProjectMember } from '@/shared/types/api'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { inputClass } from '@/shared/components/ui/formStyles'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { ManageMembersModal } from './ManageMembersModal'
import { GRID, GRID_ATTENDANCE, TODAY_STATES, type TodayState } from '@/features/projects/utils/memberAttendance'
import { ROLES, ROLE_META, personName, roleMeta, seedFor, type Role } from '@/features/projects/utils/members'

const ProjectMembersTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission, profile } = useAuth()
  const [managing, setManaging] = useState<false | 'list' | 'add'>(false)
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<Role | ''>('')

  const canManage = hasPermission('project-members:manage')
  const canOpenProfiles = hasPermission('employees:read')
  // Attendance is sensitive: only people who may see everyone's attendance get these columns.
  const showAttendance = hasPermission('attendance:read-all')

  const {
    data: members,
    isLoading,
    error,
  } = useQuery({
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
  const notIn = all.filter(
    (member) => !todayRecords.some((record) => record.employeeId === member.employeeId && record.checkInAt),
  )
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
        note:
          notIn.length === 0
            ? 'Everyone is in'
            : notIn.length === 1
              ? `${personName(notIn[0].employee)} not checked in`
              : `${notIn.length} not checked in`,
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
        note: monthRows.length
          ? `avg ${formatMinutes(Math.round(monthMinutes / monthRows.length))} per person`
          : undefined,
      },
    )
  }

  const maxMinutes = Math.max(0, ...monthRows.map((row) => row.workMinutes))
  const todayState = (employeeId: string): TodayState => {
    const record = todayByEmployee.get(employeeId)
    if (!record?.checkInAt)
      return record?.status === 'ABSENT'
        ? TODAY_STATES.ABSENT
        : record?.status === 'ON_LEAVE'
          ? TODAY_STATES.ON_LEAVE
          : TODAY_STATES.NOT_IN
    return record.status === 'LATE' ? TODAY_STATES.LATE : TODAY_STATES.ON_TIME
  }

  const filterChip = (value: Role | '', label: string, count: number) => (
    <button
      key={value || 'all'}
      type="button"
      onClick={() => setRoleFilter(value)}
      aria-pressed={roleFilter === value}
      className={`flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${
        roleFilter === value
          ? 'bg-surface-container-lowest text-on-surface shadow-sm'
          : 'text-on-surface-variant hover:text-on-surface'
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
              <div
                className="flex max-w-full gap-1 overflow-x-auto rounded-full bg-page p-1"
                role="group"
                aria-label="Filter by role"
              >
                {filterChip('', 'All', all.length)}
                {roleCounts
                  .filter((entry) => entry.count > 0)
                  .map((entry) => filterChip(entry.role, ROLE_META[entry.role].label, entry.count))}
              </div>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {all.length > 0 && (
              <label className="relative block w-full sm:w-64">
                <Search
                  size={15}
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant"
                />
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
              <p className="mt-1 text-sm text-on-surface-variant">
                Add people so they can see the project and join its chat.
              </p>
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
            <div
              className={`hidden border-b border-border-base bg-page/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant ${grid}`}
            >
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
                  <li
                    key={member.id}
                    className={`flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-surface-container-low/60 ${grid}`}
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span className="relative shrink-0">
                        <Avatar
                          name={name}
                          src={employeePhotoSrc(member.employeeId, member.employee.profilePhotoUrl)}
                          seed={seedFor(member.employeeId)}
                        />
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
                            <Link
                              to={`/employees/${member.employeeId}`}
                              className="truncate hover:text-primary hover:underline"
                            >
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
                      <p className="truncate text-xs text-on-surface-variant">
                        {member.employee.department?.name ?? ''}
                      </p>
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
                                      <span
                                        className={
                                          absent > 0
                                            ? 'font-semibold text-danger-text'
                                            : 'font-semibold text-on-surface'
                                        }
                                      >
                                        {absent}
                                      </span>
                                      <span className="text-on-surface-variant"> absent</span>
                                    </p>
                                    <div
                                      className="mt-1.5 flex h-1.5 overflow-hidden rounded-full bg-page"
                                      role="img"
                                      aria-label={`${days} present, ${absent} absent`}
                                    >
                                      <GrowBar
                                        className="h-full bg-success"
                                        style={{ width: `${(days / total) * 100}%` }}
                                      />
                                      <GrowBar
                                        className="h-full bg-danger"
                                        style={{ width: `${(absent / total) * 100}%` }}
                                      />
                                    </div>
                                  </>
                                )}
                              </div>
                              <div className="text-sm">
                                {loading ? (
                                  dash
                                ) : (
                                  <>
                                    <p className="whitespace-nowrap tabular-nums text-on-surface">
                                      {minutes > 0 ? formatMinutes(minutes) : '—'}
                                    </p>
                                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-page">
                                      <GrowBar
                                        className="h-full rounded-full bg-chart-2"
                                        style={{ width: `${maxMinutes ? (minutes / maxMinutes) * 100 : 0}%` }}
                                      />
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
                        <span className="font-medium text-on-surface lg:font-normal">
                          {formatDate(member.joinedAt)}
                        </span>
                      </p>
                    )}

                    <div>
                      <span
                        title={meta.hint}
                        className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${
                          member.role === 'OWNER'
                            ? 'border-primary/30 bg-primary/10 text-primary'
                            : 'border-border-base text-on-surface-variant'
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
                {showAttendance &&
                  `Attendance and hours are for ${new Date(`${todayKey}T00:00:00`).toLocaleString('en-IN', { month: 'long', year: 'numeric' })} · `}
                {visible.length} of {all.length} members
              </span>
              {showAttendance && (
                <span className="flex items-center gap-4">
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-success" /> On time
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-warning" /> Late
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-danger" /> Absent
                  </span>
                </span>
              )}
            </div>
          </div>
        )}
      </Card>

      {managing && (
        <ManageMembersModal
          projectId={projectId}
          members={all}
          startOnAdd={managing === 'add'}
          onClose={() => setManaging(false)}
        />
      )}
    </div>
  )
}

export default ProjectMembersTab
