import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { differenceInCalendarDays, eachDayOfInterval, format, parseISO } from 'date-fns'
import { AnimatePresence, m } from 'motion/react'
import { Check, CheckCircle2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate } from '@/shared/utils/format'
import type { Employee, LeaveBalance, LeaveRequest, PaginatedResult } from '@/shared/types/api'
import Avatar from '@/shared/components/ui/Avatar'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { SkeletonRegion, SkeletonText } from '@/shared/components/ui/Skeleton'
import { listItem } from '@/shared/utils/motion'
import StatStrip, { type StatItem } from '@/shared/components/ui/StatStrip'

type PendingRequest = LeaveRequest & { isOverdue?: boolean }

const PAGE = 6

const nameOf = (employee: Pick<Employee, 'displayName' | 'firstName' | 'lastName'>) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')
const firstNameOf = (employee: Pick<Employee, 'displayName' | 'firstName'>) => (employee.displayName || employee.firstName).split(' ')[0]

const dayKey = (value: string) => value.slice(0, 10)
const startOf = (request: LeaveRequest) => parseISO(dayKey(request.startDate))
const endOf = (request: LeaveRequest) => parseISO(dayKey(request.endDate))
const overlaps = (a: LeaveRequest, b: LeaveRequest) => dayKey(a.startDate) <= dayKey(b.endDate) && dayKey(b.startDate) <= dayKey(a.endDate)

/**"30 Nov","2 – 3 Dec","28 Nov – 2 Dec". */
const rangeLabel = (request: LeaveRequest) => {
  const start = startOf(request)
  const end = endOf(request)
  if (dayKey(request.startDate) === dayKey(request.endDate)) return format(start, 'd MMM')
  if (format(start, 'MMM yyyy') === format(end, 'MMM yyyy')) return `${format(start, 'd')} – ${format(end, 'd MMM')}`
  return `${format(start, 'd MMM')} – ${format(end, 'd MMM')}`
}

const durationLabel = (request: LeaveRequest) => {
  if (request.isHalfDay) return 'Half day'
  const days = Number(request.durationDays)
  return `${days} day${days === 1 ? '' : 's'}`
}

/** How soon the leave starts, as a manager would say it. */
const soonLabel = (request: LeaveRequest, today: Date) => {
  const days = differenceInCalendarDays(startOf(request), today)
  if (days < 0) return { text: 'Already started', tone: 'late' as const }
  if (days === 0) return { text: 'Today', tone: 'soon' as const }
  if (days === 1) return { text: 'Tomorrow', tone: 'soon' as const }
  if (days < 7) return { text: format(startOf(request), 'EEEE'), tone: 'soon' as const }
  if (days === 7) return { text: `Next ${format(startOf(request), 'EEE')}`, tone: 'soon' as const }
  if (days < 14) return { text: `In ${days} days`, tone: 'later' as const }
  return { text: `In ${Math.round(days / 7)} weeks`, tone: 'later' as const }
}

const TYPE_TONES = ['bg-primary/10 text-primary', 'bg-success/10 text-success-text', 'bg-warning/15 text-warning-text', 'bg-info/10 text-info-text']
const typeTone = (name: string) => {
  const lower = name.toLowerCase()
  if (lower.includes('casual')) return TYPE_TONES[0]
  if (lower.includes('sick') || lower.includes('medical')) return TYPE_TONES[1]
  if (lower.includes('earned') || lower.includes('annual') || lower.includes('privilege')) return TYPE_TONES[2]
  return TYPE_TONES[3]
}
/**"Earned Leave" reads as"Earned"; the word Leave is implied on this page. */
const shortType = (name: string) => name.replace(/\s+leave$/i, '')

const seedFor = (id: string) => [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0)

const PersonAvatar = ({ employee, size = 'sm' }: { employee: Employee; size?: 'xs' | 'sm' | 'md' | 'lg' }) => (
  <Avatar name={nameOf(employee)} src={employeePhotoSrc(employee.id, employee.profilePhotoUrl)} seed={seedFor(employee.id)} size={size} />
)

const PendingApprovals = () => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const canReadAll = hasPermission('leave-requests:read')
  const canReadPeople = hasPermission('employees:read')
  const canReadBalances = hasPermission('leave-balances:read')

  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [checked, setChecked] = useState<Set<string>>(new Set())
  const [comments, setComments] = useState<Record<string, string>>({})
  const [typeFilter, setTypeFilter] = useState('')
  const [teamFilter, setTeamFilter] = useState('')
  const [shown, setShown] = useState(PAGE)
  const [decided, setDecided] = useState<Record<string, 'approve' | 'reject' | 'send-back'>>({})

  const { data, isLoading, error } = useQuery({
    queryKey: ['leave-requests-pending'],
    queryFn: async () => (await api.get<PendingRequest[]>('/leave-requests/pending-approvals')).data,
  })
  // Everything decided or planned, for the figures, overlaps and"who else is away".
  const all = useQuery({
    queryKey: ['leave-requests-all', 'board'],
    queryFn: async () => (await api.get<LeaveRequest[]>('/leave-requests', { params: { limit: 500 } })).data,
    enabled: canReadAll,
  })
  const directory = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
    enabled: canReadPeople,
  })

  const today = useMemo(() => new Date(new Date().setHours(0, 0, 0, 0)), [])

  const pending = useMemo(() => [...(data ?? [])].sort((a, b) => dayKey(a.startDate).localeCompare(dayKey(b.startDate)) || a.appliedAt.localeCompare(b.appliedAt)), [data])

  // Pending and approved leave of everyone, one entry per request, for overlap checks.
  const planned = useMemo(() => {
    const byId = new Map<string, LeaveRequest>()
    for (const request of [...(all.data ?? []), ...pending]) {
      if (request.status === 'PENDING' || request.status === 'APPROVED') byId.set(request.id, request)
    }
    return [...byId.values()]
  }, [all.data, pending])

  const clashesWith = (request: LeaveRequest) =>
    planned.filter(
      (other) =>
        other.id !== request.id &&
        other.employeeId !== request.employeeId &&
        Boolean(request.employee.departmentId) &&
        other.employee.departmentId === request.employee.departmentId &&
        overlaps(request, other),
    )

  const typeOptions = [...new Set(pending.map((request) => request.leaveType.name))]
  const teamOptions = [...new Map(pending.filter((request) => request.employee.department).map((request) => [request.employee.departmentId, request.employee.department!.name])).entries()]
  const visible = pending.filter((request) => (!typeFilter || request.leaveType.name === typeFilter) && (!teamFilter || request.employee.departmentId === teamFilter))
  const page = visible.slice(0, shown)
  const selected = visible.find((request) => request.id === selectedId) ?? visible[0] ?? null

  // Keep a valid request in the detail pane as the list changes.
  useEffect(() => {
    if (selected && selected.id !== selectedId) setSelectedId(selected.id)
  }, [selected, selectedId])

  const decide = useMutation({
    mutationFn: async ({ id, action }: { id: string; action: 'approve' | 'reject' | 'send-back' }) =>
      api.post(`/leave-requests/${id}/${action}`, { comments: comments[id] || undefined }),
    onSuccess: (_data, { id, action }) => {
      setDecided((previous) => ({ ...previous, [id]: action }))
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      queryClient.invalidateQueries({ queryKey: ['leave-requests-all'] })
      setChecked((previous) => {
        const next = new Set(previous)
        next.delete(id)
        return next
      })
      // Move on to the next request in the list.
      const index = visible.findIndex((request) => request.id === id)
      setSelectedId(visible[index + 1]?.id ?? visible[index - 1]?.id ?? null)
      toast.success(`Leave request ${action === 'approve' ? 'approved' : action === 'reject' ? 'rejected' : 'sent back'}`)
    },
    onError: (err) => toastApiError(err, 'Could not update leave request.'),
  })

  const approveSelected = useMutation({
    mutationFn: async (ids: string[]) => {
      for (const id of ids) await api.post(`/leave-requests/${id}/approve`, {})
    },
    onSuccess: (_data, ids) => {
      setChecked(new Set())
      toast.success(`${ids.length} leave request${ids.length === 1 ? '' : 's'} approved`)
    },
    onError: (err) => toastApiError(err, 'Could not approve every selected request.'),
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['leave-requests-pending'] })
      queryClient.invalidateQueries({ queryKey: ['leave-requests-all'] })
    },
  })

  const balances = useQuery({
    queryKey: ['leave-balances', selected?.employeeId],
    queryFn: async () => (await api.get<LeaveBalance[]>(`/employees/${selected!.employeeId}/leave-balances`)).data,
    enabled: canReadBalances && Boolean(selected),
  })

  // ---- Figures strip
  const oldestDays = pending.length ? Math.max(...pending.map((request) => differenceInCalendarDays(today, parseISO(dayKey(request.appliedAt))))) : 0
  const soon = pending.filter((request) => {
    const days = differenceInCalendarDays(startOf(request), today)
    return days >= 0 && days <= 7
  })
  const clashPairs = new Map<string, { a: LeaveRequest; b: LeaveRequest }>()
  for (const request of pending) {
    for (const other of clashesWith(request)) {
      clashPairs.set([request.id, other.id].sort().join('|'), { a: request, b: other })
    }
  }
  const firstClash = [...clashPairs.values()][0]
  const thisMonth = format(today, 'yyyy-MM')
  const decidedAt = (request: LeaveRequest) => request.approvals.map((approval) => approval.actionedAt).filter(Boolean).sort().at(-1) ?? null
  const decidedThisMonth = (all.data ?? []).filter((request) => request.status !== 'PENDING' && decidedAt(request)?.startsWith(thisMonth))
  const approvedCount = decidedThisMonth.filter((request) => request.status === 'APPROVED').length
  const rejectedCount = decidedThisMonth.filter((request) => request.status === 'REJECTED').length
  const replyDays = decidedThisMonth.map((request) => (new Date(decidedAt(request)!).getTime() - new Date(request.appliedAt).getTime()) / 86_400_000)
  const avgReply = replyDays.length ? Math.round((replyDays.reduce((sum, value) => sum + value, 0) / replyDays.length) * 10) / 10 : null

  const stats: StatItem[] = [
    {
      label: 'Pending',
      value: pending.length,
      chip: pending.length ? { text: `oldest ${oldestDays} ${oldestDays === 1 ? 'day' : 'days'}`, tone: 'neutral' } : undefined,
      note: 'waiting for your decision',
    },
    {
      label: 'Starting soon',
      value: soon.length,
      chip: soon.length ? { text: soonLabel(soon[0], today).text, tone: 'warn' } : undefined,
      note: soon.length ? `${soon.slice(0, 2).map((request) => firstNameOf(request.employee)).join(', ')}${soon.length > 2 ? ` +${soon.length - 2}` : ''} · ${rangeLabel(soon[0]).split(' –')[0]}` : 'nothing in the next 7 days',
    },
    {
      label: 'Overlaps',
      value: clashPairs.size,
      chip: firstClash ? { text: rangeLabelOverlap(firstClash.a, firstClash.b), tone: 'warn' } : undefined,
      note: firstClash
        ? `${firstNameOf(firstClash.a.employee)} and ${firstNameOf(firstClash.b.employee)}, ${firstClash.a.employee.department?.name ?? 'same team'}`
        : 'no one in a team is away together',
    },
    {
      label: 'Approved this month',
      value: canReadAll ? approvedCount : '—',
      loading: canReadAll && all.isLoading,
      note: canReadAll ? `${rejectedCount} rejected${avgReply !== null ? ` · avg reply ${avgReply} days` : ''}` : undefined,
    },
  ]

  if (isLoading) {
    return (
      <SkeletonRegion label="Loading approvals" className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
          <SkeletonText lines={6} />
        </div>
        <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5">
          <SkeletonText lines={8} />
        </div>
      </SkeletonRegion>
    )
  }
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
  if (pending.length === 0) {
    return (
      <div className="space-y-5">
        <StatStrip items={stats} />
        <div className="rounded-surface border border-dashed border-border-base bg-surface-container-lowest">
          <EmptyState icon={CheckCircle2} message="You're all caught up." hint="Leave requests from your team appear here for your decision." />
        </div>
      </div>
    )
  }

  const allChecked = page.length > 0 && page.every((request) => checked.has(request.id))
  const toggleAll = () => setChecked(allChecked ? new Set() : new Set(page.map((request) => request.id)))

  const selectedBalance = selected ? balances.data?.find((balance) => balance.leaveTypeId === selected.leaveTypeId && balance.year === startOf(selected).getFullYear()) ?? balances.data?.find((balance) => balance.leaveTypeId === selected.leaveTypeId) : undefined
  const clashes = selected ? clashesWith(selected) : []
  const teamSize = selected?.employee.departmentId ? (directory.data ?? []).filter((person) => person.departmentId === selected.employee.departmentId && person.employmentStatus === 'ACTIVE').length : 0

  return (
    <div className="space-y-5">
      <StatStrip items={stats} />

      <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <section aria-label="Pending requests" className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-base bg-page/60 px-4 py-3">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-medium text-on-surface">
              <input type="checkbox" checked={allChecked} onChange={toggleAll} className="h-4 w-4 accent-accent" />
              {checked.size > 0 ? `${checked.size} selected` : 'Select all'}
            </label>
            {checked.size > 0 ? (
              <button
                type="button"
                disabled={approveSelected.isPending}
                onClick={() => approveSelected.mutate([...checked])}
                className="flex h-8 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60"
              >
                <Check size={14} strokeWidth={2.5} />
                {approveSelected.isPending ? 'Approving…' : `Approve ${checked.size}`}
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <select
                  value={typeFilter}
                  onChange={(event) => {
                    setTypeFilter(event.target.value)
                    setShown(PAGE)
                  }}
                  aria-label="Leave type"
                  className="h-8 rounded-control border border-border-base bg-surface-container-lowest px-2.5 text-xs font-medium text-on-surface"
                >
                  <option value="">Leave type</option>
                  {typeOptions.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {teamOptions.length > 0 && (
                  <select
                    value={teamFilter}
                    onChange={(event) => {
                      setTeamFilter(event.target.value)
                      setShown(PAGE)
                    }}
                    aria-label="Team"
                    className="h-8 rounded-control border border-border-base bg-surface-container-lowest px-2.5 text-xs font-medium text-on-surface"
                  >
                    <option value="">Team</option>
                    {teamOptions.map(([id, name]) => (
                      <option key={id} value={id ?? ''}>
                        {name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            )}
          </div>

          {visible.length === 0 ? (
            <p className="px-4 py-10 text-center text-sm text-on-surface-variant">No pending requests match these filters.</p>
          ) : (
            <ul className="divide-y divide-border-base">
              <AnimatePresence initial={false} mode="popLayout">
              {page.map((request) => {
                const soonInfo = soonLabel(request, today)
                const isSelected = request.id === selected?.id
                const clash = clashesWith(request).length > 0
                return (
                  <m.li
                    key={request.id}
                    layout
                    variants={listItem}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className={`flex items-start gap-3 overflow-hidden border-l-[3px] px-4 py-3.5 transition-colors duration-200 ${
                      decided[request.id] === 'approve'
                        ? 'border-success bg-success-bg'
                        : decided[request.id]
                          ? 'border-danger bg-danger-bg'
                          : isSelected
                            ? 'border-accent bg-accent-tint-2'
                            : 'border-transparent hover:bg-page/60'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked.has(request.id)}
                      onChange={() =>
                        setChecked((previous) => {
                          const next = new Set(previous)
                          if (!next.delete(request.id)) next.add(request.id)
                          return next
                        })
                      }
                      aria-label={`Select ${nameOf(request.employee)}`}
                      className="mt-3 h-4 w-4 shrink-0 accent-accent"
                    />
                    <button type="button" onClick={() => setSelectedId(request.id)} aria-current={isSelected} className="flex min-w-0 flex-1 items-start gap-3 text-left">
                      <PersonAvatar employee={request.employee} />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="truncate text-sm font-semibold text-on-surface">{nameOf(request.employee)}</span>
                          <span className={`shrink-0 text-xs font-semibold ${soonInfo.tone === 'later' ? 'text-on-surface-variant' : soonInfo.tone === 'late' ? 'text-danger-text' : 'text-warning-text'}`}>{soonInfo.text}</span>
                        </span>
                        <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-on-surface-variant">
                          <span className={`rounded-full px-2 py-0.5 font-semibold ${typeTone(request.leaveType.name)}`}>{shortType(request.leaveType.name)}</span>
                          <span>
                            {rangeLabel(request)}
                            {request.isHalfDay && request.halfDayType ? ` · ${request.halfDayType.toLowerCase().replace('_', '')}` : ''}
                            {' · '}
                            <span className="font-semibold text-on-surface">{durationLabel(request)}</span>
                          </span>
                        </span>
                        {(request.reason || clash) && (
                          <span className="mt-1 flex flex-wrap items-center gap-2 text-xs text-on-surface-variant">
                            {request.reason && <span className="truncate italic">“{request.reason}”</span>}
                            {clash && <span className="rounded-full bg-warning/15 px-2 py-0.5 font-semibold not-italic text-warning-text">Overlap</span>}
                          </span>
                        )}
                      </span>
                    </button>
                  </m.li>
                )
              })}
              </AnimatePresence>
            </ul>
          )}

          <div className="border-t border-border-base px-4 py-3 text-xs text-on-surface-variant">
            Showing {page.length} of {visible.length}
            {visible.length > page.length && (
              <>
                {' · '}
                <button type="button" onClick={() => setShown((count) => count + PAGE)} className="font-semibold text-accent hover:underline">
                  Load more
                </button>
              </>
            )}
          </div>
        </section>

        {selected && (
          <section aria-label="Request details" className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm sm:p-6">
            <div className="flex items-start gap-3.5">
              <PersonAvatar employee={selected.employee} size="lg" />
              <div className="min-w-0 flex-1">
                <h2 className="text-lg font-semibold text-on-surface">{nameOf(selected.employee)}</h2>
                <p className="text-sm text-on-surface-variant">
                  {[selected.employee.employeeCode, selected.employee.designation?.name, `requested ${formatDate(selected.appliedAt).replace(/ \d{4}$/, '')}`].filter(Boolean).join(' · ')}
                </p>
              </div>
              {canReadPeople && (
                <Link to={`/employees/${selected.employeeId}`} className="shrink-0 text-sm font-semibold text-accent hover:underline">
                  View profile →
                </Link>
              )}
            </div>

            <dl className="mt-5 grid grid-cols-1 overflow-hidden rounded-surface border border-border-base sm:grid-cols-3 sm:divide-x sm:divide-border-base">
              <div className="px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Leave</dt>
                <dd className="mt-1 text-sm font-semibold text-on-surface">{selected.leaveType.name}</dd>
                <dd className="text-xs text-on-surface-variant">{Number(selected.durationDays)} {Number(selected.durationDays) === 1 ? 'day' : 'days'}</dd>
              </div>
              <div className="px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Dates</dt>
                <dd className="mt-1 text-sm font-semibold text-on-surface">{rangeLabel(selected)}</dd>
                <dd className="text-xs text-on-surface-variant">
                  {dayKey(selected.startDate) === dayKey(selected.endDate)
                    ? `${format(startOf(selected), 'EEEE')}${selected.isHalfDay ? ', half day' : ''}`
                    : `${format(startOf(selected), 'EEE')} – ${format(endOf(selected), 'EEE')}, ${Number(selected.durationDays)} working days`}
                </dd>
              </div>
              <div className="px-4 py-3">
                <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Balance after</dt>
                <dd className="mt-1 text-sm font-semibold text-on-surface">
                  {selectedBalance ? `${Number(selectedBalance.remainingDays)} of ${Number(selectedBalance.allocatedDays) + Number(selectedBalance.carriedForwardDays)}` : '—'}
                </dd>
                <dd className="text-xs text-on-surface-variant">{selected.leaveType.name} left</dd>
              </div>
            </dl>

            <div className="mt-5">
              <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Reason</h3>
              <p className="mt-1.5 rounded-control bg-page px-4 py-3 text-sm text-on-surface">{selected.reason || <span className="text-on-surface-variant">No reason given.</span>}</p>
            </div>

            {selected.employee.department && (
              <div className="mt-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">Who else is away · {selected.employee.department.name}</h3>
                  {clashes.length > 0 && (
                    <span className="text-xs font-semibold text-warning-text">
                      {clashDays(selected, clashes)} {clashDays(selected, clashes) === 1 ? 'day' : 'days'} overlap with {clashes.slice(0, 2).map((other) => firstNameOf(other.employee)).join(' and')}
                    </span>
                  )}
                </div>
                <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
                  {eachDayOfInterval({ start: startOf(selected), end: endOf(selected) })
                    .slice(0, 10)
                    .map((day) => {
                      const key = format(day, 'yyyy-MM-dd')
                      const others = clashes.filter((other) => dayKey(other.startDate) <= key && key <= dayKey(other.endDate))
                      const away = [selected, ...others]
                      return (
                        <li key={key} className={`min-w-[88px] flex-1 rounded-control border px-3 py-2 ${others.length ? 'border-warning-dot/40 bg-warning-bg' : 'border-border-base'}`}>
                          <p className="text-xs font-medium text-on-surface">{format(day, 'EEE d')}</p>
                          <div className="mt-1.5 flex -space-x-1.5">
                            {away.slice(0, 3).map((request) => (
                              <PersonAvatar key={request.id} employee={request.employee} size="xs" />
                            ))}
                          </div>
                          <p className="mt-1.5 text-[11px] text-on-surface-variant">
                            {away.length}
                            {teamSize ? ` of ${teamSize}` : ''} away
                          </p>
                        </li>
                      )
                    })}
                </ul>
              </div>
            )}

            <div className="mt-5 border-t border-border-base pt-5">
              <label htmlFor="leave-decision-comment" className="text-sm font-semibold text-on-surface">
                Comment <span className="font-normal text-on-surface-variant">· optional, shown to {firstNameOf(selected.employee)}</span>
              </label>
              <textarea
                id="leave-decision-comment"
                rows={2}
                value={comments[selected.id] ?? ''}
                onChange={(event) => setComments((previous) => ({ ...previous, [selected.id]: event.target.value }))}
                placeholder="Enjoy your break, or ask for a handover first"
                className="mt-2 w-full resize-y rounded-control border border-border-base bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: selected.id, action: 'approve' })}
                  className="flex h-11 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition hover:bg-accent-hover disabled:opacity-60"
                >
                  <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                  Approve
                </button>
                <button
                  type="button"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: selected.id, action: 'reject' })}
                  className="h-11 rounded-full border border-danger-text/40 px-5 text-sm font-semibold text-danger-text transition hover:bg-danger-text/10 disabled:opacity-60"
                >
                  Reject
                </button>
                <button
                  type="button"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate({ id: selected.id, action: 'send-back' })}
                  className="h-11 rounded-full px-4 text-sm font-semibold text-on-surface-variant transition hover:bg-page hover:text-on-surface disabled:opacity-60"
                >
                  Send back for changes
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  )
}

/**"8–10 Dec": the days two requests have in common. */
function rangeLabelOverlap(a: LeaveRequest, b: LeaveRequest) {
  const start = dayKey(a.startDate) > dayKey(b.startDate) ? dayKey(a.startDate) : dayKey(b.startDate)
  const end = dayKey(a.endDate) < dayKey(b.endDate) ? dayKey(a.endDate) : dayKey(b.endDate)
  const from = parseISO(start)
  const to = parseISO(end)
  if (start === end) return format(from, 'd MMM')
  return format(from, 'MMM') === format(to, 'MMM') ? `${format(from, 'd')}–${format(to, 'd MMM')}` : `${format(from, 'd MMM')}–${format(to, 'd MMM')}`
}

/** Number of days of`request` on which at least one of`others` is also away. */
function clashDays(request: LeaveRequest, others: LeaveRequest[]) {
  return eachDayOfInterval({ start: startOf(request), end: endOf(request) }).filter((day) => {
    const key = format(day, 'yyyy-MM-dd')
    return others.some((other) => dayKey(other.startDate) <= key && key <= dayKey(other.endDate))
  }).length
}

export default PendingApprovals
