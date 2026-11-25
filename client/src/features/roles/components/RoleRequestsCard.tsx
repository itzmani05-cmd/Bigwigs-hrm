import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import type { Role } from '@/shared/types/api'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { inputClass } from '@/shared/components/ui/formStyles'

interface RoleRequest {
  id: string
  email: string
  fullName: string | null
  createdAt: string
  requestedRole: { id: string; name: string } | null
}

const QUERY_KEY = ['role-requests'] as const

const RoleRequestsCard = ({ roles }: { roles: Role[] }) => {
  const queryClient = useQueryClient()
  // Role picked for people who did not ask for one, keyed by user id.
  const [chosen, setChosen] = useState<Record<string, string>>({})

  const { data, isLoading, error } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: async () => (await api.get<RoleRequest[]>('/users/role-requests')).data,
  })

  const settle = (message: string) => () => {
    void queryClient.invalidateQueries({ queryKey: QUERY_KEY })
    void queryClient.invalidateQueries({ queryKey: ['user-roles'] })
    toast.success(message)
  }

  const approve = useMutation({
    mutationFn: ({ userId, roleId }: { userId: string; roleId?: string }) =>
      api.post(`/users/role-requests/${userId}/approve`, roleId ? { roleId } : {}),
    onSuccess: settle('Approved. The user has been emailed.'),
    onError: (err) => toastApiError(err, 'Could not approve this user.'),
  })

  const reject = useMutation({
    mutationFn: (userId: string) => api.delete(`/users/role-requests/${userId}`),
    onSuccess: settle('Request rejected'),
    onError: (err) => toastApiError(err, 'Could not reject this request.'),
  })

  const busy = approve.isPending || reject.isPending
  const activeRoles = roles.filter((role) => role.isActive)

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader title="Pending Approvals" subtitle="People who signed up and are waiting for access." />
      {isLoading ? null : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
      ) : !data || data.length === 0 ? (
        <EmptyState message="No one is waiting for approval." />
      ) : (
        <ul className="divide-y divide-outline-variant">
          {data.map((request) => {
            const requested = request.requestedRole
            const pickedRoleId = chosen[request.id] ?? ''
            return (
              <li key={request.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-on-surface">{request.fullName || request.email}</p>
                  <p className="truncate text-sm text-on-surface-variant">
                    {request.email} ·{' '}
                    {requested ? (
                      <>
                        requested <span className="font-semibold">{requested.name}</span>
                      </>
                    ) : (
                      'no role requested'
                    )}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {!requested && (
                    <select
                      aria-label={`Role for ${request.fullName || request.email}`}
                      value={pickedRoleId}
                      onChange={(event) => setChosen((previous) => ({ ...previous, [request.id]: event.target.value }))}
                      className={`${inputClass} w-44`}
                    >
                      <option value="">Select a role...</option>
                      {activeRoles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                  )}
                  {requested && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => reject.mutate(request.id)}
                      className="rounded-control border border-outline-variant px-3 py-1.5 text-sm font-semibold text-on-surface transition hover:bg-surface-container disabled:opacity-50"
                    >
                      Reject
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={busy || (!requested && !pickedRoleId)}
                    onClick={() => approve.mutate({ userId: request.id, roleId: requested ? undefined : pickedRoleId })}
                    className="rounded-control bg-primary px-3 py-1.5 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
                  >
                    Approve
                  </button>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </Card>
  )
}

export default RoleRequestsCard
