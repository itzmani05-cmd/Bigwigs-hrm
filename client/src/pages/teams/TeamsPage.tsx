import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Loader2, Pencil, Plus, UserMinus, UserRoundPlus, UsersRound } from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import Avatar from '../../components/ui/Avatar'
import { Card } from '../../components/ui/Card'
import { Drawer } from '../../components/ui/Drawer'
import { Modal } from '../../components/ui/Modal'
import FilterBar, { filterFieldClass } from '../../components/ui/FilterBar'
import Tabs from '../../components/ui/Tabs'
import PageHeader from '../../components/ui/PageHeader'
import { CardSkeleton, ListSkeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState, emptyActionClass } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { useConfirm } from '../../context/confirmContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import {
  addTeamMember,
  createTeam,
  fetchTeam,
  fetchTeams,
  type TeamsScope,
  personName,
  removeTeamMember,
  TEAMS_QUERY_KEY,
  updateTeam,
  type OrgTeam,
} from '../../lib/teamsApi'
import type { Department, Employee, PaginatedResult } from '../../types/api'
import { buttonClass } from '../../components/ui/Button'
import { inputClass } from '../../components/ui/formStyles'

const labelClass = 'mb-1 block text-sm font-semibold text-on-surface'

const useDirectory = () =>
  useQuery({
    queryKey: ['employees', 'directory', 'active'],
    queryFn: async () =>
      (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 500, employmentStatus: 'ACTIVE' } })).data.items,
  })

const TeamFormModal = ({ team, onClose }: { team: OrgTeam | null; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const [name, setName] = useState(team?.name ?? '')
  const [code, setCode] = useState(team?.code ?? '')
  const [description, setDescription] = useState(team?.description ?? '')
  const [departmentId, setDepartmentId] = useState(team?.departmentId ?? '')
  const [teamLeaderId, setTeamLeaderId] = useState(team?.teamLeaderId ?? '')

  const { data: departments } = useQuery({
    queryKey: ['departments'],
    queryFn: async () => (await api.get<Department[]>('/departments')).data,
  })
  const { data: employees } = useDirectory()

  const save = useMutation({
    mutationFn: () => {
      const body = {
        name: name.trim(),
        code: code.trim().toUpperCase(),
        description: description.trim() || undefined,
        departmentId: departmentId || undefined,
        teamLeaderId: teamLeaderId || undefined,
      }
      return team
        ? updateTeam(team.id, {
            ...body,
            // Emptied fields are cleared on the server.
            description: body.description ?? null,
            departmentId: body.departmentId ?? null,
            teamLeaderId: body.teamLeaderId ?? null,
          })
        : createTeam(body)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY })
      toast.success(team ? 'Team updated' : 'Team created')
      onClose()
    },
    onError: (error) => toastApiError(error, 'Could not save the team.'),
  })

  const valid = name.trim().length >= 2 && code.trim().length >= 2

  const onSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (valid) save.mutate()
  }

  return (
    <Modal title={team ? `Edit ${team.name}` : 'New team'} subtitle="A group of people who work together, usually under a team leader." onClose={onClose}>
      <form className="grid grid-cols-2 gap-3" onSubmit={onSubmit}>
        <label className="col-span-2 sm:col-span-1">
          <span className={labelClass}>Name *</span>
          <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Platform" />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={labelClass}>Code *</span>
          <input className={inputClass} value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. PLAT" />
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={labelClass}>Department</span>
          <select className={inputClass} value={departmentId} onChange={(e) => setDepartmentId(e.target.value)}>
            <option value="">None</option>
            {(departments ?? [])
              .filter((department) => department.isActive || department.id === team?.departmentId)
              .map((department) => (
                <option key={department.id} value={department.id}>
                  {department.name}
                </option>
              ))}
          </select>
        </label>
        <label className="col-span-2 sm:col-span-1">
          <span className={labelClass}>Team leader</span>
          <select className={inputClass} value={teamLeaderId} onChange={(e) => setTeamLeaderId(e.target.value)}>
            <option value="">None</option>
            {team?.teamLeader && !(employees ?? []).some((employee) => employee.id === team.teamLeader!.id) && (
              <option value={team.teamLeader.id}>{personName(team.teamLeader)}</option>
            )}
            {(employees ?? []).map((employee) => (
              <option key={employee.id} value={employee.id}>
                {personName(employee)} ({employee.employeeCode})
              </option>
            ))}
          </select>
        </label>
        <label className="col-span-2">
          <span className={labelClass}>Description</span>
          <textarea
            className={inputClass}
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What this team works on (optional)"
          />
        </label>
        <div className="col-span-2 flex justify-end gap-2 pt-2">
          <button type="button" onClick={onClose} className={buttonClass('ghost')}>
            Cancel
          </button>
          <button type="submit" disabled={!valid || save.isPending} className={buttonClass()}>
            {save.isPending && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
            {team ? 'Save changes' : 'Create team'}
          </button>
        </div>
      </form>
    </Modal>
  )
}

const TeamMembersPanel = ({ teamId, onClose }: { teamId: string; onClose: () => void }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission } = useAuth()
  const canManageMembers = hasPermission('teams:manage-members')
  const [newMemberId, setNewMemberId] = useState('')

  const teamKey = [...TEAMS_QUERY_KEY, teamId]
  const { data: team, isLoading, error } = useQuery({ queryKey: teamKey, queryFn: () => fetchTeam(teamId) })
  const { data: employees } = useDirectory()

  const refresh = () => queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY })

  const add = useMutation({
    mutationFn: (employeeId: string) => addTeamMember(teamId, employeeId),
    onSuccess: () => {
      refresh()
      setNewMemberId('')
      toast.success('Member added')
    },
    onError: (err) => toastApiError(err, 'Could not add member.'),
  })

  const remove = useMutation({
    mutationFn: (employeeId: string) => removeTeamMember(teamId, employeeId),
    onSuccess: () => {
      refresh()
      toast.success('Member removed')
    },
    onError: (err) => toastApiError(err, 'Could not remove member.'),
  })

  const memberIds = new Set(team?.members.map((member) => member.employee.id))
  const candidates = (employees ?? []).filter((employee) => !memberIds.has(employee.id))

  return (
    <Drawer
      title={team?.name ?? 'Team'}
      subtitle={
        team && (
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="rounded-control bg-surface-container px-1.5 py-0.5 font-mono text-xs font-semibold text-on-surface">{team.code}</span>
            {team.department && <span>{team.department.name}</span>}
          </span>
        )
      }
      onClose={onClose}
    >
      <div className="space-y-5">
        {team?.description && <p className="text-sm text-on-surface-variant">{team.description}</p>}

        {team && !team.teamLeader && (
          <div className="flex items-center gap-3 rounded-surface border border-dashed border-warning/60 bg-warning/5 p-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-warning/10 text-warning-text">
              <UserRoundPlus size={16} strokeWidth={1.75} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-label-caps uppercase text-on-surface-variant">Team leader</p>
              <p className="text-sm font-semibold text-warning-text">Not assigned yet</p>
            </div>
          </div>
        )}

        {team?.teamLeader && (
          <div className="flex items-center gap-3 rounded-surface border border-border-base bg-surface-container-lowest shadow-sm p-3">
            <Avatar name={personName(team.teamLeader)} src={employeePhotoSrc(team.teamLeader.id, team.teamLeader.profilePhotoUrl)} size="sm" />
            <div className="min-w-0">
              <p className="text-label-caps uppercase text-on-surface-variant">Team leader</p>
              <p className="truncate text-sm font-semibold text-on-surface">{personName(team.teamLeader)}</p>
            </div>
          </div>
        )}

        {canManageMembers && (
          <form
            className="flex gap-2"
            onSubmit={(event) => {
              event.preventDefault()
              if (newMemberId) add.mutate(newMemberId)
            }}
          >
            <select className={inputClass} value={newMemberId} onChange={(e) => setNewMemberId(e.target.value)} aria-label="Employee to add">
              <option value="">Add a member…</option>
              {candidates.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {personName(employee)} ({employee.employeeCode})
                </option>
              ))}
            </select>
            <button type="submit" disabled={!newMemberId || add.isPending} className={`${buttonClass()} shrink-0`}>
              Add
            </button>
          </form>
        )}

        <div>
          <p className="mb-1 text-label-caps uppercase text-on-surface-variant">Members{team ? ` · ${team.members.length}` : ''}</p>
          {isLoading ? (
            <ListSkeleton rows={4} label="Loading members" />
          ) : error || !team ? (
            <ErrorState message={getApiErrorMessage(error, 'Could not load this team.')} />
          ) : team.members.length === 0 ? (
            <EmptyState message="No members yet." />
          ) : (
            <ul className="divide-y divide-border-base">
              {team.members.map(({ employee, joinedAt }) => (
                <li key={employee.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar name={personName(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-on-surface">
                        {personName(employee)}
                        {team.teamLeaderId === employee.id && (
                          <span className="ml-2 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">Leader</span>
                        )}
                      </p>
                      <p className="text-xs text-on-surface-variant">
                        {employee.employeeCode} · joined {joinedAt.slice(0, 10)}
                      </p>
                    </div>
                  </div>
                  {canManageMembers && (
                    <button
                      type="button"
                      disabled={remove.isPending}
                      onClick={async () => {
                        if (
                          await confirm({
                            title: `Remove ${personName(employee)} from ${team.name}?`,
                            confirmLabel: 'Remove',
                            tone: 'danger',
                          })
                        )
                          remove.mutate(employee.id)
                      }}
                      className="rounded-control p-2 text-on-surface-variant hover:bg-danger/10 hover:text-danger-text"
                      aria-label={`Remove ${personName(employee)}`}
                    >
                      <UserMinus size={16} />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </Drawer>
  )
}

const TeamsContent = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const can = {
    create: hasPermission('teams:create'),
    update: hasPermission('teams:update'),
  }
  // Only people who manage teams may switch to every team; everyone else sees their own.
  const canSeeAll = can.create || can.update
  // Managers start on every team; "My teams" only matters if they belong to or lead one.
  const [scope, setScope] = useState<TeamsScope>(canSeeAll ? 'all' : 'mine')
  const effectiveScope: TeamsScope = canSeeAll ? scope : 'mine'
  const { data: ownTeams } = useQuery({
    queryKey: [...TEAMS_QUERY_KEY, 'list', 'mine'],
    queryFn: () => fetchTeams('mine'),
    enabled: canSeeAll,
  })
  const hasOwnTeams = (ownTeams?.length ?? 0) > 0
  const [editing, setEditing] = useState<OrgTeam | 'new' | null>(null)
  const [openTeamId, setOpenTeamId] = useState<string | null>(null)
  const [search, setSearch] = useState('')
  const [departmentFilter, setDepartmentFilter] = useState('')

  const { data: teams, isLoading, error } = useQuery({
    queryKey: [...TEAMS_QUERY_KEY, 'list', effectiveScope],
    queryFn: () => fetchTeams(effectiveScope),
  })

  const departmentOptions = useMemo(() => {
    const seen = new Map<string, string>()
    for (const team of teams ?? []) if (team.department) seen.set(team.department.id, team.department.name)
    return [...seen.entries()].sort((a, b) => a[1].localeCompare(b[1]))
  }, [teams])

  const visibleTeams = useMemo(() => {
    const term = search.trim().toLowerCase()
    return (teams ?? []).filter((team) => {
      if (departmentFilter && team.department?.id !== departmentFilter) return false
      if (!term) return true
      return [team.name, team.code, team.department?.name, team.teamLeader ? personName(team.teamLeader) : '']
        .filter(Boolean)
        .some((value) => value!.toLowerCase().includes(term))
    })
  }, [teams, search, departmentFilter])

  const toggleActive = useMutation({
    mutationFn: (team: OrgTeam) => updateTeam(team.id, { isActive: !team.isActive }),
    onSuccess: (_data, team) => {
      queryClient.invalidateQueries({ queryKey: TEAMS_QUERY_KEY })
      toast.success(team.isActive ? 'Team deactivated' : 'Team activated')
    },
    onError: (err) => toastApiError(err, 'Could not update the team.'),
  })

  const hasTeams = Boolean(teams && teams.length > 0)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Teams"
        subtitle="Groups of people who work together, with a leader and members."
        actions={
          can.create && (
            <button type="button" onClick={() => setEditing('new')} className={buttonClass()}>
              <Plus size={16} /> New team
            </button>
          )
        }
      />

      {canSeeAll && hasOwnTeams && (
        <Tabs
          tabs={[
            { id: 'mine', label: 'My teams' },
            { id: 'all', label: 'All teams' },
          ]}
          value={scope}
          onChange={setScope}
        />
      )}

      {hasTeams && (
        <FilterBar
          search={{ value: search, onChange: setSearch, placeholder: 'Search teams, codes or leaders' }}
          onReset={() => {
            setSearch('')
            setDepartmentFilter('')
          }}
          hasFilters={Boolean(search || departmentFilter)}
          trailing={
            <p className="whitespace-nowrap text-sm text-on-surface-variant">
              {visibleTeams.length} {visibleTeams.length === 1 ? 'team' : 'teams'}
            </p>
          }
        >
          {departmentOptions.length > 0 && (
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              aria-label="Filter by department"
              className={filterFieldClass}
            >
              <option value="">All departments</option>
              {departmentOptions.map(([id, name]) => (
                <option key={id} value={id}>
                  {name}
                </option>
              ))}
            </select>
          )}
        </FilterBar>
      )}

      {isLoading ? (
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load teams.')} />
      ) : !hasTeams ? (
        <Card>
          <EmptyState
            message={effectiveScope === 'mine' ? "You aren't in any team yet." : 'No teams yet.'}
            hint={effectiveScope === 'mine' ? (canSeeAll ? 'Switch to All teams to see every team.' : 'Teams you lead or belong to appear here.') : can.create ? 'Teams group people under a leader, so work and reports follow how you are organised.' : 'Teams appear here once they are created.'}
            action={
              can.create ? (
                <button type="button" onClick={() => setEditing('new')} className={emptyActionClass}>
                  Create team
                </button>
              ) : undefined
            }
          />
        </Card>
      ) : visibleTeams.length === 0 ? (
        <Card>
          <EmptyState message="No teams match your search." hint="Try a different name, code or department." />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 xl:grid-cols-3">
          {visibleTeams.map((team) => (
            <Card key={team.id} className="flex flex-col !p-0">
              <div className={`flex flex-1 flex-col gap-4 p-5 ${team.isActive ? '' : 'opacity-70'}`}>
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
                    <UsersRound size={20} strokeWidth={1.75} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-body-semibold text-on-surface">{team.name}</p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-surface-variant">
                      <span className="rounded-control bg-surface-container px-1.5 py-0.5 font-mono font-semibold text-on-surface">{team.code}</span>
                      {team.department && <span className="truncate">{team.department.name}</span>}
                    </p>
                  </div>
                  {!team.isActive && (
                    <span className="shrink-0 rounded-full bg-on-surface-variant/10 px-2 py-0.5 text-xs font-semibold text-on-surface-variant">Inactive</span>
                  )}
                </div>

                {team.description ? (
                  <p className="line-clamp-2 text-sm text-on-surface-variant">{team.description}</p>
                ) : (
                  <p className="text-sm italic text-on-surface-variant/70">No description</p>
                )}

                <div className="mt-auto flex items-center gap-2.5 text-sm text-on-surface-variant">
                  {team.teamLeader ? (
                    <>
                      <Avatar
                        name={personName(team.teamLeader)}
                        src={employeePhotoSrc(team.teamLeader.id, team.teamLeader.profilePhotoUrl)}
                        size="sm"
                        className="h-7 w-7 text-[11px]"
                      />
                      <span className="min-w-0">
                        <span className="block text-[11px] uppercase leading-3 tracking-wide text-on-surface-variant/80">Leader</span>
                        <span className="block truncate font-medium text-on-surface">{personName(team.teamLeader)}</span>
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-dashed border-warning/60 bg-warning/10 text-warning-text">
                        <UserRoundPlus size={14} strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] uppercase leading-3 tracking-wide text-on-surface-variant/80">Leader</span>
                        <span className="block truncate font-medium text-warning-text">Not assigned yet</span>
                      </span>
                      {can.update && (
                        <button
                          type="button"
                          onClick={() => setEditing(team)}
                          className="shrink-0 rounded-control border border-border-base px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary/5"
                        >
                          Assign
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 border-t border-border-base px-5 py-3">
                <button
                  type="button"
                  onClick={() => setOpenTeamId(team.id)}
                  className="flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
                >
                  <UsersRound size={16} />
                  {team._count.members} {team._count.members === 1 ? 'member' : 'members'}
                </button>
                <div className="flex items-center gap-1">
                  {can.update && (
                    <>
                      <button
                        type="button"
                        onClick={() => toggleActive.mutate(team)}
                        disabled={toggleActive.isPending}
                        className="rounded-control px-2 py-1 text-xs font-semibold text-on-surface-variant hover:bg-surface-container-low"
                      >
                        {team.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing(team)}
                        className="rounded-control p-2 text-on-surface-variant hover:bg-primary/5 hover:text-primary"
                        aria-label={`Edit ${team.name}`}
                      >
                        <Pencil size={15} />
                      </button>
                    </>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {editing && <TeamFormModal team={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
      {openTeamId && <TeamMembersPanel teamId={openTeamId} onClose={() => setOpenTeamId(null)} />}
    </div>
  )
}

const TeamsPage = () => (
  <RequirePermission permission="teams:read">
    <TeamsContent />
  </RequirePermission>
)

export default TeamsPage
