import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ListChecks } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '@/shared/context/AuthContext'
import { api, getApiErrorMessage, toastApiError } from '@/shared/api/client'
import ChecklistCard, { type Checklist, type ChecklistItemStatus } from '@/features/onboarding/components/ChecklistCard'
import { Card } from '@/shared/components/ui/Card'
import { ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'

const OnboardingChecklistSection = ({ employeeId }: { employeeId: string }) => {
  const queryClient = useQueryClient()
  const { hasPermission } = useAuth()
  const canUpdate = hasPermission('checklists:update')
  const canManage = hasPermission('checklists:manage')
  const queryKey = ['checklist', employeeId, 'ONBOARDING']

  const { data, isLoading, error } = useQuery({
    queryKey,
    queryFn: async () => (await api.get<Checklist | null>(`/employees/${employeeId}/checklists/ONBOARDING`)).data,
  })

  const updateItem = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: ChecklistItemStatus }) =>
      (await api.patch<Checklist>(`/checklist-items/${id}`, { status })).data,
    onSuccess: (checklist) => queryClient.setQueryData(queryKey, checklist),
    onError: (err) => toastApiError(err, 'Could not update the checklist item.'),
  })

  const start = useMutation({
    mutationFn: async () => (await api.post<Checklist>(`/employees/${employeeId}/checklists/ONBOARDING/start`)).data,
    onSuccess: (checklist) => {
      queryClient.setQueryData(queryKey, checklist)
      toast.success('Onboarding checklist started.')
    },
    onError: (err) => toastApiError(err, 'Could not start the checklist.'),
  })

  if (isLoading) return <TableSkeleton />
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load the onboarding checklist.')} />

  if (!data) {
    return (
      <Card>
        <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
            <ListChecks size={26} strokeWidth={1.5} />
          </span>
          <h3 className="mt-2 text-body-semibold text-on-surface">No onboarding checklist yet</h3>
          <p className="max-w-sm text-caption text-on-surface-variant">
            An onboarding checklist tracks the steps a new joiner needs to complete, such as documents, equipment and
            access.
          </p>
        </div>
        {canManage && (
          <div className="flex justify-center pb-6">
            <button
              type="button"
              onClick={() => start.mutate()}
              disabled={start.isPending}
              className="rounded-control bg-primary px-4 py-2 text-sm font-semibold text-on-primary transition hover:bg-primary-container disabled:opacity-50"
            >
              {start.isPending ? 'Starting…' : 'Start onboarding checklist'}
            </button>
          </div>
        )}
      </Card>
    )
  }

  return (
    <ChecklistCard
      title="Onboarding checklist"
      checklist={data}
      canUpdate={canUpdate}
      updating={updateItem.isPending}
      onUpdate={(id, status) => updateItem.mutate({ id, status })}
    />
  )
}

export default OnboardingChecklistSection
