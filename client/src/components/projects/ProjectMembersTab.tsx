import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Trash2, UserPlus } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState, ErrorState, Spinner } from '../ui/States'
import { useAuth } from '../../context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '../../lib/api'
import type { Employee, PaginatedResult, ProjectMember } from '../../types/api'

const ROLES = ['OWNER', 'MANAGER', 'MEMBER', 'VIEWER']

const memberName = (employee: ProjectMember['employee']) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')

const inputClass =
  'rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20'

const ProjectMembersTab = ({ projectId }: { projectId: string }) => {
  const { hasPermission } = useAuth()
  const queryClient = useQueryClient()
  const [selectedEmployeeId, setSelectedEmployeeId] = useState('')
  const [selectedRole, setSelectedRole] = useState('MEMBER')

  const canManage = hasPermission('project-members:manage')

  const { data: members, isLoading, error } = useQuery({
    queryKey: ['project-members', projectId],
    queryFn: async () => (await api.get<ProjectMember[]>(`/projects/${projectId}/members`)).data,
  })

  const { data: employees } = useQuery({
    queryKey: ['employees', 'directory'],
    queryFn: async () => (await api.get<PaginatedResult<Employee>>('/employees', { params: { limit: 200 } })).data.items,
    enabled: canManage && hasPermission('employees:read'),
  })

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ['project-members', projectId] })

  const addMutation = useMutation({
    mutationFn: async () =>
      (await api.post(`/projects/${projectId}/members`, { employeeId: selectedEmployeeId, role: selectedRole })).data,
    onSuccess: () => {
      setSelectedEmployeeId('')
      invalidate()
      toast.success('Member added')
    },
    onError: (err) => toastApiError(err, 'Could not add member.'),
  })

  const roleMutation = useMutation({
    mutationFn: async ({ memberId, role }: { memberId: string; role: string }) =>
      (await api.patch(`/projects/${projectId}/members/${memberId}`, { role })).data,
    onSuccess: () => {
      invalidate()
      toast.success('Member role updated')
    },
    onError: (err) => toastApiError(err, 'Could not update member role.'),
  })

  const removeMutation = useMutation({
    mutationFn: async (memberId: string) => api.delete(`/projects/${projectId}/members/${memberId}`),
    onSuccess: () => {
      invalidate()
      toast.success('Member removed')
    },
    onError: (err) => toastApiError(err, 'Could not remove member.'),
  })

  const existingIds = new Set((members ?? []).map((member) => member.employeeId))
  const availableEmployees = (employees ?? []).filter((employee) => !existingIds.has(employee.id))

  return (
    <div className="space-y-6">
      {canManage && (
        <Card>
          <CardHeader title="Add member" />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <select
              value={selectedEmployeeId}
              onChange={(event) => setSelectedEmployeeId(event.target.value)}
              className={`${inputClass} flex-1`}
            >
              <option value="">Select an employee...</option>
              {availableEmployees.map((employee) => (
                <option key={employee.id} value={employee.id}>
                  {employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')} (
                  {employee.employeeCode})
                </option>
              ))}
            </select>
            <select value={selectedRole} onChange={(event) => setSelectedRole(event.target.value)} className={inputClass}>
              {ROLES.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!selectedEmployeeId || addMutation.isPending}
              onClick={() => addMutation.mutate()}
              className="flex items-center justify-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-60"
            >
              <UserPlus size={16} />
              Add
            </button>
          </div>
        </Card>
      )}

      <Card className="p-0">
        {isLoading ? (
          <Spinner label="Loading members..." />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load members.')} />
        ) : !members || members.length === 0 ? (
          <EmptyState message="No project members yet." />
        ) : (
          <div className="divide-y divide-border-base">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between gap-3 px-5 py-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-primary-container text-xs font-bold text-on-primary">
                    {memberName(member.employee)
                      .split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')
                      .toUpperCase()}
                  </div>
                  <div>
                    <p className="text-body-semibold text-on-surface">{memberName(member.employee)}</p>
                    <p className="text-caption text-on-surface-variant">
                      {member.employee.designation?.name ?? 'No designation'} · {member.employee.user.email}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {canManage ? (
                    <select
                      value={member.role}
                      onChange={(event) => roleMutation.mutate({ memberId: member.id, role: event.target.value })}
                      className={inputClass}
                    >
                      {ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <span className="text-caption font-semibold text-on-surface-variant">{member.role}</span>
                  )}
                  {canManage && (
                    <button
                      type="button"
                      onClick={() => removeMutation.mutate(member.id)}
                      className="rounded-lg p-2 text-on-surface-variant transition hover:bg-danger/10 hover:text-danger-text"
                      aria-label="Remove member"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}

export default ProjectMembersTab
