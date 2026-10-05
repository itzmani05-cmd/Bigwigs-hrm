import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { UserCog, X } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Employee, PaginatedResult, Role, UserRoleAssignment } from '../../types/api'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState, ErrorState } from '../ui/States'
import { Skeleton, SkeletonRegion } from '../ui/Skeleton'

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const employeeName = (employee: Employee) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const AssignRoleCard = ({ roles }: { roles: Role[] }) => {
  const queryClient = useQueryClient()
  const [employeeId, setEmployeeId] = useState('')
  const [roleId, setRoleId] = useState('')

  const { data: employees } = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
  })

  const employee = employees?.find((candidate) => candidate.id === employeeId)
  const userId = employee?.user.id

  const {
    data: userRoles,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user-roles', userId],
    queryFn: async () => (await api.get<UserRoleAssignment[]>(`/users/${userId}/roles`)).data,
    enabled: Boolean(userId),
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['user-roles', userId] })

  const assignMutation = useMutation({
    mutationFn: () => api.post(`/users/${userId}/roles`, { roleId }),
    onSuccess: () => {
      setRoleId('')
      invalidate()
      toast.success('Role assigned')
    },
    onError: (err) => toastApiError(err, 'Could not assign role.'),
  })

  const removeMutation = useMutation({
    mutationFn: (targetRoleId: string) => api.delete(`/users/${userId}/roles/${targetRoleId}`),
    onSuccess: () => {
      invalidate()
      toast.success('Role removed')
    },
    onError: (err) => toastApiError(err, 'Could not remove role.'),
  })

  const assignedRoleIds = new Set((userRoles ?? []).map((userRole) => userRole.roleId))
  const availableRoles = roles.filter((role) => !assignedRoleIds.has(role.id))

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader
        title="Assign Roles"
        subtitle="Grant or revoke roles for a specific employee's account."
      />

      <select
        value={employeeId}
        onChange={(event) => {
          setEmployeeId(event.target.value)
          setRoleId('')
        }}
        className={inputClass}
      >
        <option value="">Select an employee...</option>
        {(employees ?? []).map((candidate) => (
          <option key={candidate.id} value={candidate.id}>
            {employeeName(candidate)} ({candidate.employeeCode}) — {candidate.user.email}
          </option>
        ))}
      </select>

      {!employeeId ? (
        <EmptyState message="Select an employee to view and manage their roles." />
      ) : isLoading ? (
        <SkeletonRegion label="Loading roles" className="flex flex-wrap gap-2">
          {['w-24', 'w-32', 'w-20'].map((width) => (
            <Skeleton key={width} className={`h-7 rounded-full ${width}`} />
          ))}
        </SkeletonRegion>
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load this employee&apos;s roles.')} />
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {userRoles && userRoles.length > 0 ? (
              userRoles.map((userRole) => (
                <span
                  key={userRole.id}
                  className="flex items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-3 pr-1.5 text-caption font-semibold text-primary"
                >
                  <UserCog size={12} />
                  {userRole.role.name}
                  <button
                    type="button"
                    onClick={() => removeMutation.mutate(userRole.roleId)}
                    disabled={removeMutation.isPending}
                    aria-label={`Remove ${userRole.role.name}`}
                    className="rounded-full p-0.5 transition hover:bg-primary/20 disabled:opacity-60"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))
            ) : (
              <p className="text-sm text-on-surface-variant">This employee has no roles assigned yet.</p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <select value={roleId} onChange={(event) => setRoleId(event.target.value)} className={`${inputClass} flex-1`}>
              <option value="">Select a role to add...</option>
              {availableRoles.map((role) => (
                <option key={role.id} value={role.id}>
                  {role.name}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => assignMutation.mutate()}
              disabled={!roleId || assignMutation.isPending}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
            >
              Assign
            </button>
          </div>
        </>
      )}
    </Card>
  )
}

export default AssignRoleCard
