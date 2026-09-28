import { CalendarOff, Mail, Phone, Search, TrendingUp, UserCheck, Users } from 'lucide-react'
import { useState } from 'react'
import { isWorkingToday, MEMBER_STATUS_LABEL } from '../../components/team/teamFormat'
import RequirePermission from '../../components/layout/RequirePermission'
import Avatar from '../../components/ui/Avatar'
import Badge from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import Drawer from '../../components/ui/Drawer'
import ProgressBar from '../../components/ui/ProgressBar'
import { EmptyState } from '../../components/ui/States'
import StatTile from '../../components/ui/StatTile'
import { useRoleView } from '../../lib/roleView'
import { mockTeamMembers, type MockTeamMember, type TeamMemberStatus } from '../../lib/teamMockData'

const FILTERS: Array<{ value: 'ALL' | 'WORKING' | TeamMemberStatus; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'WORKING', label: 'Working' },
  { value: 'ON_LEAVE', label: 'On leave' },
  { value: 'ABSENT', label: 'Absent' },
  { value: 'NOT_CHECKED_IN', label: 'Not checked in' },
]

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']

const WEEK_CELL: Record<MockTeamMember['week'][number], { label: string; className: string }> = {
  P: { label: 'Present', className: 'bg-success/15 text-success-text' },
  L: { label: 'Late', className: 'bg-warning/15 text-warning-text' },
  A: { label: 'Absent', className: 'bg-danger/15 text-danger-text' },
  LV: { label: 'Leave', className: 'bg-info/15 text-info-text' },
  '-': { label: 'Upcoming', className: 'bg-surface-container-high text-on-surface-variant' },
}

const MemberDrawer = ({ member, seed, onClose }: { member: MockTeamMember; seed: number; onClose: () => void }) => (
  <Drawer
    title={
      <span className="flex items-center gap-3">
        <Avatar name={member.name} seed={seed} />
        <span>
          <span className="block">{member.name}</span>
          <span className="block text-sm font-normal text-on-surface-variant">
            {member.designation} · {member.employeeCode}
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
        <p className="flex items-center gap-2 text-on-surface">
          <Phone size={15} className="text-on-surface-variant" />
          {member.phone}
        </p>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">Today</h3>
        <div className="flex items-center justify-between rounded-lg border border-border-base p-3">
          <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
          <span className="text-sm text-on-surface-variant">
            {member.checkIn ? `Checked in at ${member.checkIn}` : 'No check-in'}
          </span>
        </div>
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">This week</h3>
        <div className="grid grid-cols-5 gap-2">
          {member.week.map((day, index) => (
            <div key={WEEK_DAYS[index]} className={`rounded-lg px-1 py-2 text-center ${WEEK_CELL[day].className}`}>
              <p className="text-xs font-semibold">{WEEK_DAYS[index]}</p>
              <p className="text-[11px]">{WEEK_CELL[day].label}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-sm text-on-surface-variant">{member.hoursThisWeek} hours logged this week</p>
      </section>

      <section className="space-y-3">
        <h3 className="text-xs font-semibold uppercase text-on-surface-variant">Work</h3>
        <p className="text-sm text-on-surface">
          Current project: <span className="font-semibold">{member.project}</span>
        </p>
        <ProgressBar
          label={`Tasks ${member.tasksDone}/${member.tasksTotal}`}
          percent={Math.round((member.tasksDone / member.tasksTotal) * 100)}
        />
        <ProgressBar label="On-time delivery (30 days)" percent={member.productivity} />
      </section>

      <section>
        <h3 className="mb-2 text-xs font-semibold uppercase text-on-surface-variant">Skills</h3>
        <div className="flex flex-wrap gap-1.5">
          {member.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-surface-container-high px-2.5 py-1 text-xs font-medium text-on-surface">
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  </Drawer>
)

const MyTeamPageContent = () => {
  const roleView = useRoleView()
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['value']>('ALL')
  const [search, setSearch] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const present = mockTeamMembers.filter((member) => isWorkingToday(member.status)).length
  const onLeave = mockTeamMembers.filter((member) => member.status === 'ON_LEAVE').length
  const avgProductivity = Math.round(
    mockTeamMembers.reduce((sum, member) => sum + member.productivity, 0) / mockTeamMembers.length,
  )

  const query = search.trim().toLowerCase()
  const members = mockTeamMembers.filter((member) => {
    const matchesFilter =
      filter === 'ALL' || (filter === 'WORKING' ? isWorkingToday(member.status) : member.status === filter)
    const matchesSearch =
      !query ||
      [member.name, member.designation, member.employeeCode, member.project].some((field) =>
        field.toLowerCase().includes(query),
      )
    return matchesFilter && matchesSearch
  })

  const selectedIndex = mockTeamMembers.findIndex((member) => member.id === selectedId)
  const selected = selectedIndex >= 0 ? mockTeamMembers[selectedIndex] : null

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-page-title text-on-surface">My Team</h1>
        <p className="text-sm text-on-surface-variant">
          {roleView === 'project-manager'
            ? 'Everyone working on your projects — availability, workload and delivery.'
            : 'Your team members — today’s status, tasks and performance.'}
        </p>
      </header>

      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile icon={Users} tone="primary" value={mockTeamMembers.length} label="Team members" />
        <StatTile icon={UserCheck} tone="success" value={present} label="Working today" />
        <StatTile icon={CalendarOff} tone="warning" value={onLeave} label="On leave" />
        <StatTile icon={TrendingUp} tone="info" value={`${avgProductivity}%`} label="Avg on-time delivery" />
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
              className="h-9 w-full rounded-lg border border-border-base bg-surface pl-9 pr-3 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </label>
        </div>

        {members.length === 0 ? (
          <EmptyState message="No team members match these filters." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Member</th>
                  <th className="px-5 py-3">Today</th>
                  <th className="px-5 py-3">Project</th>
                  <th className="w-40 px-5 py-3">Tasks</th>
                  <th className="px-5 py-3">Hours (week)</th>
                  <th className="w-40 px-5 py-3">On-time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {members.map((member) => {
                  const seed = mockTeamMembers.indexOf(member)
                  return (
                    <tr
                      key={member.id}
                      onClick={() => setSelectedId(member.id)}
                      className="cursor-pointer hover:bg-surface-container-low"
                    >
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <Avatar name={member.name} seed={seed} size="sm" />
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
                            <p className="truncate text-xs text-on-surface-variant">{member.designation}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3">
                        <Badge status={member.status} label={MEMBER_STATUS_LABEL[member.status]} />
                        {member.checkIn && <p className="mt-0.5 text-xs text-on-surface-variant">In at {member.checkIn}</p>}
                      </td>
                      <td className="px-5 py-3 text-on-surface-variant">{member.project}</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1">
                            <ProgressBar percent={Math.round((member.tasksDone / member.tasksTotal) * 100)} />
                          </div>
                          <span className="text-xs font-semibold text-on-surface">
                            {member.tasksDone}/{member.tasksTotal}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-on-surface">{member.hoursThisWeek}h</td>
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-2">
                          <div className="flex-1">
                            <ProgressBar percent={member.productivity} />
                          </div>
                          <span className="w-9 text-right text-xs font-semibold text-on-surface">{member.productivity}%</span>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {selected && <MemberDrawer member={selected} seed={selectedIndex} onClose={() => setSelectedId(null)} />}
    </div>
  )
}

const MyTeamPage = () => (
  <RequirePermission permission="teams:read">
    <MyTeamPageContent />
  </RequirePermission>
)

export default MyTeamPage
