import { useQuery } from '@tanstack/react-query'
import { Crown, UserRound, UsersRound } from 'lucide-react'
import { api, getApiErrorMessage } from '../../lib/api'
import { formatDate } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'
import { CardSkeleton } from '../ui/Skeleton'
import { EmptyState, ErrorState } from '../ui/States'

interface Person {
  id: string
  name: string
  designation: string | null
}

interface EmployeeTeam {
  reportingManager: Person | null
  teams: Array<{
    id: string
    name: string
    code: string
    department: string | null
    joinedAt: string
    leader: Person | null
    members: Person[]
  }>
}

const PersonRow = ({ person, badge }: { person: Person; badge?: React.ReactNode }) => (
  <li className="flex items-center gap-3 py-2">
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-container-high text-[10px] font-bold text-primary">
      {person.name
        .split(' ')
        .map((part) => part[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()}
    </span>
    <div className="min-w-0 flex-1">
      <p className="truncate text-sm font-semibold text-on-surface">{person.name}</p>
      {person.designation && <p className="truncate text-xs text-on-surface-variant">{person.designation}</p>}
    </div>
    {badge}
  </li>
)

/** Read-only view of who an employee reports to and which teams they are in. */
const TeamSection = ({ employeeId }: { employeeId: string }) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['employee-team', employeeId],
    queryFn: async () => (await api.get<EmployeeTeam>(`/employees/${employeeId}/team`)).data,
  })

  if (isLoading) return <CardSkeleton label="Loading team" />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load team details.')} />
  if (!data) return null

  return (
    <div className="flex flex-col gap-6">
      <Card>
        <CardHeader title="Reporting manager" subtitle="The person this employee reports to." />
        {data.reportingManager ? (
          <ul>
            <PersonRow person={data.reportingManager} />
          </ul>
        ) : (
          <EmptyState message="No reporting manager assigned yet." />
        )}
      </Card>

      {data.teams.length === 0 ? (
        <Card>
          <CardHeader title="Team" subtitle="The teams this employee works in." />
          <EmptyState message="Not part of a team yet." />
        </Card>
      ) : (
        data.teams.map((team) => (
          <Card key={team.id}>
            <CardHeader
              title={team.name}
              subtitle={`${team.department ? `${team.department} · ` : ''}Joined ${formatDate(team.joinedAt)}`}
              action={<UsersRound size={18} className="text-on-surface-variant" aria-hidden="true" />}
            />
            <ul className="divide-y divide-border-base">
              {team.leader && (
                <PersonRow
                  person={team.leader}
                  badge={
                    <span className="flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                      <Crown size={12} /> Team leader
                    </span>
                  }
                />
              )}
              {team.members
                .filter((member) => member.id !== team.leader?.id)
                .map((member) => (
                  <PersonRow key={member.id} person={member} />
                ))}
            </ul>
            {!team.leader && team.members.length === 0 && (
              <p className="flex items-center gap-2 text-sm text-on-surface-variant">
                <UserRound size={16} /> No other members yet.
              </p>
            )}
          </Card>
        ))
      )}
    </div>
  )
}

export default TeamSection
