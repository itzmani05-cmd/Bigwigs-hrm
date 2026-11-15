import { useQuery } from '@tanstack/react-query'
import { TrendingDown, UserMinus, UserPlus, Users } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ComposedChart,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import StatTile from '../ui/StatTile'
import { ErrorState } from '../ui/States'
import { getApiErrorMessage } from '../../lib/api'
import { fetchHeadcountAnalytics } from '../../lib/analyticsApi'
import ChartCard, { axisTick, gridStroke, SERIES, tooltipStyle } from './ChartCard'

const PALETTE = [SERIES.primary, SERIES.tertiary, SERIES.secondary, SERIES.success, SERIES.warning, SERIES.info, SERIES.danger]

/** Headcount charts: joiners, leavers, attrition and the workforce mix. */
const HeadcountAnalyticsSection = () => {
  const { data, isLoading, error } = useQuery({ queryKey: ['analytics', 'headcount'], queryFn: () => fetchHeadcountAnalytics(12) })
  if (error) return <ErrorState message={getApiErrorMessage(error, 'Could not load headcount analytics.')} />

  const s = data?.summary
  const first = data?.trend[0]
  const last = data?.trend[data.trend.length - 1]
  const growth = first && last && first.headcount ? Math.round(((last.headcount - first.headcount) / first.headcount) * 1000) / 10 : null
  const topDept = data?.byDepartment[0]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
        <StatTile label="Headcount" icon={Users} value={`${s?.headcount ?? 0}`} spark={data?.trend.map((t) => t.headcount)} loading={isLoading} />
        <StatTile label="Joined this month" icon={UserPlus} tone="success" value={`${s?.joinersThisMonth ?? 0}`} spark={data?.trend.map((t) => t.joiners)} loading={isLoading} />
        <StatTile label="Left this month" icon={UserMinus} tone="warning" value={`${s?.leaversThisMonth ?? 0}`} sublabel={`${s?.exitsThisYear ?? 0} this year`} spark={data?.trend.map((t) => t.leavers)} loading={isLoading} />
        <StatTile label="Attrition (year)" icon={TrendingDown} tone="danger" value={`${s?.attritionRateYear ?? 0}%`} sublabel={`${s?.attritionRateThisMonth ?? 0}% this month`} loading={isLoading} />
      </div>

      <ChartCard
        title="Headcount, joiners and leavers"
        insight={growth !== null ? `Headcount ${growth >= 0 ? 'grew' : 'shrank'} ${Math.abs(growth)}% over the last 12 months.` : undefined}
        loading={isLoading}
        heightClass="h-80"
      >
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart data={data?.trend}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
            <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
            <YAxis yAxisId="move" allowDecimals={false} tick={axisTick} axisLine={false} tickLine={false} width={28} />
            <YAxis yAxisId="total" orientation="right" allowDecimals={false} tick={axisTick} axisLine={false} tickLine={false} width={32} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar yAxisId="move" dataKey="joiners" name="Joiners" fill={SERIES.success} barSize={14} radius={[4, 4, 0, 0]} />
            <Bar yAxisId="move" dataKey="leavers" name="Leavers" fill={SERIES.danger} barSize={14} radius={[4, 4, 0, 0]} />
            <Line yAxisId="total" type="monotone" dataKey="headcount" name="Headcount" stroke={SERIES.primary} strokeWidth={2.5} dot={{ r: 3 }} />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
        <ChartCard title="Monthly attrition rate" insight="Leavers as a share of average headcount." loading={isLoading}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data?.trend}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} vertical={false} />
              <XAxis dataKey="label" tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis unit="%" tick={axisTick} axisLine={false} tickLine={false} width={40} />
              <Tooltip contentStyle={tooltipStyle} formatter={(v) => `${v}%`} />
              <Line type="monotone" dataKey="attritionRate" name="Attrition" stroke={SERIES.danger} strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard
          title="Headcount by department"
          insight={topDept ? `${topDept.name} is the largest team with ${topDept.value} people.` : undefined}
          loading={isLoading}
          empty={!isLoading && !data?.byDepartment.length ? { message: 'No employees yet' } : null}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data?.byDepartment} layout="vertical" barSize={16} margin={{ left: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} horizontal={false} />
              <XAxis type="number" allowDecimals={false} tick={axisTick} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={axisTick} axisLine={false} tickLine={false} width={104} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" name="Employees" fill={SERIES.primary} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-gutter lg:grid-cols-2">
        {[
          { title: 'By employment type', rows: data?.byType },
          { title: 'By status', rows: data?.byStatus },
        ].map(({ title, rows }) => (
          <ChartCard key={title} title={title} loading={isLoading} empty={!isLoading && !rows?.length ? { message: 'No data' } : null}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={rows} dataKey="value" nameKey="name" innerRadius="55%" outerRadius="80%" paddingAngle={2} stroke="none">
                  {rows?.map((_, i) => (
                    <Cell key={i} fill={PALETTE[i % PALETTE.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        ))}
      </div>
    </div>
  )
}

export default HeadcountAnalyticsSection
