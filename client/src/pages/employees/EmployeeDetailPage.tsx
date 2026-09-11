import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import DocumentsSection from '../../components/employee/DocumentsSection'
import EmergencyContactsSection from '../../components/employee/EmergencyContactsSection'
import PersonalInfoSection from '../../components/employee/PersonalInfoSection'
import RequirePermission from '../../components/layout/RequirePermission'
import { ErrorState, Spinner } from '../../components/ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Employee, PaginatedResult, PersonalInfo } from '../../types/api'

const employeeName = (employee: { displayName: string | null; firstName: string; lastName: string | null }) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const InfoRow = ({ icon, label, value }: { icon: string; label: string; value: string }) => (
  <div className="flex items-start">
    <span className="material-symbols-outlined mr-3 mt-0.5 text-outline">{icon}</span>
    <div>
      <p className="text-label-caps mb-0.5 text-outline">{label}</p>
      <p className="text-body text-on-surface">{value}</p>
    </div>
  </div>
)

const TABS = ['Overview', 'Personal Info', 'Emergency Contacts', 'Documents'] as const
type Tab = (typeof TABS)[number]

const EmployeeDetailContent = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const [tab, setTab] = useState<Tab>('Overview')

  const { data: employee, isLoading, error } = useQuery({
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

  if (isLoading) return <Spinner label="Loading employee..." />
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
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-body-semibold text-on-surface">{employeeName(employee)}</span>
      </nav>

      <div className="flex flex-col gap-6 xl:flex-row">
        {/* Left column */}
        <div className="flex w-full flex-col gap-6 xl:w-1/3">
          {/* Profile header */}
          <div className="flex flex-col items-center rounded-lg border border-border-base bg-surface p-6 text-center">
            <div className="relative mb-4">
              <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-surface bg-primary-container text-3xl font-bold text-on-primary shadow-sm">
                {initials}
              </div>
              <span
                className={`absolute bottom-1 right-1 h-5 w-5 rounded-full border-2 border-surface ${
                  isActive ? 'bg-success' : 'bg-outline'
                }`}
                title={isActive ? 'Active' : 'Inactive'}
              />
            </div>
            <h2 className="text-page-title mb-1 text-on-surface">{employeeName(employee)}</h2>
            <p className="mb-3 font-medium text-primary">{employee.designation?.name ?? 'No designation'}</p>
            <div className="mb-6 flex items-center gap-2">
              <span className="text-caption rounded border border-border-base bg-surface-container-high px-2 py-0.5 text-on-surface-variant">
                ID: {employee.employeeCode}
              </span>
              <span
                className={`text-caption rounded border px-2 py-0.5 ${
                  isActive ? 'border-success/20 bg-success/10 text-success' : 'border-outline/20 bg-outline/10 text-outline'
                }`}
              >
                {isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
            {hasPermission(isActive ? 'employees:deactivate' : 'employees:activate') && (
              <button
                type="button"
                onClick={() => statusMutation.mutate(!isActive)}
                disabled={statusMutation.isPending}
                className="text-body-semibold flex w-full items-center justify-center gap-2 rounded border border-border-base bg-surface-container-high py-2 text-on-surface transition-colors hover:bg-surface-variant disabled:opacity-60"
              >
                <span className="material-symbols-outlined text-sm">power_settings_new</span>
                {isActive ? 'Deactivate' : 'Activate'}
              </button>
            )}
          </div>

          {/* Core information */}
          <div className="rounded-lg border border-border-base bg-surface p-6">
            <h3 className="mb-4 text-section-heading text-on-surface">Core Information</h3>
            <div className="space-y-4">
              <InfoRow icon="mail" label="EMAIL" value={employee.user.email} />
              {canPersonalInfo && personalInfo?.phone && <InfoRow icon="phone" label="PHONE" value={personalInfo.phone} />}
              <InfoRow icon="apartment" label="DEPARTMENT" value={employee.department?.name ?? '—'} />
              <InfoRow
                icon="calendar_today"
                label="JOINING DATE"
                value={new Date(employee.joiningDate).toLocaleDateString(undefined, {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              />
              {employee.workLocation && <InfoRow icon="location_on" label="WORK LOCATION" value={employee.workLocation} />}
            </div>
          </div>

          {/* Hierarchy */}
          {(employee.reportingManager || directReports.length > 0) && (
            <div className="rounded-lg border border-border-base bg-surface p-6">
              <h3 className="mb-4 text-section-heading text-on-surface">Hierarchy</h3>
              {employee.reportingManager && (
                <div className="mb-4">
                  <p className="text-label-caps mb-2 text-outline">REPORTS TO</p>
                  <Link
                    to={`/employees/${employee.reportingManager.id}`}
                    className="flex items-center gap-3 rounded border border-border-base bg-bg-subtle p-3 transition-colors hover:bg-surface-container-low"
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
                        className="flex items-center gap-3 rounded border border-border-base p-2 transition-colors hover:bg-surface-container-low"
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-surface-container-high text-[10px] font-bold text-primary">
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
          <div className="mb-6 overflow-x-auto border-b border-border-base">
            <nav className="flex min-w-max gap-6 px-2">
              {TABS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={`text-body py-3 transition-colors ${
                    tab === item
                      ? 'text-body-semibold border-b-2 border-primary text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          {tab === 'Overview' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="flex flex-col justify-between rounded-lg border border-border-base bg-surface p-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-label-caps text-outline">EMPLOYMENT TYPE</span>
                  <span className="material-symbols-outlined text-sm text-info">work</span>
                </div>
                <span className="text-page-title text-on-surface">{employee.employmentType ?? '—'}</span>
              </div>
              <div className="flex flex-col justify-between rounded-lg border border-border-base bg-surface p-5">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-label-caps text-outline">SHIFT</span>
                  <span className="material-symbols-outlined text-sm text-warning">schedule</span>
                </div>
                <span className="text-page-title text-on-surface">{employee.shift?.name ?? '—'}</span>
              </div>
            </div>
          )}
          {tab === 'Personal Info' && (
            <PersonalInfoSection employeeId={employeeId} canEdit={hasPermission('employee-personal-info:update')} />
          )}
          {tab === 'Emergency Contacts' && <EmergencyContactsSection employeeId={employeeId} />}
          {tab === 'Documents' && <DocumentsSection employeeId={employeeId} />}
        </div>
      </div>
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
