import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { Users } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartCard, { axisTick, compactInr, gridStroke, SERIES, tooltipStyle } from './ChartCard'
import { Card } from '@/shared/components/ui/Card'
import StatStrip, { changeChip } from '@/shared/components/ui/StatStrip'
import { ErrorState } from '@/shared/components/ui/States'
import { getApiErrorMessage } from '@/shared/api/client'
import { fetchPayrollAnalytics, type PayrollAnalytics } from '@/features/analytics/api/analytics'
import { formatInr } from '@/features/payroll/api/payroll'
import { GrowBar } from '@/shared/components/anim/GrowBar'

const DONUT_COLORS = [SERIES.primary, SERIES.warning, SERIES.secondary]

const insightFor = (data: PayrollAnalytics | undefined) => {
  if (!data) return undefined
  const top = data.departments[0]
  const net = data.changes.net
  const parts: string[] = []
  if (net !== null) parts.push(`Net pay ${net >= 0 ? 'rose' : 'fell'} ${Math.abs(net)}% versus last month`)
  if (top) parts.push(`${top.department} is the largest cost at ${formatInr(top.gross)}`)
  return parts.join('. ') || undefined
}

/** Payroll charts for one month: stat tiles with month-on-month change, 12-month trend, cost breakdown and pay distribution. */
const PayrollAnalyticsSection = ({ month, year }: { month: number; year: number }) => {
  const period = { month, year }
  const { data, isLoading, error } = useQuery({
    queryKey: ['payroll', 'analytics', period],
    queryFn: () => fetchPayrollAnalytics(period.month, period.year),
    placeholderData: keepPreviousData,
  })

  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load payroll analytics.')} />

  const current = data?.trend[data.trend.length - 1]
  const noRun = !isLoading && !data?.runId
  const noRunEmpty = noRun
    ? {
        message: `No payroll run for ${data?.label ?? 'this month'}`,
        hint: 'Create and calculate the run to see this chart.',
      }
    : null
  const hasTrend = Boolean(data?.trend.some((t) => t.hasRun))

  return (
    <div className="space-y-6">
      <StatStrip
        loading={isLoading}
        items={[
          {
            label: 'Gross pay',
            value: current?.gross ?? 0,
            format: 'currency',
            chip: changeChip(data?.changes.gross),
            note: 'vs last month',
          },
          {
            label: 'Net pay',
            value: current?.net ?? 0,
            format: 'currency',
            chip: changeChip(data?.changes.net),
            note: 'vs last month',
          },
          {
            label: 'Deductions',
            value: current?.deductions ?? 0,
            format: 'currency',
            chip: changeChip(data?.changes.deductions, false),
            note: 'vs last month',
          },
          {
            label: 'Employer cost',
            value: current?.employerCost ?? 0,
            format: 'currency',
            chip: changeChip(data?.changes.employerCost, false),
            note: 'vs last month',
          },
        ]}
      />

      <ChartCard
        title="12-month payroll trend"
        insight={insightFor(data)}
        loading={isLoading}
        empty={
          !hasTrend
            ? {
                message: 'No payroll yet',
                hint: 'Monthly gross, net and employer cost appear once runs are calculated.',
              }
            : null
        }
        heightClass="h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data?.trend}>
            <defs>
              {[
                ['gross', SERIES.primary],
                ['net', SERIES.success],
                ['cost', SERIES.warning],
              ].map(([id, color]) => (
                <linearGradient key={id} id={`fill-${id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                  <stop offset="100%" stopColor={color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
            <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={compactInr} tick={axisTick} axisLine={false} tickLine={false} width={52} />
            <Tooltip formatter={(v) => formatInr(Number(v))} contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area
              type="monotone"
              dataKey="employerCost"
              name="Employer cost"
              stroke={SERIES.warning}
              strokeWidth={2}
              fill="url(#fill-cost)"
            />
            <Area
              type="monotone"
              dataKey="gross"
              name="Gross"
              stroke={SERIES.primary}
              strokeWidth={2}
              fill="url(#fill-gross)"
            />
            <Area
              type="monotone"
              dataKey="net"
              name="Net"
              stroke={SERIES.success}
              strokeWidth={2}
              fill="url(#fill-net)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-12">
        <ChartCard
          className="lg:col-span-7"
          title="Where the money goes"
          insight={`Share of total employer outlay for ${data?.label ?? 'the month'}.`}
          loading={isLoading}
          empty={noRunEmpty}
          heightClass="h-80"
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data?.composition}
                dataKey="value"
                nameKey="name"
                innerRadius="58%"
                outerRadius="82%"
                paddingAngle={2}
                stroke="none"
              >
                {data?.composition.map((_, i) => (
                  <Cell key={i} fill={DONUT_COLORS[i % DONUT_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => formatInr(Number(v))} contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
        <Card className="lg:col-span-5">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-on-surface-variant" />
            <h2 className="text-section-heading text-on-surface">Highest loss of pay</h2>
          </div>
          <p className="mt-0.5 text-xs text-on-surface-variant">
            Employees with the most LOP days in {data?.label ?? 'the month'}.
          </p>
          {isLoading ? null : !data?.topLop.length ? (
            <p className="mt-6 text-sm text-on-surface-variant">
              {noRun ? 'No run for this month.' : 'No loss of pay this month. '}
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {data.topLop.map((p) => (
                <li key={p.code}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="min-w-0 truncate font-medium text-on-surface">
                      {p.name} <span className="text-xs text-on-surface-variant">{p.department ?? ''}</span>
                    </span>
                    <span className="shrink-0 tabular-nums text-danger-text">
                      {p.days}d · {formatInr(p.value)}
                    </span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-container-high">
                    <GrowBar
                      className="h-full rounded-full bg-danger"
                      style={{ width: `${(p.days / data.topLop[0].days) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>
    </div>
  )
}

export default PayrollAnalyticsSection
