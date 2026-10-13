import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import ChecklistCard, { type Checklist, type ChecklistItemStatus } from '../../components/checklist/ChecklistCard'
import { Card } from '../../components/ui/Card'
import PageHeader from '../../components/ui/PageHeader'
import { TableSkeleton } from '../../components/ui/Skeleton'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import { fetchMyOnboarding, updateMyOnboardingItem, MY_ONBOARDING_KEY } from '../../lib/checklistApi'

/** The new joiner's own checklist: they can tick the steps assigned to them, the rest is progress only. */
const MyOnboardingPage = () => {
  const queryClient = useQueryClient()
  const { data, isLoading, error } = useQuery({ queryKey: MY_ONBOARDING_KEY, queryFn: fetchMyOnboarding })

  const update = useMutation({
    mutationFn: ({ id, status }: { id: string; status: ChecklistItemStatus }) => updateMyOnboardingItem(id, status),
    onSuccess: (checklist: Checklist) => queryClient.setQueryData(MY_ONBOARDING_KEY, checklist),
    onError: (err) => toastApiError(err, 'Could not update this step.'),
  })

  return (
    <div className="space-y-6">
      <PageHeader title="Onboarding" subtitle="Your first steps at the company. Steps for HR and IT are tracked here too." />

      {isLoading ? (
        <TableSkeleton />
      ) : error ? (
        <ErrorState message={getApiErrorMessage(error, 'Could not load your checklist.')} />
      ) : !data ? (
        <Card>
          <EmptyState message="You have no onboarding checklist." />
        </Card>
      ) : (
        <ChecklistCard
          title="Your onboarding checklist"
          checklist={data}
          canUpdate={(item) => item.kind === 'MANUAL' && item.assigneeRole === 'EMPLOYEE'}
          allowSkip={false}
          updating={update.isPending}
          onUpdate={(id, status) => update.mutate({ id, status })}
        />
      )}
    </div>
  )
}

export default MyOnboardingPage
