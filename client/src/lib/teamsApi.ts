import { api } from './api'

export interface TeamPerson {
  id: string
  employeeCode: string
  firstName: string
  lastName: string | null
  displayName: string | null
  profilePhotoUrl: string | null
}

export interface OrgTeam {
  id: string
  name: string
  code: string
  description: string | null
  isActive: boolean
  departmentId: string | null
  teamLeaderId: string | null
  department: { id: string; name: string } | null
  teamLeader: TeamPerson | null
  _count: { members: number }
}

export interface OrgTeamDetail extends Omit<OrgTeam, '_count'> {
  members: Array<{ id: string; joinedAt: string; employee: TeamPerson }>
}

export interface TeamInput {
  name: string
  code: string
  description?: string
  departmentId?: string
  teamLeaderId?: string
  isActive?: boolean
}

export const personName = (person: Pick<TeamPerson, 'displayName' | 'firstName' | 'lastName'>) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

export const TEAMS_QUERY_KEY = ['org-teams'] as const

export type TeamsScope = 'mine' | 'all'

/** `mine` = teams the person leads or belongs to. `all` is honoured only for people who manage teams. */
export const fetchTeams = (scope: TeamsScope = 'mine') =>
  api.get<OrgTeam[]>('/teams', { params: { scope } }).then((res) => res.data)
export const fetchTeam = (id: string) => api.get<OrgTeamDetail>(`/teams/${id}`).then((res) => res.data)
export const createTeam = (input: TeamInput) => api.post<OrgTeam>('/teams', input).then((res) => res.data)
/** null clears departmentId / teamLeaderId / description. */
export const updateTeam = (id: string, input: { [K in keyof TeamInput]?: TeamInput[K] | null }) => api.patch<OrgTeam>(`/teams/${id}`, input).then((res) => res.data)
export const addTeamMember = (teamId: string, employeeId: string) => api.post(`/teams/${teamId}/members`, { employeeId })
export const removeTeamMember = (teamId: string, employeeId: string) => api.delete(`/teams/${teamId}/members/${employeeId}`)
