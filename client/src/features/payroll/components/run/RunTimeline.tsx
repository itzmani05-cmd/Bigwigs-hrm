import { TIMELINE_LABEL, type RunDetail } from '@/features/payroll/api/payroll'
import { GrowBar } from '@/shared/components/anim/GrowBar'
import { useStepperFill } from '@/shared/components/anim/useStepperFill'
import { CheckCircle2, type LucideIcon } from 'lucide-react'
import { useRef } from 'react'

export const MetaItem = ({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) => (
  <div className="flex min-w-0 items-center gap-3">
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-control bg-primary/10 text-primary">
      <Icon size={16} aria-hidden="true" />
    </span>
    <div className="min-w-0">
      <dt className="text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">{label}</dt>
      <dd className="truncate text-sm font-semibold text-on-surface" title={value}>
        {value}
      </dd>
    </div>
  </div>
)

export const Progress = ({ value, total, tone }: { value: number; total: number; tone: string }) => (
  <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-container-high">
    <GrowBar className={`h-full rounded-full ${tone}`} style={{ width: `${total ? (value / total) * 100 : 0}%` }} />
  </div>
)

export const Timeline = ({ run }: { run: RunDetail }) => {
  const steps = run.timeline.steps
  const currentIndex = steps.indexOf(run.timeline.current)
  const done = run.timeline.current === 'COMPLETED'
  const stateOf = (index: number) =>
    done || index < currentIndex ? 'done' : index === currentIndex ? 'current' : 'upcoming'
  const lineTone = (state: string) => (state === 'upcoming' ? 'bg-border-base' : 'bg-success')
  const listRef = useRef<HTMLOListElement>(null)
  useStepperFill(listRef)
  return (
    <ol ref={listRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:flex lg:gap-0">
      {steps.map((step, index) => {
        const state = stateOf(index)
        return (
          <li
            key={step}
            className="flex items-start gap-3 lg:flex-1 lg:flex-col lg:items-center lg:gap-3 lg:text-center"
            aria-current={state === 'current' ? 'step' : undefined}
          >
            <div className="hidden w-full items-center lg:flex">
              <span
                data-fill={index > 0 && state !== 'upcoming' ? 'line' : undefined}
                className={`h-0.5 flex-1 ${index === 0 ? 'bg-transparent' : lineTone(state)}`}
              />
              <StepDot state={state} index={index} />
              <span
                data-fill={index < steps.length - 1 && state === 'done' ? 'line' : undefined}
                className={`h-0.5 flex-1 ${index === steps.length - 1 ? 'bg-transparent' : lineTone(state === 'done' ? 'done' : 'upcoming')}`}
              />
            </div>
            <div className="lg:hidden">
              <StepDot state={state} index={index} />
            </div>
            <div className="min-w-0 lg:px-2">
              <p
                className={`text-sm font-semibold ${state === 'upcoming' ? 'text-on-surface-variant' : 'text-on-surface'}`}
              >
                {TIMELINE_LABEL[step]?.label ?? step}
              </p>
              <p className="text-xs leading-snug text-on-surface-variant">{TIMELINE_LABEL[step]?.description}</p>
            </div>
          </li>
        )
      })}
    </ol>
  )
}

const StepDot = ({ state, index }: { state: 'done' | 'current' | 'upcoming'; index: number }) => (
  <span
    data-fill={state === 'done' ? 'dot' : undefined}
    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
      state === 'done'
        ? 'bg-success text-on-primary'
        : state === 'current'
          ? 'bg-primary text-on-primary ring-4 ring-primary/20'
          : 'border border-border-base bg-surface-container-lowest text-on-surface-variant'
    }`}
  >
    {state === 'done' ? <CheckCircle2 size={16} /> : index + 1}
  </span>
)
