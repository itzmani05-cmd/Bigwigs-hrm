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
import { Building2, Calendar, ChevronRight, type LucideIcon, Mail, MapPin, Pencil, Phone, Power } from 'lucide-react'

// Tabs other than the landing ones, and the edit modal, load on demand.
const TeamSection = lazyPage(() => import('../../components/employee/TeamSection'))
const LeaveBalancesSection = lazyPage(() => import('../../components/employee/LeaveBalancesSection'))
const EmployeeScheduleSection = lazyPage(() => import('../../components/employee/EmployeeScheduleSection'))
const DocumentsSection = lazyPage(() => import('../../components/employee/DocumentsSection'))
const OnboardingChecklistSection = lazyPage(() => import('../../components/employee/OnboardingChecklistSection'))
const EditEmployeeModal = lazyPage(() => import('../../components/employee/EditEmployeeModal'))

const employeeName = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const InfoRow = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) => (
  <div className="flex items-start">
    <Icon size={20} strokeWidth={1.75} className="mr-3 mt-0.5 shrink-0 text-outline" />
    <div>
      <p className="text-label-caps mb-0.5 text-outline">{label}</p>
      <p className="text-body text-on-surface">{value}</p>
    </div>
  </div>
)

const TABS = ['Overview', 'Profile', 'Team', 'Leave', 'Upcoming', 'Documents', 'Onboarding'] as const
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
  const initials = employeeName(employee)
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div>
      <nav className="mb-6 flex items-center gap-2 text-caption text-outline">
        <Link to="/employees" className="transition-colors hover:text-primary">
          People
        </Link>
        <ChevronRight size={14} strokeWidth={1.75} />
        <span className="text-body-semibold text-on-surface">{employeeName(employee)}</span>
      </nav>

      <div className="flex flex-col gap-6 xl:flex-row">
        {/* Left column */}
        <div className="flex w-full flex-col gap-6 xl:w-1/3">
          {/* Profile header */}
          <div className="flex flex-col items-center rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm text-center">
            <div className="mb-4">
              <ProfilePhotoEditor employee={employee} initials={initials}>
              <span
                className={`absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-surface ${
                  isActive ? 'bg-success' : 'bg-outline'
                }`}
                title={isActive ? 'Active' : 'Inactive'}
              />
              </ProfilePhotoEditor>
            </div>
            <h1 className="text-page-title text-on-surface">{employeeName(employee)}</h1>
            <p className="mb-1 font-medium text-primary">{employee.designation?.name ?? 'No designation'}</p>
            <div className="mb-3 min-h-4">
              {presence && <PresenceBadge status={presence.status} lastActiveAt={presence.lastActiveAt} />}
            </div>
            <div className="mb-6 flex items-center gap-2">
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
            </div>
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
                className={`text-body-semibold flex w-full items-center justify-center gap-2 rounded-control border py-2 transition-colors disabled:opacity-60 ${
                  isActive
                    ? 'border-danger/40 text-danger-text hover:bg-danger/10'
                    : 'border-success/40 text-success-text hover:bg-success/10'
                }`}
              >
                <Power size={14} strokeWidth={1.75} />
                {isActive ? 'Deactivate' : 'Activate'}
              </button>
            )}
            {hasPermission('employees:update') && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="text-body-semibold mt-2 flex w-full items-center justify-center gap-2 rounded-control border border-border-base py-2 text-primary transition-colors hover:bg-primary/5"
              >
                <Pencil size={14} strokeWidth={1.75} />
                Edit details
              </button>
            )}
          </div>

          {/* Core information */}
          <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
            <h3 className="mb-4 text-section-heading text-on-surface">Core Information</h3>
            <div className="space-y-4">
              <InfoRow icon={Mail} label="EMAIL" value={employee.user.email} />
              {canPersonalInfo && personalInfo?.phone && <InfoRow icon={Phone} label="PHONE" value={personalInfo.phone} />}
              <InfoRow icon={Building2} label="DEPARTMENT" value={employee.department?.name ?? '—'} />
              <InfoRow
                icon={Calendar}
                label="JOINING DATE"
                value={formatDate(employee.joiningDate)}
              />
              {employee.workLocation && <InfoRow icon={MapPin} label="WORK LOCATION" value={employee.workLocation} />}
            </div>
          </div>

          {/* Hierarchy */}
          {(employee.reportingManager || directReports.length > 0) && (
            <div className="rounded-surface border border-border-base bg-surface-container-lowest p-5 shadow-sm">
              <h3 className="mb-4 text-section-heading text-on-surface">Hierarchy</h3>
              {employee.reportingManager && (
                <div className="mb-4">
                  <p className="text-label-caps mb-2 text-outline">REPORTS TO</p>
                  <Link
                    to={`/employees/${employee.reportingManager.id}`}
                    className="flex items-center gap-3 rounded-control border border-border-base bg-bg-subtle p-3 transition-colors hover:bg-surface-container-low"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-xs font-bold text-primary">
                      {employeeName(employee.reportingManager)
                        .split(' ')
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join('')
                        .toUpperCase()}
                    </div>
                    <div>
                      <p className="text-body-semibold text-on-surface">{employeeName(employee.reportingManager)}</p>
                      <p className="text-caption text-outline">
                        {employee.reportingManager.designation?.name ?? ''}
                      </p>
                    </div>
                  </Link>
                </div>
              )}
              {directReports.length > 0 && (
                <div className="mt-4">
                  <p className="text-label-caps mb-2 text-outline">DIRECT REPORTS ({directReports.length})</p>
                  <div className="space-y-2">
                    {directReports.map((report) => (
                      <Link
                        key={report.id}
                        to={`/employees/${report.id}`}
                        className="flex items-center gap-3 rounded-control border border-border-base p-2 transition-colors hover:bg-surface-container-low"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-[11px] font-bold text-primary">
                          {employeeName(report).split(' ').map((part) => part[0]).slice(0, 2).join('').toUpperCase()}
                        </div>
                        <div>
                          <p className="text-body text-on-surface">{employeeName(report)}</p>
                          <p className="text-caption text-outline">{report.designation?.name ?? ''}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right column: tabs */}
        <div className="flex w-full flex-col xl:w-2/3">
          <Tabs
            tabs={TABS.filter(
              (item) =>
                (item !== 'Profile' ||
                  hasPermission('employee-personal-info:read') ||
                  hasPermission('employee-emergency-contacts:read') ||
                  hasPermission('employee-bank-details:read')) &&
                (item !== 'Leave' || hasPermission('leave-balances:read')) &&
                (item !== 'Documents' || hasPermission('employee-documents:read')) &&
                (item !== 'Upcoming' || hasPermission('calendar:read')) &&
                (item !== 'Onboarding' || hasPermission('checklists:read')),
            ).map((item) => ({ id: item, label: item }))}
            value={tab}
            onChange={setTab}
            className="mb-6"
          />

          {tab === 'Overview' && <EmployeeOverview employee={employee} />}
          {tab === 'Profile' && (
            <div className="flex flex-col gap-6">
              <PersonalInfoSection employeeId={employeeId} canEdit={hasPermission('employee-personal-info:update')} />
              <EmergencyContactsSection employeeId={employeeId} />
              {hasPermission('employee-bank-details:read') && (
                <BankDetailsSection
                  employeeId={employeeId}
                  canRequest={employeeId === profile?.employeeId}
                />
              )}
            </div>
          )}
          <Suspense fallback={<CardSkeleton lines={6} label="Loading tab" />}>
            {tab === 'Team' && <TeamSection employeeId={employeeId} />}
            {tab === 'Leave' && <LeaveBalancesSection employeeId={employeeId} />}
            {tab === 'Upcoming' && <EmployeeScheduleSection employeeId={employeeId} />}
            {tab === 'Documents' && <DocumentsSection employeeId={employeeId} />}
            {tab === 'Onboarding' && <OnboardingChecklistSection employeeId={employeeId} />}
          </Suspense>
        </div>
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
