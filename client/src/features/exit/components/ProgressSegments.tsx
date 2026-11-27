import type { EmployeeExit } from '@/features/exit/api/exit'
import { SEGMENT_COLOR, stepsOf } from '@/features/exit/utils/exitProgress'

export const ProgressSegments = ({ exit }: { exit: EmployeeExit }) => {
  const steps = stepsOf(exit)
  return (
    <div className="flex gap-1" aria-hidden="true">
      {steps.map((step) => (
        <span
          key={step.label}
          className="h-1 flex-1 rounded-full"
          style={{
            backgroundColor:
              step.state === 'current' && exit.status !== 'NOTICE_PERIOD'
                ? 'var(--warning-dot)'
                : SEGMENT_COLOR[step.state],
          }}
        />
      ))}
    </div>
  )
}
