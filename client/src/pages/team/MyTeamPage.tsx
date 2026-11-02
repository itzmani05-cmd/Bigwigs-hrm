import { CalendarX2, Gauge, Mail, Phone, Search, UserCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import RequirePermission from '../../components/layout/RequirePermission'
import {
  dateRangeLabel,
  formatShortDate,
  formatWeekday,
  isWorkingToday,
  MEMBER_STATUS_LABEL,
  rateLabel,
  rateTone,
  seedFor,
  WEEK_CELL,
} from '../../components/team/teamFormat'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import Drawer from '../../components/ui/Drawer'
import ProgressBar from '../../components/ui/ProgressBar'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { StatTilesSkeleton, TableSkeleton } from '../../components/ui/Skeleton'
import StatTile from '../../components/ui/StatTile'
import { getApiErrorMessage } from '../../lib/api'
import { formatTime } from '../../lib/format'
import { useRoleView } from '../../lib/roleView'
import { useTeamOverview, type MemberStatus, type TeamMember } from '../../lib/teamApi'
import { employeePhotoSrc } from '../../lib/employeePhoto'
import PageHeader from '../../components/ui/PageHeader'

type Filter = 'ALL' | 'WORKING' | MemberStatus

const FILTERS: Array<{ value: Filter; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'WORKING', label: 'Working' },
  { value: 'ON_LEAVE', label: 'On leave' },
  { value: 'ABSENT', label: 'Absent' },
  { value: 'NOT_CHECKED_IN', label: 'Not checked in' },
]

const relationLabel = (member: TeamMember) =>
  [
    member.relation.directReport ? 'Direct report' : null,
    ...member.relation.teams.map((team) => `Team: ${team}`),
    ...member.relation.projects.map((project) => `Project: ${project}`),
  ]
    .filter(Boolean)
    .join(' · ')

const RateCell = ({ rate }: { rate: number | null }) => (
  <div className="flex items-center gap-2">
    <div className="flex-1">
      <ProgressBar percent={rate ?? 0} />
    </div>
    <span className={`w-9 text-right text-xs font-semibold ${rateTone(rate)}`}>{rateLabel(rate)}</span>
  </div>
)

const MemberDrawer = ({ member, weekDays, onClose }: { member: TeamMember; weekDays: string[]; onClose: () => void }) => (
  <Drawer
    title={
      <span className="flex items-center gap-3">
        <Avatar name={member.name} src={employeePhotoSrc(member.id, member.profilePhotoUrl)} seed={seedFor(member.id)} />
        <span>
          <span className="block">{member.name}</span>
          <span className="block text-sm font-normal text-on-surface-variant">
            {[member.designation, member.employeeCode].filter(Boolean).join(' · ')}
          </span>
        </span>
      </span>
    }
    onClose={onClose}
  >
    <div className="space-y-6">
      <section className="space-y-2 text-sm">
        <a href={`mailto:${member.email}`} className="flex items-center gap-2 text-on-surface hover:text-primary">
          <Mail size={15} className="text-on-surface-variant" />
          {member.email}
        </a>
        {member.phone && (
          <a href={`tel:${member.phone}`} className="flex items-center gap-2 text-on-surface hover:text-primary">
            <Phone size={15} className="text-on-surface-variant" />
            {member.phone}
          </a>
        )}
        <p className="text-xs text-on-surface-variant">{relationLabel(member)}</p>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">Today</h3>
        <div className="flex items-center justify-between rounded-control border border-border-base p-3">
          <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
          <span className="text-sm text-on-surface-variant">
            {member.checkInAt ? `Checked in at ${formatTime(member.checkInAt)}` : 'No check-in'}
            {member.inSession ? ' · working now' : ''}
          </span>
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">This week</h3>
        <div className="grid grid-cols-5 gap-2">
          {member.week.map((cell, index) => (
            <div key={weekDays[index]} className={`rounded-control px-1 py-2 text-center ${WEEK_CELL[cell].className}`}>
              <p className="text-xs font-semibold">{formatWeekday(weekDays[index])}</p>
              <p className="text-[11px]">{WEEK_CELL[cell].label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm text-on-surface-variant">{member.hoursThisWeek} hours logged this week</p>
      </section>

      <section className="space-y-3">
        <h3 className="text-xs font-semibold uppercase text-on-surface-variant">Last 30 days</h3>
        <ProgressBar label={`Attendance ${rateLabel(member.attendanceRate)}`} percent={member.attendanceRate ?? 0} />
        <ProgressBar label={`On-time check-ins ${rateLabel(member.punctualityRate)}`} percent={member.punctualityRate ?? 0} />
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">Active projects</h3>
        {member.projects.length === 0 ? (
          <p className="text-sm text-on-surface-variant">Not on any active project.</p>
        ) : (
          <ul className="flex flex-wrap gap-1.5">
            {member.projects.map((project) => (
              <li key={project.id}>
                <Link
                  to={`/projects/${project.id}`}
                  className="inline-block rounded-full bg-surface-container-high px-2.5 py-1 text-xs font-medium text-on-surface hover:text-primary"
                >
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">Next leave</h3>
        {member.nextLeave ? (
          <div className="flex items-center justify-between rounded-control border border-border-base p-3 text-sm">
            <span className="text-on-surface">
              {member.nextLeave.type} · {dateRangeLabel(member.nextLeave.startDate, member.nextLeave.endDate)}
            </span>
            <Badge status={member.nextLeave.status} />
          </div>
        ) : (
          <p className="text-sm text-on-surface-variant">No leave planned.</p>
        )}
      </section>
    </div>
  </Drawer>
)

const MyTeamPageContent = () => {
  const roleView = useRoleView()
  const { data, isLoading, error } = useTeamOverview()
  const [filter, setFilter] = useState<Filter>('ALL')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  if (isLoading)
    return (
      <div className="flex flex-col gap-gutter">
        <StatTilesSkeleton label="Loading your team" />
        <Card className="p-0">
          <TableSkeleton columns={6} rows={8} label="Loading your team" />
        </Card>
      </div>
    )
  if (error || !data) return <ErrorState message={getApiErrorMessage(error, 'Could not load your team.')} />

  const { summary, weekDays } = data
  const query = search.trim().toLowerCase()
  const members = data.members.filter((member) => {
    const matchesFilter =
      filter === 'ALL' || (filter === 'WORKING' ? isWorkingToday(member.status) : member.status === filter)
    const matchesSearch =
      !query ||
      [member.name, member.designation ?? '', member.employeeCode, ...member.projects.map((project) => project.name)].some(
        (field) => field.toLowerCase().includes(query),
      )
    return matchesFilter && matchesSearch
  })
  const selected = data.members.find((member) => member.id === selectedId) ?? null

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Team"
        subtitle={
          roleView === 'project-manager'
            ? 'Everyone working on your projects — availability, attendance and hours.'
            : 'Your team members — today’s status, attendance and hours.'
        }
      />

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile value={summary.total} label="Team members" icon={Users} />
        <StatTile
          value={summary.working}
          label="Working today"
          icon={UserCheck}
          tone="success"
          sublabel={summary.late ? `${summary.late} late` : undefined}
        />
        <StatTile value={summary.onLeave} label="On leave" icon={CalendarX2} tone="neutral" />
        <StatTile
          value={rateLabel(summary.averageAttendanceRate)}
          label="Avg attendance"
          icon={Gauge}
          sublabel="Last 30 days"
        />
      </div>

      <Card className="p-0">
        <div className="flex flex-col gap-3 border-b border-border-base px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {FILTERS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setFilter(option.value)}
                className={`rounded-full px-3 py-1.5 text-sm font-semibold transition ${
                  filter === option.value
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container-low text-on-surface-variant hover:text-on-surface'
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <label className="relative block lg:w-72">
            <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, role or project"
              className="h-9 w-full rounded-control border border-border-base bg-surface pl-9 pr-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
        </div>

        {data.members.length === 0 ? (
          <EmptyState message="Nobody reports to you yet." hint="Team members appear here when you lead a team, have direct reports, or manage a project." />
        ) : members.length === 0 ? (
          <EmptyState message="No team members match these filters." hint="Try a different search, or clear the filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full min-w-[820px] text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Member</th>
                  <th className="px-5 py-3">Today</th>
                  <th className="px-5 py-3">This week</th>
                  <th className="px-5 py-3">Projects</th>
                  <th className="px-5 py-3">Hours</th>
                  <th className="w-36 px-5 py-3">Attendance</th>
                  <th className="w-36 px-5 py-3">On time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {members.map((member) => (
                  <tr key={member.id} onClick={() => setSelectedId(member.id)} className="cursor-pointer hover:bg-surface-container-low">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar name={member.name} src={employeePhotoSrc(member.id, member.profilePhotoUrl)} seed={seedFor(member.id)} size="sm" />
                        <div className="min-w-0">
                          <button
                            type="button"
                            onClick={(event) => {
                              event.stopPropagation()
                              setSelectedId(member.id)
                            }}
                            className="font-semibold text-on-surface hover:text-primary"
                          >
                            {member.name}
                          </button>
                          <p className="truncate text-xs text-on-surface-variant">{member.designation ?? member.employeeCode}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
                      {member.checkInAt && (
                        <p className="mt-0.5 text-xs text-on-surface-variant">In at {formatTime(member.checkInAt)}</p>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex gap-1">
                        {member.week.map((cell, index) => (
                          <span
                            key={weekDays[index]}
                            title={`${formatShortDate(weekDays[index])}: ${WEEK_CELL[cell].label}`}
                            className={`h-5 w-5 rounded-control ${WEEK_CELL[cell].className}`}
                          />
                        ))}
                      </div>
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">
                      {member.projects.length === 0
                        ? '—'
                        : member.projects.length === 1
                          ? member.projects[0].name
                          : `${member.projects[0].name} +${member.projects.length - 1}`}
                    </td>
                    <td className="px-5 py-3 text-on-surface">{member.hoursThisWeek}h</td>
                    <td className="px-5 py-3">
                      <RateCell rate={member.attendanceRate} />
                    </td>
                    <td className="px-5 py-3">
                      <RateCell rate={member.punctualityRate} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {selected && <MemberDrawer member={selected} weekDays={weekDays} onClose={() => setSelectedId(null)} />}
    </div>
  )
}

const MyTeamPage = () => (
  <RequirePermission permission="teams:read">
    <MyTeamPageContent />
  </RequirePermission>
)

export default MyTeamPage
