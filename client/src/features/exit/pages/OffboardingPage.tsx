import { useQuery } from '@tanstack/react-query'
import { startOfQuarter } from 'date-fns'
import { AlertTriangle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import OnboardingList from '@/features/onboarding/components/OnboardingList'
import Avatar from '@/shared/components/ui/Avatar'
import PageHeader from '@/shared/components/ui/PageHeader'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { SkeletonRegion, SkeletonText } from '@/shared/components/ui/Skeleton'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'
import { useAuth } from '@/shared/context/AuthContext'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchChecklists } from '@/features/onboarding/api/checklist'
import {
  EXIT_STATUS_LABEL,
  EXIT_TYPE_LABEL,
  fetchExits,
  type EmployeeExit,
  type ExitStatus,
} from '@/features/exit/api/exit'
import SegmentedControl from '@/shared/components/anim/SegmentedControl'
import { ExitDetail } from '@/features/exit/components/ExitDetail'
import { ProgressSegments } from '@/features/exit/components/ProgressSegments'
import { ResolveDuplicateDialog } from '@/features/exit/components/ResolveDuplicateDialog'
import { FILTERS, STATUS_PILL, daysLeftLabel, isOpen, lastDayOf, shortDate } from '@/features/exit/utils/exitProgress'

const OffboardingPage = () => {
  const { hasPermission } = useAuth()
  const canSeeOnboarding = hasPermission('checklists:read')
  const [view, setView] = useState<'offboarding' | 'onboarding'>('offboarding')
  const [filter, setFilter] = useState<ExitStatus | 'ALL'>('ALL')
  const [openId, setOpenId] = useState<string | null>(null)
  const [resolving, setResolving] = useState(false)

  // One list for the figures, the filter counts and the rows; filtering is done here.
  const {
    data: exits = [],
    isLoading,
    error,
  } = useQuery({ queryKey: ['exit', 'list', 'ALL'], queryFn: () => fetchExits() })
  const onboarding = useQuery({
    queryKey: ['checklists', 'list', 'ONBOARDING'],
    queryFn: () => fetchChecklists('ONBOARDING'),
    enabled: canSeeOnboarding,
  })
  const onboardingOpen = (onboarding.data ?? []).filter((row) => row.status === 'IN_PROGRESS').length

  const open = useMemo(() => exits.filter(isOpen), [exits])
  const duplicates = useMemo(() => {
    const byEmployee = new Map<string, EmployeeExit[]>()
    for (const exit of open) byEmployee.set(exit.employeeId, [...(byEmployee.get(exit.employeeId) ?? []), exit])
    return [...byEmployee.values()].filter((group) => group.length > 1)
  }, [open])
  const duplicateIds = new Set(duplicates.flat().map((exit) => exit.id))

  const visible = useMemo(() => {
    const rows = filter === 'ALL' ? exits : exits.filter((exit) => exit.status === filter)
    return [...rows].sort((a, b) => Number(isOpen(b)) - Number(isOpen(a)) || lastDayOf(a).localeCompare(lastDayOf(b)))
  }, [exits, filter])
  const selected = visible.find((exit) => exit.id === openId) ?? visible[0] ?? null
  useEffect(() => {
    if (selected && selected.id !== openId) setOpenId(selected.id)
  }, [selected, openId])

  // ---- Figures
  const inNotice = exits
    .filter((exit) => exit.status === 'NOTICE_PERIOD')
    .sort((a, b) => lastDayOf(a).localeCompare(lastDayOf(b)))
  const awaiting = exits
    .filter((exit) => exit.status === 'SUBMITTED' || exit.status === 'MANAGER_APPROVED')
    .sort((a, b) => a.submittedAt.localeCompare(b.submittedAt))
  const quarterStart = startOfQuarter(new Date())
  const leftThisQuarter = exits.filter(
    (exit) =>
      (exit.status === 'CLEARED' || exit.status === 'CLOSED') &&
      exit.accessRevokedAt &&
      new Date(exit.accessRevokedAt) >= quarterStart,
  ).length
  const extraCopies = duplicates.reduce((sum, group) => sum + group.length - 1, 0)

  const stats: StatItem[] = [
    {
      label: 'Open cases',
      value: open.length,
      chip: extraCopies ? { text: `${extraCopies} duplicate`, tone: 'warn' } : undefined,
      note:
        duplicates.length === 1 && duplicates[0].length === open.length
          ? `both ${duplicates[0][0].employee.name}`
          : open.length
            ? 'resignations in progress'
            : 'nobody is leaving',
    },
    {
      label: 'In notice',
      value: inNotice.length,
      chip: inNotice.length ? { text: daysLeftLabel(inNotice[0]), tone: 'neutral' } : undefined,
      note: inNotice.length ? `last day ${shortDate(lastDayOf(inNotice[0]))}` : 'no one serving notice',
    },
    {
      label: 'Awaiting approval',
      value: awaiting.length,
      note: awaiting.length
        ? `with ${awaiting[0].status === 'SUBMITTED' ? 'the manager' : 'HR'} since ${shortDate(awaiting[0].submittedAt)}`
        : 'nothing to approve',
    },
    {
      label: 'Exits this quarter',
      value: leftThisQuarter,
      note: leftThisQuarter ? 'access revoked' : 'nobody has left yet',
    },
  ]

  const duplicate = duplicates[0]

  return (
    <div className="space-y-6">
      <PageHeader
        display
        eyebrow="People · Joiners & leavers"
        title="Onboarding & offboarding"
        subtitle="New joiner checklists, resignations, notice periods and exit checklists."
        actions={
          canSeeOnboarding && (
            <SegmentedControl
              ariaLabel="Joiners and leavers"
              value={view}
              onChange={setView}
              options={[
                { id: 'offboarding', label: 'Offboarding', count: open.length, accentCount: true },
                { id: 'onboarding', label: 'Onboarding', count: onboardingOpen },
              ]}
            />
          )
        }
      />

      {view === 'onboarding' && canSeeOnboarding ? (
        <OnboardingList />
      ) : (
        <>
          <StatStrip items={stats} loading={isLoading} />

          {duplicate && (
            <section
              role="alert"
              className="flex flex-col gap-3 rounded-surface border border-warning-dot/40 bg-warning-bg px-4 py-3 sm:flex-row sm:items-center"
            >
              <AlertTriangle size={18} className="shrink-0 text-warning-text" aria-hidden="true" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-on-surface">
                  {duplicate[0].employee.name} has {duplicate.length} open resignations
                </p>
                <p className="text-xs text-on-surface-variant">
                  Last working day{' '}
                  {duplicate
                    .map(
                      (exit, index) =>
                        `${shortDate(lastDayOf(exit))} (${EXIT_STATUS_LABEL[exit.status] === 'Notice period' ? 'in notice' : EXIT_STATUS_LABEL[exit.status].toLowerCase()})${index < duplicate.length - 2 ? ', ' : index === duplicate.length - 2 ? ' and' : ''}`,
                    )
                    .join('')}
                  . Keep one and withdraw the {duplicate.length === 2 ? 'other' : 'others'}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setResolving(true)}
                className="h-10 shrink-0 rounded-full border border-border-base bg-surface-container-lowest px-5 text-sm font-semibold text-on-surface transition hover:bg-page"
              >
                Resolve duplicate
              </button>
            </section>
          )}

          {isLoading ? (
            <SkeletonRegion
              label="Loading exits"
              className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
            >
              <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
                <SkeletonText lines={6} />
              </div>
              <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
                <SkeletonText lines={8} />
              </div>
            </SkeletonRegion>
          ) : error ? (
            <ErrorState message={getApiErrorMessage(error, 'Could not load exits.')} />
          ) : exits.length === 0 ? (
            <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
              <EmptyState message="No exits to show." hint="Resignations and exits that are started appear here." />
            </div>
          ) : (
            <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
              <section
                aria-label="Exits"
                className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm"
              >
                <div
                  className="flex flex-wrap gap-2 border-b border-border-base bg-page/60 p-3"
                  role="tablist"
                  aria-label="Filter by status"
                >
                  {FILTERS.map((item) => {
                    const count =
                      item.id === 'ALL' ? exits.length : exits.filter((exit) => exit.status === item.id).length
                    const active = filter === item.id
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setFilter(item.id)}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                          active
                            ? 'border-accent bg-accent-tint-2 text-accent-on-tint'
                            : count === 0
                              ? 'border-border-base bg-surface-container-lowest text-outline'
                              : 'border-border-base bg-surface-container-lowest text-on-surface hover:border-outline'
                        }`}
                      >
                        {item.label}
                        <span className="tabular-nums opacity-70">{count}</span>
                      </button>
                    )
                  })}
                </div>

                {visible.length === 0 ? (
                  <EmptyState message="No exits in this status." />
                ) : (
                  <ul className="divide-y divide-border-base">
                    {visible.map((exit) => {
                      const pill = STATUS_PILL[exit.status]
                      const isSelected = exit.id === selected?.id
                      return (
                        <li key={exit.id}>
                          <button
                            type="button"
                            onClick={() => setOpenId(exit.id)}
                            aria-current={isSelected}
                            className={`flex w-full items-start gap-3 border-l-[3px] px-4 py-3.5 text-left transition-colors ${isSelected ? 'border-accent bg-accent-tint-2' : 'border-transparent hover:bg-page/60'}`}
                          >
                            <Avatar name={exit.employee.name} size="sm" />
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                                <span className="flex min-w-0 items-center gap-2">
                                  <span className="truncate text-sm font-semibold text-on-surface">
                                    {exit.employee.name}
                                  </span>
                                  {duplicateIds.has(exit.id) && (
                                    <span className="rounded bg-warning/15 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-warning-text">
                                      Duplicate
                                    </span>
                                  )}
                                </span>
                                <span
                                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ${pill.className}`}
                                >
                                  <span
                                    className="h-1.5 w-1.5 rounded-full"
                                    style={{ backgroundColor: pill.dot }}
                                    aria-hidden="true"
                                  />
                                  {EXIT_STATUS_LABEL[exit.status]}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-xs text-on-surface-variant">
                                {[exit.employee.employeeCode, exit.employee.department, EXIT_TYPE_LABEL[exit.type]]
                                  .filter(Boolean)
                                  .join(' · ')}
                              </span>
                              <span className="mt-2.5 flex items-center gap-3">
                                <span className="flex-1">
                                  <ProgressSegments exit={exit} />
                                </span>
                                <span className="shrink-0 text-xs text-on-surface-variant">
                                  Last day{' '}
                                  <span className="font-semibold text-on-surface">{shortDate(lastDayOf(exit))}</span>
                                  {isOpen(exit) && ` · ${daysLeftLabel(exit)}`}
                                </span>
                              </span>
                            </span>
                          </button>
                        </li>
                      )
                    })}
                  </ul>
                )}
              </section>

              {selected && <ExitDetail key={selected.id} exitId={selected.id} />}
            </div>
          )}

          {resolving && duplicate && <ResolveDuplicateDialog group={duplicate} onClose={() => setResolving(false)} />}
        </>
      )}
    </div>
  )
}

export default OffboardingPage
