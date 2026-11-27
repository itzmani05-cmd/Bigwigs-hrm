import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAuth } from '@/shared/context/AuthContext'
import { api } from '@/shared/api/client'
import type { Shift } from '@/shared/types/api'
import { filterFieldClass } from '@/shared/components/ui/FilterBar'
import { useWeekAttendance } from '@/features/attendance/utils/weekAttendance'
import { useCountUp, useInView } from '@/shared/hooks/useCountUp'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import ChartTooltip from '@/shared/components/ui/ChartTooltip'
import CountUp from '@/shared/components/anim/CountUp'
import { ErrorState } from '@/shared/components/ui/States'

const axisTick = { fontSize: 11, fill: 'var(--color-on-surface-variant)' }

const RING_R = 44
const RING_C = 2 * Math.PI * RING_R

/** Progress ring whose arc sweeps from empty to `percent` and whose figure counts up with it. */
const Ring = ({ percent, animate }: { percent: number; animate: boolean }) => {
  const shown = useCountUp(animate ? percent : 0, 1400)
  return (
    <div className="relative h-32 w-32 shrink-0" role="img" aria-label={`${percent}% checked in today`}>
      <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
        <circle cx="50" cy="50" r={RING_R} fill="none" strokeWidth="9" className="stroke-surface-container-high" />
        <circle
          cx="50"
          cy="50"
          r={RING_R}
          fill="none"
          strokeWidth="9"
          strokeLinecap="round"
          className="stroke-primary"
          strokeDasharray={RING_C}
          strokeDashoffset={RING_C * (1 - shown / 100)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-metric tabular-nums font-mono text-on-surface">{Math.round(shown)}%</span>
        <span className="text-[11px] text-on-surface-variant">checked in</span>
      </div>
    </div>
  )
}

/** Animated check-in ring plus a 7-day check-in trend, for admins and HR. */
const AnimatedAttendanceStats = () => {
  const { hasPermission } = useAuth()
  const allowed = hasPermission('attendance:read-all') && hasPermission('employees:read')
  const [ref, inView] = useInView<HTMLDivElement>()

  const [shiftId, setShiftId] = useState('')
  const { data: shifts } = useQuery({
    queryKey: ['shifts'],
    queryFn: async () => (await api.get<Shift[]>('/shifts')).data,
    enabled: allowed,
    staleTime: 5 * 60 * 1000,
  })

  const { days: series, isLoading, error } = useWeekAttendance(allowed, shiftId)
  const todayBucket = series[6]
  const weekTotal = series.reduce((n, s) => n + s.checkedIn, 0)
  const peak = Math.max(0, ...series.map((s) => s.checkedIn))
  const percent = peak ? Math.round((todayBucket.checkedIn / peak) * 100) : 0

  if (!allowed) return null

  return (
    <Card>
      <CardHeader
        title="Attendance Pulse"
        subtitle="Check-ins over the last 7 days."
        action={
          <select
            value={shiftId}
            onChange={(event) => setShiftId(event.target.value)}
            aria-label="Shift"
            className={`${filterFieldClass} w-auto min-w-[9.5rem]`}
          >
            <option value="">All shifts</option>
            {shifts?.map((shift) => (
              <option key={shift.id} value={shift.id}>
                {shift.name}
              </option>
            ))}
          </select>
        }
      />
      {error ? (
        <ErrorState message="Could not load attendance trend." />
      ) : (
        <div ref={ref} className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="flex flex-col items-center gap-3">
            <Ring percent={percent} animate={inView && !isLoading} />
            <p className="text-xs text-on-surface-variant">of the week&apos;s peak day</p>
          </div>
          <div className="grid w-full grid-cols-3 gap-3 sm:w-40 sm:grid-cols-1">
            {[
              { label: 'This week', value: weekTotal },
              { label: 'Late today', value: todayBucket.late },
              { label: 'Absent today', value: todayBucket.absent },
            ].map((s) => (
              <div key={s.label} className="rounded-control bg-surface-container-low px-3 py-2">
                <p className="text-xl font-bold tabular-nums text-on-surface">
                  {inView && !isLoading ? <CountUp value={s.value} /> : 0}
                </p>
                <p className="text-xs text-on-surface-variant">{s.label}</p>
              </div>
            ))}
          </div>
          <div className="h-48 w-full min-w-0 flex-1">
            {inView && !isLoading && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={series} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="pulse-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                      <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border-base)" vertical={false} />
                  <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
                  <YAxis tick={axisTick} axisLine={false} tickLine={false} width={28} allowDecimals={false} />
                  <Tooltip
                    cursor={{ stroke: 'var(--color-primary)', strokeWidth: 1, strokeDasharray: '4 4' }}
                    content={
                      <ChartTooltip
                        title={(label) => series.find((d) => d.label === label)?.fullLabel ?? String(label ?? '')}
                      />
                    }
                  />
                  <Area
                    type="monotone"
                    dataKey="late"
                    name="Late"
                    stroke="var(--color-warning)"
                    strokeWidth={1.75}
                    fill="none"
                    dot={false}
                    activeDot={{ r: 4 }}
                    animationDuration={1400}
                  />
                  <Area
                    type="monotone"
                    dataKey="absent"
                    name="Absent"
                    stroke="var(--color-danger)"
                    strokeWidth={1.75}
                    fill="none"
                    dot={false}
                    activeDot={{ r: 4 }}
                    animationDuration={1400}
                  />
                  <Area
                    type="monotone"
                    dataKey="checkedIn"
                    name="Checked in"
                    stroke="var(--color-primary)"
                    strokeWidth={2.5}
                    fill="url(#pulse-fill)"
                    dot={(props: { cx?: number; cy?: number; index?: number }) =>
                      props.index === series.length - 1 ? (
                        <g key="today">
                          <circle cx={props.cx} cy={props.cy} r={4} fill="var(--color-primary)" />
                          <circle
                            cx={props.cx}
                            cy={props.cy}
                            r={4}
                            fill="var(--color-primary)"
                            className="spark-ping"
                          />
                        </g>
                      ) : (
                        <g key={props.index} />
                      )
                    }
                    activeDot={{ r: 5, strokeWidth: 2, stroke: 'var(--color-surface-container-lowest)' }}
                    isAnimationActive
                    animationDuration={1400}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      )}
    </Card>
  )
}

export default AnimatedAttendanceStats
