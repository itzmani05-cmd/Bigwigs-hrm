import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import BankDetailsSection from '../../components/employee/BankDetailsSection'
import EmergencyContactsSection from '../../components/employee/EmergencyContactsSection'
import PersonalInfoSection from '../../components/employee/PersonalInfoSection'
import RequirePermission from '../../components/layout/RequirePermission'
import EmployeeOverview from '../../components/employee/EmployeeOverview'
import { PresenceBadge } from '../../components/activity/UserActivityDetail'
import { fetchPresence } from '../../lib/activityApi'
import ProfilePhotoEditor from '../../components/employee/ProfilePhotoEditor'
import { ErrorState } from '../../components/ui/States'
import { CardSkeleton, DetailPageSkeleton } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Employee, PaginatedResult, PersonalInfo } from '../../types/api'
import { formatDate } from '../../lib/format'
import { useConfirm } from '../../context/confirmContext'
import { lazyPage } from '../../lib/lazyPage'
import { Building2, Calendar, Clock, type LucideIcon, Mail, MapPin, Pencil, Phone, Power } from 'lucide-react'

// Tabs other than the landing ones, and the edit modal, load on demand.
const TeamSection = lazyPage(() => import('../../components/employee/TeamSection'))
const LeaveBalancesSection = lazyPage(() => import('../../components/employee/LeaveBalancesSection'))
const DocumentsSection = lazyPage(() => import('../../components/employee/DocumentsSection'))
const OnboardingChecklistSection = lazyPage(() => import('../../components/employee/OnboardingChecklistSection'))
const EditEmployeeModal = lazyPage(() => import('../../components/employee/EditEmployeeModal'))

const employeeName = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const initialsOf = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** One line of contact info: icon, small caption, value (long emails wrap instead of overflowing). */
const InfoRow = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) => (
  <div className="flex items-start gap-3">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
      <Icon size={18} strokeWidth={1.75} />
    </span>
    <div className="min-w-0">
      <p className="text-label-caps text-outline">{label}</p>
      <p className="text-body break-words text-on-surface">{value}</p>
    </div>
  </div>
)

/** A cell in the quick-facts strip under the profile header. */
const Fact = ({ icon: Icon, label, value, sub }: { icon: LucideIcon; label: string; value: string; sub?: string }) => (
  <div className="flex items-start gap-3 p-5">
    <Icon size={24} strokeWidth={1.75} className="mt-1 shrink-0 text-primary" />
    <div className="min-w-0">
      <p className="text-label-caps text-xs text-outline">{label}</p>
      <p className="mt-0.5 truncate text-lg font-semibold text-on-surface">{value}</p>
      {sub && <p className="text-sm text-on-surface-variant">{sub}</p>}
    </div>
  </div>
)

const PersonLink = ({
  person,
  size = 'md',
}: {
  person: { id: string; displayName: string | null; firstName: string; lastName: string | null; designation?: { name: string } | null }
  size?: 'sm' | 'md'
}) => (
  <Link
    to={`/employees/${person.id}`}
    className="flex items-center gap-3 rounded-control border border-border-base p-2.5 transition-colors hover:border-primary/40 hover:bg-primary/5"
  >
    <span
      className={`flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary ${
        size === 'md' ? 'h-10 w-10 text-xs' : 'h-8 w-8 text-[11px]'
      }`}
    >
      {initialsOf(employeeName(person))}
    </span>
    <span className="min-w-0">
      <span className="text-body-semibold block truncate text-on-surface">{employeeName(person)}</span>
      <span className="text-caption block truncate text-outline">{person.designation?.name ?? ''}</span>
    </span>
  </Link>
)

const TABS = ['Overview', 'Profile', 'Team', 'Leave', 'Documents', 'Onboarding'] as const
type Tab = (typeof TABS)[number]

const EmployeeDetailContent = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  const { hasPermission, profile } = useAuth()
  const [tab, setTab] = useState<Tab>('Overview')
  const [editing, setEditing] = useState(false)

  const { data: employee, isLoading, error } = useQuery({
    queryKey: ['employee', employeeId],
    queryFn: async () => {
      const { data } = await api.get<Employee>(`/employees/${employeeId}`)
      return data
    },
  })

  // Presence is visible for yourself, or for everyone with activity:read-all.
  const canSeePresence =
    !!employee && hasPermission('activity:read') && (hasPermission('activity:read-all') || profile?.user.id === employee.userId)
  const { data: presence } = useQuery({
    queryKey: ['presence', 'user', employee?.userId],
    queryFn: () => fetchPresence(employee!.userId),
    enabled: canSeePresence,
    refetchInterval: 60_000,
  })

  const canPersonalInfo = hasPermission('employee-personal-info:read')
  const { data: personalInfo } = useQuery({
    queryKey: ['personal-info', employeeId],
    queryFn: async () => (await api.get<PersonalInfo | null>(`/employees/${employeeId}/personal-info`)).data,
    enabled: canPersonalInfo,
  })

  const canReadEmployees = hasPermission('employees:read')
  const { data: allEmployees } = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
    enabled: canReadEmployees,
  })
  const directReports = (allEmployees ?? []).filter((candidate) => candidate.reportingManagerId === employeeId)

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
  if (error || !employee)
    return <ErrorState message={getApiErrorMessage(error, 'Could not load this employee.')} />

  const isActive = employee.employmentStatus === 'ACTIVE'
  const initials = initialsOf(employeeName(employee))
  const shift = employee.shift
  const visibleTabs = TABS.filter(
    (item) =>
      (item !== 'Profile' ||
        hasPermission('employee-personal-info:read') ||
        hasPermission('employee-emergency-contacts:read') ||
        hasPermission('employee-bank-details:read')) &&
      (item !== 'Leave' || hasPermission('leave-balances:read')) &&
      (item !== 'Documents' || hasPermission('employee-documents:read')) &&
      (item !== 'Onboarding' || hasPermission('checklists:read')),
  )

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <section className="overflow-hidden rounded-surface border border-border-base bg-surface-container-lowest shadow-sm">
        <div className="h-24 bg-gradient-to-r from-primary/20 via-primary/10 to-transparent sm:h-28" />
        <div className="flex flex-col gap-5 px-5 pb-5 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div className="-mt-16 flex flex-col items-center gap-4 text-center md:-mt-14 md:flex-row md:items-end md:text-left">
            <ProfilePhotoEditor employee={employee} initials={initials}>
              <span
                className={`absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-surface ${
                  isActive ? 'bg-success' : 'bg-outline'
                }`}
                title={isActive ? 'Active' : 'Inactive'}
              />
            </ProfilePhotoEditor>
            <div className="min-w-0 md:pb-1">
              <h1 className="text-page-title text-on-surface">{employeeName(employee)}</h1>
              <p className="mb-2 font-medium text-primary">{employee.designation?.name ?? 'No designation'}</p>
              <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                <span className="text-caption rounded-control border border-border-base bg-surface-container-high px-2 py-0.5 text-on-surface-variant">
                  ID: {employee.employeeCode}
                </span>
                <span
                  className={`text-caption rounded-control border px-2 py-0.5 ${
                    isActive ? 'border-success/20 bg-success/10 text-success-text' : 'border-outline/20 bg-outline/10 text-outline'
                  }`}
                >
                  {isActive ? 'Active' : 'Inactive'}
                </span>
                {presence && <PresenceBadge status={presence.status} lastActiveAt={presence.lastActiveAt} />}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 md:justify-end md:pb-1">
            {hasPermission('employees:update') && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="text-body-semibold flex items-center gap-2 rounded-control border border-border-base px-4 py-2 text-primary transition-colors hover:bg-primary/5"
              >
                <Pencil size={14} strokeWidth={1.75} />
                Edit details
              </button>
            )}
            {hasPermission(isActive ? 'employees:deactivate' : 'employees:activate') && (
              <button
                type="button"
                onClick={async () => {
                  // Deactivating blocks the person's login, so confirm first.
                  if (
                    isActive &&
                    !(await confirm({ title: `Deactivate ${employeeName(employee)}?`, message: 'They will no longer be able to log in.', confirmLabel: 'Deactivate' }))
                  )
                    return
                  statusMutation.mutate(!isActive)
                }}
                disabled={statusMutation.isPending}
                className={`text-body-semibold flex items-center gap-2 rounded-control border px-4 py-2 transition-colors disabled:opacity-60 ${
                  isActive
                    ? 'border-danger/40 text-danger-text hover:bg-danger/10'
                    : 'border-success/40 text-success-text hover:bg-success/10'
                }`}
              >
                <Power size={14} strokeWidth={1.75} />
                {isActive ? 'Deactivate' : 'Activate'}
              </button>
            )}
          </div>
        </div>

        {/* Quick facts */}
        <div className="grid grid-cols-1 divide-y divide-border-base border-t border-border-base sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          <Fact icon={Building2} label="DEPARTMENT" value={employee.department?.name ?? '—'} />
          <Fact
            icon={Clock}
            label="SHIFT"
            value={shift?.name ?? 'No shift'}
            sub={shift?.isOvernight ? 'Overnight' : undefined}
          />
          <Fact icon={MapPin} label="WORK LOCATION" value={employee.workLocation ?? '—'} />
          <Fact icon={Calendar} label="JOINED" value={formatDate(employee.joiningDate)} />
        </div>
      </section>

      <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
        {/* Main column: tabs */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Tabs tabs={visibleTabs.map((item) => ({ id: item, label: item }))} value={tab} onChange={setTab} className="mb-6" />

          {tab === 'Overview' && <EmployeeOverview employee={employee} />}
          {tab === 'Profile' && (
            <div className="flex flex-col gap-6">
              <PersonalInfoSection employeeId={employeeId} canEdit={hasPermission('employee-personal-info:update')} />
              <EmergencyContactsSection employeeId={employeeId} />
              {hasPermission('employee-bank-details:read') && (
                <BankDetailsSection employeeId={employeeId} canRequest={employeeId === profile?.employeeId} />
              )}
            </div>
          )}
          <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
            {tab === 'Team' && <TeamSection employeeId={employeeId} />}
            {tab === 'Leave' && <LeaveBalancesSection employeeId={employeeId} />}
            {tab === 'Documents' && <DocumentsSection employeeId={employeeId} />}
            {tab === 'Onboarding' && <OnboardingChecklistSection employeeId={employeeId} />}
          </Suspense>
        </div>

        {/* Side column */}
        <aside className="flex w-full flex-col gap-6 xl:w-[26rem] xl:shrink-0">
          <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
            <h3 className="mb-4 text-section-heading text-on-surface">Contact</h3>
            <div className="space-y-4">
              <InfoRow icon={Mail} label="EMAIL" value={employee.user.email} />
              {canPersonalInfo && personalInfo?.phone && <InfoRow icon={Phone} label="PHONE" value={personalInfo.phone} />}
            </div>
          </div>

          {(employee.reportingManager || directReports.length > 0) && (
            <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
              <h3 className="mb-4 text-section-heading text-on-surface">Hierarchy</h3>
              {employee.reportingManager && (
                <div>
                  <p className="text-label-caps mb-2 text-outline">REPORTS TO</p>
                  <PersonLink person={employee.reportingManager} />
                </div>
              )}
              {directReports.length > 0 && (
                <div className={employee.reportingManager ? 'mt-5' : ''}>
                  <p className="text-label-caps mb-2 text-outline">DIRECT REPORTS ({directReports.length})</p>
                  <div className="max-h-72 space-y-2 overflow-y-auto">
                    {directReports.map((report) => (
                      <PersonLink key={report.id} person={report} size="sm" />
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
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
