import { useQuery } from '@tanstack/react-query'
import { Box, CalendarDays, Clock, TriangleAlert, Wallet } from 'lucide-react'
import { useMemo, type ReactElement } from 'react'
import { Link } from 'react-router-dom'
import {
  ActionLink,
  AttentionRow,
  FlushPanel,
  ListEmpty,
  MeterRow,
  MiniStat,
  Panel,
  PanelLink,
  Pill,
  needsSentence,
  type Tone,
} from '@/features/dashboard/components/kit'
import DashboardGreeting from '@/features/dashboard/components/DashboardGreeting'
import { useActiveEmployees, useTodayAttendance } from '@/features/dashboard/components/WorkforceCards'
import Avatar from '@/shared/components/ui/Avatar'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { useAuth } from '@/shared/context/AuthContext'
import { fetchBirthdays } from '@/features/calendar/api/calendar'
import {
  dayKey,
  personName,
  shortDay,
  useAllLeave,
  useExits,
  useLatestPayrollRun,
  usePendingAssetRequests,
} from '@/features/dashboard/api/dashboardData'
import { formatDate } from '@/shared/utils/format'
import { usePendingApprovals } from '@/features/leave/api/pendingApprovals'

const rupees = (value: number) =>
  value >= 100_000 ? `₹${(value / 100_000).toFixed(2)}L` : `₹${Math.round(value).toLocaleString('en-IN')}`

const RUN_TONE: Record<string, Tone> = {
  DRAFT: 'neutral',
  CALCULATED: 'warn',
  APPROVED: 'info',
  FINALIZED: 'good',
  CANCELLED: 'bad',
}
const RUN_STEPS = ['Created', 'Calculated', 'Approved', 'Paid'] as const
const RUN_STEP_DONE: Record<string, number> = { DRAFT: 1, CALCULATED: 2, APPROVED: 3, FINALIZED: 4, CANCELLED: 0 }
const RUN_ACTION: Record<string, string> = {
  DRAFT: 'Open run',
  CALCULATED: 'Review & finalize',
  APPROVED: 'Finalize',
  FINALIZED: 'View run',
  CANCELLED: 'View run',
}

const monthName = (month: number) => new Date(2000, month - 1, 1).toLocaleString('en-US', { month: 'long' })

/** HR's day: who is in, what is waiting on HR, who is away, and where payroll stands. */
const HrDashboard = () => {
  const { hasPermission } = useAuth()
  const attendance = useTodayAttendance(true)
  const employees = useActiveEmployees(true)
  const pending = usePendingApprovals()
  const leaveAll = useAllLeave()
  const assets = usePendingAssetRequests()
  const exits = useExits()
  const run = useLatestPayrollRun()
  const birthdays = useQuery({ queryKey: ['dash', 'birthdays'], queryFn: fetchBirthdays, staleTime: 10 * 60_000 })

  const today = useMemo(() => new Date(), [])
  const todayKey = dayKey(today)

  const active = employees.data ?? []
  const records = attendance.data?.items ?? []
  const checkedInIds = new Set(records.filter((record) => record.checkInAt).map((record) => record.employeeId))
  const present = checkedInIds.size
  const late = records.filter((record) => record.status === 'LATE').length
  const absent = records.filter((record) => record.status === 'ABSENT').length
  const notIn = Math.max(0, active.length - present)
  const presentPct = active.length ? Math.round((present / active.length) * 100) : 0

  const leaveWaiting = pending.data?.length ?? 0
  const assetWaiting = assets.data?.pendingCount ?? assets.data?.items.length ?? 0
  const approvals = leaveWaiting + assetWaiting

  const openExits = (exits.data ?? []).filter(
    (exit) => exit.status === 'SUBMITTED' || exit.status === 'MANAGER_APPROVED',
  )
  const leaving = (exits.data ?? []).filter((exit) => exit.status === 'NOTICE_PERIOD')
  const duplicateExit = (() => {
    const counts = new Map<string, { name: string; count: number }>()
    for (const exit of openExits) {
      const entry = counts.get(exit.employeeId) ?? { name: exit.employee.name, count: 0 }
      entry.count += 1
      counts.set(exit.employeeId, entry)
    }
    return [...counts.values()].find((entry) => entry.count > 1)
  })()

  const payroll = run.data
  const payrollWaiting = payroll && (payroll.status === 'CALCULATED' || payroll.status === 'APPROVED')

  // Departments: how many of each department's people have checked in.
  const departments = useMemo(() => {
    const map = new Map<string, { total: number; in: number }>()
    for (const employee of active) {
      const name = employee.department?.name ?? 'No department'
      const entry = map.get(name) ?? { total: 0, in: 0 }
      entry.total += 1
      if (checkedInIds.has(employee.id)) entry.in += 1
      map.set(name, entry)
    }
    return [...map.entries()].sort((a, b) => b[1].total - a[1].total)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, records])

  // Away in the next three weeks (pending or approved leave still to come).
  const horizon = new Date(today)
  horizon.setDate(horizon.getDate() + 21)
  const horizonKey = dayKey(horizon)
  const away = (leaveAll.data ?? [])
    .filter(
      (request) =>
        (request.status === 'PENDING' || request.status === 'APPROVED') &&
        request.endDate.slice(0, 10) >= todayKey &&
        request.startDate.slice(0, 10) <= horizonKey,
    )
    .sort((a, b) => a.startDate.localeCompare(b.startDate))
    .slice(0, 5)

  const joinedRecently = active.filter((employee) => {
    const days = (today.getTime() - new Date(employee.joiningDate).getTime()) / 86_400_000
    return days >= 0 && days <= 30
  })
  const nextLeaving = [...leaving].sort((a, b) =>
    (a.approvedLastDay ?? a.requestedLastDay).localeCompare(b.approvedLastDay ?? b.requestedLastDay),
  )[0]

  const weekBirthdays = (birthdays.data ?? [])
    .filter((birthday) => {
      for (let offset = 0; offset < 7; offset += 1) {
        const day = new Date(today)
        day.setDate(day.getDate() + offset)
        if (day.getMonth() + 1 === birthday.month && day.getDate() === birthday.day) return true
      }
      return false
    })
    .slice(0, 3)

  const attention: Array<{ key: string; node: ReactElement }> = []
  if (notIn > 0 && !attendance.isLoading) {
    attention.push({
      key: 'notin',
      node: (
        <AttentionRow
          key="notin"
          icon={Clock}
          tone="warn"
          title={`${notIn} ${notIn === 1 ? 'person hasn’t' : 'people haven’t'} checked in`}
          detail="No check-in recorded yet today"
          action={{ label: 'View', to: '/attendance/team', primary: true }}
        />
      ),
    })
  }
  if (leaveWaiting > 0) {
    attention.push({
      key: 'leave',
      node: (
        <AttentionRow
          key="leave"
          icon={CalendarDays}
          tone="primary"
          title={`${leaveWaiting} leave ${leaveWaiting === 1 ? 'request' : 'requests'} waiting`}
          detail="Waiting for your decision"
          action={{ label: 'Review', to: '/leave/approvals' }}
        />
      ),
    })
  }
  if (payrollWaiting && payroll) {
    attention.push({
      key: 'payroll',
      node: (
        <AttentionRow
          key="payroll"
          icon={Wallet}
          tone="primary"
          title={`${monthName(payroll.payrollMonth)} payroll is ${payroll.status.toLowerCase()}`}
          detail={`${rupees(payroll.netSalary)} net${payroll.payDate ? ` · payday ${formatDate(payroll.payDate)}` : ''}`}
          action={{
            label: payroll.status === 'CALCULATED' ? 'Approve' : 'Finalize',
            to: `/payroll/runs/${payroll.id}`,
          }}
        />
      ),
    })
  }
  if (assetWaiting > 0) {
    attention.push({
      key: 'assets',
      node: (
        <AttentionRow
          key="assets"
          icon={Box}
          tone="neutral"
          title={`${assetWaiting} asset ${assetWaiting === 1 ? 'request' : 'requests'}`}
          detail="Waiting for review"
          action={{ label: 'Review', to: '/assets' }}
        />
      ),
    })
  }
  if (duplicateExit) {
    attention.push({
      key: 'exit',
      node: (
        <AttentionRow
          key="exit"
          icon={TriangleAlert}
          tone="bad"
          title="Duplicate resignation"
          detail={`${duplicateExit.name} has ${duplicateExit.count} open cases`}
          action={{ label: 'Resolve', to: '/offboarding' }}
        />
      ),
    })
  } else if (openExits.length > 0) {
    attention.push({
      key: 'exit',
      node: (
        <AttentionRow
          key="exit"
          icon={TriangleAlert}
          tone="warn"
          title={`${openExits.length} ${openExits.length === 1 ? 'resignation' : 'resignations'} to process`}
          detail="Waiting for approval"
          action={{ label: 'Open', to: '/offboarding' }}
        />
      ),
    })
  }

  const items: StatItem[] = [
    {
      label: 'Active employees',
      value: active.length,
      href: '/employees',
      note: `${departments.length} ${departments.length === 1 ? 'department' : 'departments'}`,
      loading: employees.isLoading,
    },
    {
      label: 'Present',
      value: present,
      chip: active.length ? { text: `${presentPct}%`, tone: 'good' } : undefined,
      note: 'checked in today',
      href: '/attendance/team',
      loading: attendance.isLoading,
    },
    {
      label: 'Not checked in',
      value: notIn,
      chip: notIn ? { text: 'Act now', tone: 'warn' } : undefined,
      note: absent ? `${absent} marked absent` : 'no check-in yet',
      href: '/attendance/team',
      loading: attendance.isLoading || employees.isLoading,
    },
    {
      label: 'Late',
      value: late,
      note: late ? 'arrived after shift start' : 'no late check-ins',
      href: '/attendance/team?status=LATE',
      loading: attendance.isLoading,
    },
    {
      label: 'Approvals',
      value: approvals,
      chip: approvals ? { text: 'Review', tone: 'bad' } : undefined,
      note: `${leaveWaiting} leave · ${assetWaiting} assets`,
      href: '/leave/approvals',
      loading: pending.isLoading,
    },
  ]
  if (hasPermission('payroll-reports:read-all')) {
    items.push({
      label: payroll ? `Payroll · ${monthName(payroll.payrollMonth).slice(0, 3)}` : 'Payroll',
      value: payroll ? rupees(payroll.netSalary) : '—',
      note: payroll
        ? `${payroll.status.toLowerCase()}${payroll.payDate ? ` · payday ${formatDate(payroll.payDate)}` : ''}`
        : 'no payroll run yet',
      href: payroll ? `/payroll/runs/${payroll.id}` : '/payroll',
      loading: run.isLoading,
    })
  }

  const barSegments = [
    { count: present - late, tone: 'bg-success' },
    { count: late, tone: 'bg-warning' },
    { count: absent, tone: 'bg-danger' },
  ]

  return (
    <div className="space-y-6">
      <DashboardGreeting
        stamp="HR"
        subtitle={needsSentence(attention.length)}
        actions={
          <>
            <ActionLink to="/attendance/team">Team attendance</ActionLink>
            {hasPermission('employees:create') && (
              <ActionLink to="/employees/new" primary>
                + Add employee
              </ActionLink>
            )}
          </>
        }
      />

      <StatStrip items={items} />

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-7">
          <FlushPanel title="Needs your attention" meta="Most urgent first">
            {attendance.isLoading || employees.isLoading ? (
              <p className="px-5 pb-5 text-sm text-on-surface-variant">Loading…</p>
            ) : attention.length === 0 ? (
              <p className="border-t border-border-soft px-5 py-8 text-center text-sm text-on-surface-variant">
                Nothing is waiting on you.
              </p>
            ) : (
              <ul>{attention.map((row) => row.node)}</ul>
            )}
          </FlushPanel>
        </div>

        <div className="min-w-0 lg:col-span-5">
          <Panel title="Today by department" meta={`${active.length} active`} className="h-full">
            <div
              className="flex h-2 w-full overflow-hidden rounded-full bg-surface-container-high"
              role="img"
              aria-label={`${present} of ${active.length} present`}
            >
              {barSegments.map((segment, index) =>
                segment.count > 0 && active.length ? (
                  <span
                    key={index}
                    className={segment.tone}
                    style={{ width: `${(segment.count / active.length) * 100}%` }}
                  />
                ) : null,
              )}
            </div>
            <p className="mt-2 flex flex-wrap gap-x-3 text-[11px] text-on-surface-variant">
              <span>
                <span className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-success" />
                Present {present}
              </span>
              <span>
                <span className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-warning" />
                Late {late}
              </span>
              <span>
                <span className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-danger" />
                Absent {absent}
              </span>
              <span>
                <span className="mr-1 inline-block h-2 w-2 rounded-[2px] bg-outline-variant" />
                Not in {notIn}
              </span>
            </p>
            <div className="mt-5 space-y-4">
              {departments.length === 0 ? (
                <ListEmpty>No departments yet.</ListEmpty>
              ) : (
                departments.slice(0, 6).map(([name, entry]) => (
                  <MeterRow
                    key={name}
                    label={name}
                    value={entry.in}
                    max={entry.total}
                    tone={entry.in / entry.total >= 0.7 ? 'primary' : 'warn'}
                    caption={
                      <>
                        <strong className="text-on-surface">{entry.in}</strong> of {entry.total} in
                      </>
                    }
                  />
                ))
              )}
            </div>
          </Panel>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <div className="min-w-0 lg:col-span-4">
          <Panel
            title="Who’s away · next 3 weeks"
            meta={<PanelLink to="/leave/approvals">Leave</PanelLink>}
            className="h-full"
          >
            {away.length === 0 ? (
              <ListEmpty>No one is away in the next 3 weeks.</ListEmpty>
            ) : (
              <ul className="space-y-3">
                {away.map((request, index) => (
                  <li key={request.id} className="flex items-center gap-3">
                    <Avatar name={personName(request.employee)} seed={index} size="xs" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-on-surface">{personName(request.employee)}</p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {shortDay(request.startDate)}
                        {request.startDate.slice(0, 10) !== request.endDate.slice(0, 10)
                          ? ` – ${shortDay(request.endDate)}`
                          : ''}{' '}
                        · {request.leaveType?.name}
                      </p>
                    </div>
                    <Pill tone={request.status === 'PENDING' ? 'neutral' : 'good'}>
                      {request.status === 'PENDING' ? 'Pending' : 'Approved'}
                    </Pill>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <Panel title="Joiners & leavers" meta={<PanelLink to="/offboarding">Open</PanelLink>} className="h-full">
            <div className="grid grid-cols-2 gap-3">
              <MiniStat
                label="Joined · 30 days"
                value={joinedRecently.length}
                note={joinedRecently[0] ? personName(joinedRecently[0]) : 'no new joiners'}
              />
              <MiniStat
                label="Leaving"
                value={leaving.length}
                note={
                  nextLeaving
                    ? `${nextLeaving.employee.name.split(' ')[0]} · ${formatDate(nextLeaving.approvedLastDay ?? nextLeaving.requestedLastDay)}`
                    : 'no one on notice'
                }
              />
            </div>
            {duplicateExit && (
              <p className="mt-3 rounded-control bg-warning/10 px-3 py-2 text-xs text-warning-text">
                {duplicateExit.name} has {duplicateExit.count} open resignations. Resolve the duplicate.
              </p>
            )}
            <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-muted">
              Birthdays this week
            </p>
            <p className="mt-1 text-sm text-on-surface">
              {weekBirthdays.length === 0
                ? 'None this week'
                : weekBirthdays
                    .map(
                      (birthday) =>
                        `${birthday.name.split(' ')[0]} · ${birthday.day === today.getDate() && birthday.month === today.getMonth() + 1 ? 'today' : `${birthday.day}/${birthday.month}`}`,
                    )
                    .join(', ')}
            </p>
          </Panel>
        </div>

        <div className="min-w-0 lg:col-span-4">
          {hasPermission('payroll-reports:read-all') && (
            <Panel
              title={payroll ? `${monthName(payroll.payrollMonth)} payroll` : 'Payroll'}
              meta={
                payroll && (
                  <Pill tone={RUN_TONE[payroll.status] ?? 'neutral'}>
                    {payroll.status[0] + payroll.status.slice(1).toLowerCase()}
                  </Pill>
                )
              }
              tinted
              className="h-full"
            >
              {payroll ? (
                <>
                  <p className="text-[34px] font-medium leading-none tracking-tight tabular-nums text-on-surface">
                    {rupees(payroll.netSalary)}
                  </p>
                  <p className="mt-2 text-xs text-on-surface-variant">
                    net pay · {payroll.employees} employees
                    {payroll.payDate ? ` · payday ${formatDate(payroll.payDate)}` : ''}
                  </p>
                  <p className="mt-4 flex flex-wrap items-center gap-x-2 text-xs">
                    {RUN_STEPS.map((step, index) => (
                      <span
                        key={step}
                        className={
                          index < (RUN_STEP_DONE[payroll.status] ?? 0)
                            ? 'font-semibold text-success-text'
                            : 'text-on-surface-variant'
                        }
                      >
                        {index < (RUN_STEP_DONE[payroll.status] ?? 0) ? '✓ ' : ''}
                        {step}
                      </span>
                    ))}
                  </p>
                  <div className="mt-5">
                    <ActionLink to={`/payroll/runs/${payroll.id}`} primary>
                      {RUN_ACTION[payroll.status] ?? 'Open run'}
                    </ActionLink>
                  </div>
                </>
              ) : (
                <ListEmpty>
                  No payroll run yet.{' '}
                  <Link to="/payroll" className="font-semibold text-primary hover:underline">
                    Open payroll
                  </Link>
                </ListEmpty>
              )}
            </Panel>
          )}
        </div>
      </div>
    </div>
  )
}

export default HrDashboard
