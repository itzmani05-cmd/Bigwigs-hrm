import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import ApproveSignupModal from '@/features/roles/components/ApproveSignupModal'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import Avatar from '@/shared/components/ui/Avatar'
import Badge from '@/shared/components/ui/Badge'
import { buttonClass } from '@/shared/components/ui/Button'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { inputClass } from '@/shared/components/ui/formStyles'
import { useConfirm } from '@/shared/context/confirmContext'
import { formatDate } from '@/shared/utils/format'

interface RoleRequest {
  id: string
  email: string
  fullName: string | null
  createdAt: string
  requestedRole: { id: string; name: string } | null
  /** Already an employee, so approval only restores access. */
  hasProfile: boolean
}

const QUERY_KEY = ['role-requests'] as const

const RoleRequestsCard = () => {
  const queryClient = useQueryClient()
  const confirm = useConfirm()
  // Role picked for people who did not ask for one, keyed by user id.
  const [chosen, setChosen] = useState<Record<string, string>>({})
  // The sign-up being approved, while its employee details are asked for.
  const [approving, setApproving] = useState<RoleRequest | null>(null)

  // The roles this person may grant (HR: Employee, Team Leader, Project Manager; admins: more).
  const { data: roles } = useQuery({
    queryKey: ['employees', 'assignable-roles'],
    queryFn: async () => (await api.get<{ id: string; name: string }[]>('/employees/assignable-roles')).data,
  })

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
    mutationFn: ({
      userId,
      ...body
    }: {
      userId: string
      roleId?: string
      employeeCode?: string
      joiningDate?: string
    }) => api.post(`/users/role-requests/${userId}/approve`, body),
    onSuccess: () => {
      setApproving(null)
      settle('Approved. The user has been emailed.')()
    },
    onError: (err) => toastApiError(err, 'Could not approve this user.'),
  })

  const reject = useMutation({
    mutationFn: (userId: string) => api.delete(`/users/role-requests/${userId}`),
    onSuccess: settle('Request rejected'),
    onError: (err) => toastApiError(err, 'Could not reject this request.'),
  })

  const remove = useMutation({
    mutationFn: (userId: string) => api.delete(`/users/role-requests/${userId}/account`),
    onSuccess: settle('Sign-up deleted'),
    onError: (err) => toastApiError(err, 'Could not delete this sign-up.'),
  })

  const confirmRemove = async (request: RoleRequest) => {
    const ok = await confirm({
      title: 'Delete this sign-up?',
      message: `The account for ${request.email} will be permanently deleted.`,
      confirmLabel: 'Delete',
      cancelLabel: 'Keep',
    })
    if (ok) remove.mutate(request.id)
  }

  const busy = approve.isPending || reject.isPending || remove.isPending

  // Left undefined when they asked for a role themselves.
  const pickedFor = (request: RoleRequest) => (request.requestedRole ? undefined : chosen[request.id])

  return (
    <Card className="flex flex-col gap-4">
      <CardHeader
        title="Pending Approvals"
        subtitle="People who signed up and are waiting for access."
        action={data?.length ? <Badge status="PENDING" label={`${data.length} waiting`} /> : undefined}
      />
      {isLoading ? null : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load pending approvals.')} />
      ) : !data || data.length === 0 ? (
        <EmptyState message="No one is waiting for approval." />
      ) : (
        <ul className="divide-y divide-border-base overflow-hidden rounded-control border border-border-base">
          {data.map((request) => {
            const requested = request.requestedRole
            const pickedRoleId = chosen[request.id] ?? ''
            const name = request.fullName || request.email
            const needsAdmin = Boolean(requested && roles && !roles.some((role) => role.id === requested.id))
            return (
              <li
                key={request.id}
                className="flex flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3.5 transition-colors hover:bg-surface-container-low"
              >
                <div className="flex min-w-56 flex-1 items-center gap-3">
                  <Avatar name={name} />
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-on-surface">{name}</p>
                    <p className="truncate text-sm text-on-surface-variant">{request.email}</p>
                    <p className="text-xs text-outline">Signed up {formatDate(request.createdAt)}</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  {/* Same width for the badge and the picker, so the buttons line up on every row. */}
                  <div className="w-48">
                    {requested ? (
                      <p className="text-xs text-on-surface-variant">
                        Requested role
                        <span className="block truncate text-sm font-semibold text-on-surface">{requested.name}</span>
                        {needsAdmin && <span className="block text-warning-text">An admin must approve this</span>}
                      </p>
                    ) : (
                      <select
                        aria-label={`Role for ${name}`}
                        value={pickedRoleId}
                        onChange={(event) =>
                          setChosen((previous) => ({ ...previous, [request.id]: event.target.value }))
                        }
                        className={inputClass}
                      >
                        <option value="">Select a role...</option>
                        {roles?.map((role) => (
                          <option key={role.id} value={role.id}>
                            {role.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => (requested ? reject.mutate(request.id) : void confirmRemove(request))}
                      className={`${buttonClass('secondary')} w-24`}
                    >
                      {requested ? 'Reject' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      disabled={busy || !roles || needsAdmin || (!requested && !pickedRoleId)}
                      onClick={() =>
                        request.hasProfile
                          ? approve.mutate({ userId: request.id, roleId: pickedFor(request) })
                          : setApproving(request)
                      }
                      className={`${buttonClass()} w-24`}
                    >
                      Approve
                    </button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      )}
      {approving && (
        <ApproveSignupModal
          name={approving.fullName || approving.email}
          busy={approve.isPending}
          onClose={() => setApproving(null)}
          onApprove={(profile) => approve.mutate({ userId: approving.id, roleId: pickedFor(approving), ...profile })}
        />
      )}
    </Card>
  )
}

export default RoleRequestsCard
