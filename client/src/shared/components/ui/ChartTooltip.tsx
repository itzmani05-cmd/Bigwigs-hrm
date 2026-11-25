interface Entry {
  name?: string | number
  value?: number | string
  color?: string
  dataKey?: string | number
}

interface ChartTooltipProps {
  active?: boolean
  payload?: Entry[]
  label?: string | number
  /** Optional heading override, e.g. a full date instead of the axis label. */
  title?: (label: string | number | undefined, payload: Entry[]) => string
}

/** Card-style tooltip shared by dashboard charts: heading, then a coloured row per series. */
const ChartTooltip = ({ active, payload, label, title }: ChartTooltipProps) => {
  if (!active || !payload?.length) return null
  return (
    <div className="anim-pop min-w-36 rounded-control border border-border-base bg-surface-container-lowest px-3 py-2.5 shadow-lg">
      <p className="mb-1.5 text-xs font-semibold text-on-surface">{title ? title(label, payload) : label}</p>
      <ul className="space-y-1">
        {payload.map((entry) => (
          <li key={String(entry.dataKey)} className="flex items-center justify-between gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-on-surface-variant">
              <span className="h-2 w-2 rounded-full" style={{ background: entry.color }} />
              {entry.name}
            </span>
            <span className="font-bold tabular-nums text-on-surface">{entry.value}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default ChartTooltip
