import { useQuery } from '@tanstack/react-query'
import { Check, Copy, Mail, Phone, UserRound } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import type { Employee, LeaveBalance } from '@/shared/types/api'
import type { Checklist } from '@/features/onboarding/components/ChecklistCard'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const cardClass = 'rounded-[20px] border border-border-soft bg-surface-container-lowest p-5'

const personName = (person: Pick<Employee, 'displayName' | 'firstName' | 'lastName'>) =>
  person.displayName || [person.firstName, person.lastName].filter(Boolean).join(' ')

const ContactRow = ({
  icon: Icon,
  label,
  children,
  action,
}: {
  icon: typeof Mail
  label: string
  children: ReactNode
  action?: ReactNode
}) => (
  <div className="flex items-center gap-3">
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] bg-page text-ink-3">
      <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
    </span>
    <div className="min-w-0 flex-1">
      <p className="text-[11px] font-semibold uppercase tracking-[0.07em] text-ink-muted">{label}</p>
      <div className="break-words text-sm font-semibold text-on-surface">{children}</div>
    </div>
    {action}
  </div>
)

const actionLink = 'shrink-0 text-sm font-semibold text-sidebar-accent hover:underline'

/** Work email, phone and who this person reports to. */
export const ContactCard = ({
  employee,
  phone,
  onAddPhone,
  onAssignManager,
}: {
  employee: Employee
  /** From personal info; null when the viewer can read it but none is saved, undefined when they can't read it. */
  phone: string | null | undefined
  onAddPhone?: () => void
  onAssignManager?: () => void
}) => {
  const [copied, setCopied] = useState(false)
  const manager = employee.reportingManager

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(employee.user.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error('Could not copy the email.')
    }
  }

  return (
    <section className={cardClass}>
      <h3 className="mb-4 text-base font-semibold text-on-surface">Contact</h3>
      <div className="space-y-4">
        <ContactRow
          icon={Mail}
          label="Work email"
          action={
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-ink-3 hover:bg-page"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
            </button>
          }
        >
          <a href={`mailto:${employee.user.email}`} className="hover:text-sidebar-accent hover:underline">
            {employee.user.email}
          </a>
        </ContactRow>
        {phone !== undefined && (
          <ContactRow
            icon={Phone}
            label="Phone"
            action={
              !phone && onAddPhone ? (
                <button type="button" onClick={onAddPhone} className={actionLink}>
                  Add
                </button>
              ) : undefined
            }
          >
            {phone ? (
              <a href={`tel:${phone}`} className="hover:text-sidebar-accent hover:underline">
                {phone}
              </a>
            ) : (
              <span className="font-medium text-ink-muted">Not added</span>
            )}
          </ContactRow>
        )}
        <ContactRow
          icon={UserRound}
          label="Reports to"
          action={
            !manager && onAssignManager ? (
              <button type="button" onClick={onAssignManager} className={actionLink}>
                Assign
              </button>
            ) : undefined
          }
        >
          {manager ? (
            <Link to={`/employees/${manager.id}`} className="hover:text-sidebar-accent hover:underline">
              {personName(manager)}
            </Link>
          ) : (
            <span className="font-medium text-ink-muted">Not assigned</span>
          )}
        </ContactRow>
      </div>
    </section>
  )
}

/** Onboarding progress with the steps listed; shown only when a checklist exists. */
export const OnboardingCard = ({ employeeId, onOpen }: { employeeId: string; onOpen?: () => void }) => {
  const { hasPermission } = useAuth()
  const { data } = useQuery({
    queryKey: ['checklist', employeeId, 'ONBOARDING'],
    queryFn: async () => (await api.get<Checklist | null>(`/employees/${employeeId}/checklists/ONBOARDING`)).data,
    enabled: hasPermission('checklists:read'),
  })
  if (!data) return null

  return (
    <section className="rounded-[20px] bg-sidebar-active p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold text-on-surface">Onboarding</h3>
        <span className="text-sm font-semibold text-sidebar-accent">
          {data.progress.done} of {data.progress.total} done
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full rounded-full bg-surface-container-lowest/70" aria-hidden="true">
        <GrowBar className="h-full rounded-full bg-accent" style={{ width: `${data.progress.percent}%` }} />
      </div>
      <ul className="mt-4 space-y-2">
        {data.items.map((item) => {
          const done = item.status === 'DONE'
          return (
            <li
              key={item.id}
              className="flex items-center gap-3 rounded-[12px] bg-surface-container-lowest px-3 py-2.5 text-sm text-on-surface"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                  done ? 'border-success bg-success text-on-accent' : 'border-border-base'
                }`}
                aria-hidden="true"
              >
                {done && <Check size={12} strokeWidth={3} />}
              </span>
              <span
                className={`min-w-0 flex-1 truncate ${item.status === 'SKIPPED' ? 'text-ink-muted line-through' : ''}`}
              >
                {item.title}
              </span>
              <span className="sr-only">{done ? 'Done' : 'Not done'}</span>
              {!done && onOpen && (
                <button
                  type="button"
                  onClick={onOpen}
                  className="shrink-0 text-xs font-semibold text-sidebar-accent hover:underline"
                >
                  Start
                </button>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** This year's leave balances as one bar per leave type. */
export const LeaveBalanceCard = ({ employeeId }: { employeeId: string }) => {
  const { hasPermission } = useAuth()
  const year = new Date().getFullYear()
  const { data } = useQuery({
    queryKey: ['leave-balances', employeeId],
    queryFn: async () => (await api.get<LeaveBalance[]>(`/employees/${employeeId}/leave-balances`)).data,
    enabled: hasPermission('leave-balances:read'),
  })
  const balances = (data ?? []).filter((balance) => balance.year === year)
  if (balances.length === 0) return null

  return (
    <section className={cardClass}>
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold text-on-surface">Leave balance</h3>
        <span className="text-xs text-ink-muted">{year}</span>
      </div>
      <ul className="mt-4 space-y-4">
        {balances.map((balance, index) => {
          const total = balance.allocatedDays + balance.carriedForwardDays
          const percent = total > 0 ? Math.max(0, Math.min(100, (balance.remainingDays / total) * 100)) : 0
          return (
            <li key={balance.id}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="font-semibold text-on-surface">{balance.leaveType.name}</span>
                <span className="tabular-nums text-on-surface">
                  <strong className="font-semibold">{balance.remainingDays}</strong>{' '}
                  <span className="text-ink-muted">of {total} left</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 w-full rounded-full bg-surface-container" aria-hidden="true">
                <GrowBar
                  className={`h-full rounded-full ${index % 2 === 0 ? 'bg-accent' : 'bg-success'}`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
