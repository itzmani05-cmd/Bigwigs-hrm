import { minutesOf, shiftLengthMinutes, timeOf } from '@/features/companySetup/utils/shiftTime'
import type { Shift } from '@/shared/types/api'

export const NameCell = ({ name, code, description }: { name: string; code: string; description?: string | null }) => (
  <div className="min-w-0">
    <p className="font-semibold text-on-surface">{name}</p>
    <p className="truncate text-xs text-on-surface-variant">
      <span className="font-mono">{code}</span>
      {description ? ` · ${description}` : ''}
    </p>
  </div>
)

export const YesNo = ({ value, yes, no }: { value: boolean; yes: string; no: string }) => (
  <span
    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
      value ? 'bg-primary/10 text-primary' : 'bg-on-surface-variant/10 text-on-surface-variant'
    }`}
  >
    {value ? yes : no}
  </span>
)

/** A 24-hour strip with the shift's span highlighted (wraps past midnight for night shifts). */
export const ShiftBar = ({ shift }: { shift: Shift }) => {
  const start = minutesOf(timeOf(shift.startTime))
  const length = shiftLengthMinutes(shift)
  const day = 24 * 60
  const segments =
    start + length <= day
      ? [{ left: start, width: length }]
      : [
          { left: start, width: day - start },
          { left: 0, width: start + length - day },
        ]
  return (
    <div className="w-40">
      <div className="relative h-2 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
        {segments.map((segment) => (
          <span
            key={segment.left}
            className="absolute inset-y-0 rounded-full bg-primary"
            style={{ left: `${(segment.left / day) * 100}%`, width: `${(segment.width / day) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[11px] text-outline">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
    </div>
  )
}
