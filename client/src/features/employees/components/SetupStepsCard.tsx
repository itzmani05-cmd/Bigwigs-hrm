import { useQuery } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import { StepBadge } from '@/features/onboarding/components/StepBadge'
import { api, getApiErrorMessage } from '@/shared/api/client'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import { CardSkeleton } from '@/shared/components/ui/Skeleton'
import { ErrorState } from '@/shared/components/ui/States'
import { formatDate } from '@/shared/utils/format'

interface SetupStatus {
  completedAt: string | null
  personal: { detailsFilled: boolean; emergencyContacts: number }
  bank: boolean
  policies: { acknowledged: number; total: number }
  documents: number
}

const stepsFrom = ({ personal, bank, policies, documents }: SetupStatus) => [
  {
    title: 'Personal details',
    required: true,
    done: personal.detailsFilled && personal.emergencyContacts > 0,
    detail: !personal.detailsFilled
      ? 'Details not filled in'
      : personal.emergencyContacts === 0
        ? 'Emergency contact missing'
        : 'Details and emergency contact added',
    tab: 'Profile' as const,
  },
  { title: 'Bank details', required: true, done: bank, detail: bank ? 'Added' : 'Not added', tab: 'Profile' as const },
  {
    title: 'Company policies',
    required: true,
    done: policies.acknowledged >= policies.total,
    detail: policies.total ? `${policies.acknowledged} of ${policies.total} acknowledged` : 'No policies to read',
    tab: null,
  },
  {
    title: 'Documents',
    required: false,
    done: documents > 0,
    detail: documents ? `${documents} uploaded` : 'None uploaded',
    tab: 'Documents' as const,
  },
]

/** The account setup steps of one employee, for the profile's Overview tab. */
const SetupStepsCard = ({
  employeeId,
  onOpen,
}: {
  employeeId: string
  /** Opens the profile tab where a step's details are. */
  onOpen: (tab: 'Profile' | 'Documents') => void
}) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['setup-status', employeeId],
    queryFn: async () => (await api.get<SetupStatus>(`/employees/${employeeId}/setup-status`)).data,
    // The details are edited on other tabs, so look again each time this card is shown.
    refetchOnMount: 'always',
  })

  if (isLoading) return <CardSkeleton lines={4} label="Loading onboarding steps" />
  if (error || !data) return <ErrorState message={getApiErrorMessage(error, 'Could not load the onboarding steps.')} />

  const steps = stepsFrom(data)
  const done = steps.filter((step) => step.done).length

  return (
    <Card>
      <CardHeader
        title="Onboarding steps"
        subtitle={`${done} of ${steps.length} done`}
        action={
          <span
            className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
              data.completedAt ? 'bg-success/10 text-success-text' : 'bg-warning/10 text-warning-text'
            }`}
          >
            {data.completedAt ? `Setup finished ${formatDate(data.completedAt)}` : 'Setup not finished'}
          </span>
        }
      />
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3 rounded-control border border-border-base p-3">
            <span
              aria-hidden="true"
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                step.done ? 'bg-success text-on-accent' : 'border border-border-base text-on-surface-variant'
              }`}
            >
              {step.done ? <Check size={13} strokeWidth={3} /> : index + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex flex-wrap items-center gap-1.5 text-sm font-semibold text-on-surface">
                {step.title} <StepBadge kind={step.required ? 'required' : 'optional'} />
              </p>
              <p className="text-xs text-on-surface-variant">{step.detail}</p>
              <span className="sr-only">{step.done ? 'Done' : 'Not done'}</span>
            </div>
            {step.tab && (
              <button
                type="button"
                onClick={() => onOpen(step.tab)}
                aria-label={`View ${step.title.toLowerCase()}`}
                className="shrink-0 text-xs font-semibold text-sidebar-accent hover:underline"
              >
                View
              </button>
            )}
          </li>
        ))}
      </ol>
    </Card>
  )
}

export default SetupStepsCard
