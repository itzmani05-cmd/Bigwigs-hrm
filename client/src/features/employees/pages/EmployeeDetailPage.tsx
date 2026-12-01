import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { differenceInMonths, formatDistanceToNowStrict, format } from 'date-fns'
import { ChevronDown, Mail, MoreHorizontal, Pencil, Power } from 'lucide-react'
import { Suspense, useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BankDetailsSection from '@/features/employees/components/BankDetailsSection'
import EmergencyContactsSection from '@/features/employees/components/EmergencyContactsSection'
import PersonalInfoSection from '@/features/employees/components/PersonalInfoSection'
import SetupStepsCard from '@/features/employees/components/SetupStepsCard'
import RequirePermission from '@/features/layout/components/RequirePermission'
import EmployeeOverview from '@/features/employees/components/EmployeeOverview'
import { ContactCard, LeaveBalanceCard, OnboardingCard } from '@/features/employees/components/EmployeeSideCards'
import ProfilePhotoEditor from '@/features/employees/components/ProfilePhotoEditor'
import { ErrorState } from '@/shared/components/ui/States'
import { CardSkeleton, DetailPageSkeleton } from '@/shared/components/ui/Skeleton'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import { fetchAttendanceForMonth, todayKeyInCompanyZone } from '@/features/attendance/api/attendanceQueries'
import type { Employee, PersonalInfo } from '@/shared/types/api'
import { formatDate, formatEnum } from '@/shared/utils/format'
import { useConfirm } from '@/shared/context/confirmContext'
import { lazyPage } from '@/shared/utils/lazyPage'
import { timeOf } from '@/features/companySetup/utils/shiftTime'

// Tabs other than the landing ones, and the edit modal, load on demand.
const TeamSection = lazyPage(() => import('@/features/employees/components/TeamSection'))
const ProjectsSection = lazyPage(() => import('@/features/employees/components/ProjectsSection'))
const LeaveBalancesSection = lazyPage(() => import('@/features/employees/components/LeaveBalancesSection'))
const DocumentsSection = lazyPage(() => import('@/features/employees/components/DocumentsSection'))
const OnboardingChecklistSection = lazyPage(() => import('@/features/employees/components/OnboardingChecklistSection'))
const EmployeeAttendanceSection = lazyPage(() => import('@/features/employees/components/EmployeeAttendanceSection'))
const ShiftScheduleSection = lazyPage(() => import('@/features/employees/components/ShiftScheduleSection'))
const EditEmployeeModal = lazyPage(() => import('@/features/employees/components/EditEmployeeModal'))

const employeeName = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const tenure = (joiningDate: string) => {
  const months = Math.max(0, differenceInMonths(new Date(), new Date(joiningDate)))
  if (months < 1) return 'New joiner'
  if (months < 12) return `${months} mo`
  const years = Math.floor(months / 12)
  const rest = months % 12
  return rest ? `${years} yr ${rest} mo` : `${years} yr`
}

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** A cell in the facts strip under the profile header. */
const Fact = ({ label, value, sub }: { label: string; value: string; sub?: string }) => (
  <div className="stat-tile">
    <span className="stat-label">{label}</span>
    <span className="truncate text-xl font-semibold leading-tight tracking-[-0.01em] text-on-surface">{value}</span>
    {sub && <span className="stat-note">{sub}</span>}
  </div>
)

const pill = 'whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold'

const TABS = [
  'Overview',
  'Attendance',
  'Leave',
  'Shifts',
  'Documents',
  'Profile',
  'Team',
  'Projects',
  'Onboarding',
] as const
type Tab = (typeof TABS)[number]
/** How many tabs sit in the bar; the rest go under"More". */
const INLINE_TABS = 5

/** A small popover menu that closes on outside click or Esc. */
const usePopover = () => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onPointerDown = (event: MouseEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('mousedown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])
  return { open, setOpen, ref }
}

const popoverClass =
  'absolute z-20 mt-2 min-w-[180px] rounded-[14px] border border-border-soft bg-surface-container-lowest p-1.5 shadow-[0_8px_24px_rgba(20,22,26,0.10)]'
const popoverRow =
  'flex h-10 w-full items-center gap-2.5 rounded-[10px] px-2.5 text-left text-sm font-medium hover:bg-page'

/** Ways to start a message to someone. */
const emailLinks = (address: string) => {
  const to = encodeURIComponent(address)
  return [
    { label: 'Open in Gmail', href: `https://mail.google.com/mail/?view=cm&fs=1&to=${to}`, newTab: true },
    { label: 'Open in Outlook', href: `https://outlook.office.com/mail/deeplink/compose?to=${to}`, newTab: true },
    { label: 'Open mail app', href: `mailto:${address}`, newTab: false },
  ]
}

const EmployeeDetailContent = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission, profile } = useAuth()
  const [tab, setTab] = useState<Tab>('Overview')
  const [editing, setEditing] = useState(false)
  const more = usePopover()
  const actions = usePopover()
  const email = usePopover()

  const {
    data: employee,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: async () => {
      const { data } = await api.get<Employee>(`/employees/${employeeId}`)
      return data
    },
  })

  const canPersonalInfo = hasPermission('employee-personal-info:read')
  const { data: personalInfo } = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
    enabled: canPersonalInfo,
  })

  // This month's attendance (shared with the Overview tab) tells the header whether they have checked in today.
  const canAttendance = hasPermission('attendance:read-all')
  const { data: monthRecords } = useQuery({
    queryKey: ['attendance', 'month', employeeId, format(new Date(), 'yyyy-MM'), 'overview'],
    queryFn: () => fetchAttendanceForMonth(employeeId, new Date()),
    enabled: canAttendance,
  })

  const statusMutation = useMutation({
    mutationFn: (activate: boolean) =>
      api.patch<Employee>(`/employees/${employeeId}/${activate ? 'activate' : 'deactivate'}`),
    onSuccess: (res, activate) => {
      queryClient.setQueryData(['employee', employeeId], res.data)
      toast.success(activate ? 'Employee activated' : 'Employee deactivated')
    },
    onError: (error) => toastApiError(error, 'Could not update employee status.'),
  })

  if (isLoading) return <DetailPageSkeleton label="Loading employee" />
  if (error || !employee) return <ErrorState message={getApiErrorMessage(error, 'Could not load this employee.')} />

  const isActive = employee.employmentStatus === 'ACTIVE'
  const name = employeeName(employee)
  const roleNames = employee.user.userRoles?.map((grant) => grant.role.name) ?? []
  const shift = employee.shift
  const todayRecord = (monthRecords ?? []).find(
    (record) => record.attendanceDate.slice(0, 10) === todayKeyInCompanyZone(),
  )
  const checkedInAt = todayRecord?.checkInAt ? format(new Date(todayRecord.checkInAt), 'HH:mm') : null
  const isNewJoiner = differenceInMonths(new Date(), new Date(employee.joiningDate)) < 1
  const visibleTabs = TABS.filter(
    (item) =>
      (item !== 'Profile' ||
        hasPermission('employee-personal-info:read') ||
        hasPermission('employee-emergency-contacts:read') ||
        hasPermission('employee-bank-details:read')) &&
      (item !== 'Attendance' || hasPermission('attendance:read-all') || employeeId === profile?.employeeId) &&
      (item !== 'Shifts' || hasPermission('shifts:read')) &&
      (item !== 'Leave' || hasPermission('leave-balances:read')) &&
      (item !== 'Documents' || hasPermission('employee-documents:read')) &&
      (item !== 'Onboarding' || hasPermission('checklists:read')),
  )
  const inlineTabs = visibleTabs.slice(0, INLINE_TABS)
  const moreTabs = visibleTabs.slice(INLINE_TABS)
  const canEdit = hasPermission('employees:update')
  const canToggle = hasPermission(isActive ? 'employees:deactivate' : 'employees:activate')

  const copyEmail = async () => {
    email.setOpen(false)
    try {
      await navigator.clipboard.writeText(employee.user.email)
      toast.success('Email address copied')
    } catch {
      toast.error(`Could not copy. The address is ${employee.user.email}`)
    }
  }

  const toggleStatus = async () => {
    actions.setOpen(false)
    // Deactivating blocks the person's login, so confirm first.
    if (
      isActive &&
      !(await confirm({
        title: `Deactivate ${name}?`,
        message: 'They will no longer be able to log in.',
        confirmLabel: 'Deactivate',
      }))
    )
      return
    statusMutation.mutate(!isActive)
  }

  const tabButton = (active: boolean) =>
    `ui-segment ${active ? 'is-active' : ''} flex h-9 items-center gap-2 whitespace-nowrap rounded-[10px] px-4 text-sm font-semibold transition-colors duration-150 ${
      active
        ? 'bg-surface-container-lowest text-on-surface shadow-[0_1px_2px_rgba(20,22,26,0.06)]'
        : 'text-on-surface-variant hover:text-on-surface'
    }`

  return (
    <div className="space-y-6">
      <section>
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="flex min-w-0 flex-col items-center gap-4 text-center md:flex-row md:items-center md:text-left">
            <ProfilePhotoEditor employee={employee} initials={initialsOf(name)} size="md">
              {isActive && (
                <span
                  className={`absolute left-0 top-0 h-4 w-4 rounded-full border-2 border-surface-container-lowest ${checkedInAt ? 'bg-success' : 'bg-outline'}`}
                  title={checkedInAt ? `Checked in today ${checkedInAt}` : 'Active'}
                />
              )}
            </ProfilePhotoEditor>
            <div className="min-w-0">
              <h1 className="text-[28px] font-medium leading-[1.1] tracking-[-0.025em] text-on-surface sm:text-[36px]">
                {name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="text-sm text-ink-3">
                  {[
                    employee.employeeCode,
                    [employee.designation?.name, employee.department?.name].filter(Boolean).join(' · ') ||
                      'No designation',
                    checkedInAt && `Checked in today ${checkedInAt}`,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </span>
                <span
                  className={`${pill} ${isActive ? 'bg-success/10 text-success-text' : 'bg-surface-container text-on-surface-variant'}`}
                >
                  {isActive ? 'Active' : formatEnum(employee.employmentStatus)}
                </span>
                {roleNames.map((role) => (
                  <span key={role} className={`${pill} bg-sidebar-active text-sidebar-accent`}>
                    {role}
                  </span>
                ))}
                {employee.employmentType && (
                  <span className={`${pill} bg-surface-container text-on-surface-variant`}>
                    {formatEnum(employee.employmentType)}
                  </span>
                )}
                {isNewJoiner && <span className={`${pill} bg-warning/10 text-warning-text`}>New joiner</span>}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center justify-center gap-2 md:justify-end">
            {/* A bare mailto link does nothing on a computer with no mail app, so web mail and copy are offered too. */}
            <div ref={email.ref} className="relative">
              <button
                type="button"
                onClick={() => email.setOpen((value) => !value)}
                aria-haspopup="menu"
                aria-expanded={email.open}
                className="flex h-10 items-center gap-2 rounded-full border border-border-base bg-header px-4 text-sm font-semibold text-on-surface transition-colors hover:bg-page"
              >
                <Mail size={16} strokeWidth={1.8} />
                Email
                <ChevronDown size={14} />
              </button>
              {email.open && (
                <div role="menu" className={`${popoverClass} left-0 w-max md:left-auto md:right-0`}>
                  {emailLinks(employee.user.email).map((link) => (
                    <a
                      key={link.label}
                      role="menuitem"
                      href={link.href}
                      target={link.newTab ? '_blank' : undefined}
                      rel={link.newTab ? 'noopener noreferrer' : undefined}
                      onClick={() => email.setOpen(false)}
                      className={`${popoverRow} text-on-surface`}
                    >
                      {link.label}
                    </a>
                  ))}
                  <button type="button" role="menuitem" onClick={copyEmail} className={`${popoverRow} text-on-surface`}>
                    Copy address
                  </button>
                </div>
              )}
            </div>
            {canEdit && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="flex h-10 items-center gap-2 rounded-full bg-accent px-[18px] text-sm font-semibold text-on-accent transition-colors hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-sidebar-active"
              >
                <Pencil size={15} strokeWidth={2} />
                Edit details
              </button>
            )}
            {canToggle && (
              <div ref={actions.ref} className="relative">
                <button
                  type="button"
                  onClick={() => actions.setOpen((value) => !value)}
                  aria-label="More actions"
                  aria-haspopup="menu"
                  aria-expanded={actions.open}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border-base bg-header text-on-surface transition-colors hover:bg-page"
                >
                  <MoreHorizontal size={18} />
                </button>
                {actions.open && (
                  <div role="menu" className={`${popoverClass} right-0`}>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={toggleStatus}
                      disabled={statusMutation.isPending}
                      className={`${popoverRow} disabled:opacity-60 ${isActive ? 'text-danger-text' : 'text-success-text'}`}
                    >
                      <Power size={16} strokeWidth={1.8} />
                      {isActive ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="stat-strip mt-6">
          <div className="stat-strip-grid" style={{ '--cols': 5, '--cols-md': 3 } as React.CSSProperties}>
            <Fact label="Department" value={employee.department?.name ?? '—'} sub={employee.designation?.name} />
            <Fact
              label="Shift"
              value={shift?.name ?? 'No shift'}
              sub={
                shift
                  ? `${timeOf(shift.startTime)} – ${timeOf(shift.endTime)}${shift.isOvernight ? ' · overnight' : ''}`
                  : undefined
              }
            />
            <Fact
              label="Joined"
              value={formatDate(employee.joiningDate)}
              sub={`${formatDistanceToNowStrict(new Date(employee.joiningDate), { addSuffix: true })}`}
            />
            <Fact
              label="Employment"
              value={employee.employmentType ? formatEnum(employee.employmentType) : '—'}
              sub={`Tenure ${tenure(employee.joiningDate)}`}
            />
            <Fact
              label="Role"
              value={roleNames.join(', ') || '—'}
              sub={isActive ? 'Account active' : 'Account inactive'}
            />
          </div>
        </div>
      </section>

      <div role="tablist" className="ui-tabs inline-flex max-w-full flex-wrap gap-1 rounded-[14px] bg-page p-1">
        {inlineTabs.map((item) => (
          <button
            key={item}
            type="button"
            role="tab"
            aria-selected={tab === item}
            onClick={() => setTab(item)}
            className={tabButton(tab === item)}
          >
            {item}
          </button>
        ))}
        {moreTabs.length > 0 && (
          <div ref={more.ref} className="relative">
            <button
              type="button"
              onClick={() => more.setOpen((value) => !value)}
              aria-haspopup="menu"
              aria-expanded={more.open}
              className={tabButton(moreTabs.includes(tab))}
            >
              {moreTabs.includes(tab) ? tab : 'More'}
              <ChevronDown size={14} className={`transition-transform duration-150 ${more.open ? 'rotate-180' : ''}`} />
            </button>
            {more.open && (
              <div role="menu" className={`${popoverClass} left-0`}>
                {moreTabs.map((item) => (
                  <button
                    key={item}
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setTab(item)
                      more.setOpen(false)
                    }}
                    className={`${popoverRow} ${tab === item ? 'bg-sidebar-active text-sidebar-accent' : 'text-on-surface'}`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      <div className="profile-soft flex flex-col gap-6 xl:flex-row xl:items-start">
        <div className="flex min-w-0 flex-1 flex-col">
          {tab === 'Overview' && (
            <div className="flex flex-col gap-6">
              {/* The same access the API asks for: HR and admins, or your own record. */}
              {(canEdit || employeeId === profile?.employeeId) && (
                <SetupStepsCard employeeId={employeeId} onOpen={setTab} />
              )}
              <EmployeeOverview
                employee={employee}
                onOpenAttendance={visibleTabs.includes('Attendance') ? () => setTab('Attendance') : undefined}
              />
            </div>
          )}
          {tab === 'Profile' && (
            <div className="flex flex-col gap-6">
              <PersonalInfoSection employeeId={employeeId} canEdit={hasPermission('employee-personal-info:update')} />
              <EmergencyContactsSection employeeId={employeeId} />
              {hasPermission('employee-bank-details:read') && (
                <BankDetailsSection employeeId={employeeId} canEdit={employeeId === profile?.employeeId} />
              )}
            </div>
          )}
          <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
            {tab === 'Attendance' && <EmployeeAttendanceSection employeeId={employeeId} />}
            {tab === 'Shifts' && <ShiftScheduleSection employeeId={employeeId} />}
            {tab === 'Team' && <TeamSection employeeId={employeeId} />}
            {tab === 'Projects' && <ProjectsSection employeeId={employeeId} />}
            {tab === 'Leave' && <LeaveBalancesSection employeeId={employeeId} />}
            {tab === 'Documents' && <DocumentsSection employeeId={employeeId} />}
            {tab === 'Onboarding' && <OnboardingChecklistSection employeeId={employeeId} />}
          </Suspense>
        </div>

        {tab !== 'Attendance' && (
          <aside className="flex w-full flex-col gap-5 xl:w-[22rem] xl:shrink-0">
            <ContactCard
              employee={employee}
              phone={canPersonalInfo ? (personalInfo?.phone ?? null) : undefined}
              onAddPhone={visibleTabs.includes('Profile') ? () => setTab('Profile') : undefined}
              onAssignManager={canEdit ? () => setEditing(true) : undefined}
            />
            {tab !== 'Onboarding' && (
              <OnboardingCard
                employeeId={employeeId}
                onOpen={visibleTabs.includes('Onboarding') ? () => setTab('Onboarding') : undefined}
              />
            )}
            {tab !== 'Leave' && <LeaveBalanceCard employeeId={employeeId} />}
          </aside>
        )}
      </div>

      {editing && (
        <Suspense fallback={null}>
          <EditEmployeeModal employee={employee} onClose={() => setEditing(false)} />
        </Suspense>
      )}
    </div>
  )
}

const EmployeeDetailPage = () => {
  const { employeeId } = useParams<{ employeeId: string }>()

  if (!employeeId) return <ErrorState message="No employee selected." />

  return (
    <RequirePermission permission="employees:read">
      <EmployeeDetailContent employeeId={employeeId} />
    </RequirePermission>
  )
}

export default EmployeeDetailPage
