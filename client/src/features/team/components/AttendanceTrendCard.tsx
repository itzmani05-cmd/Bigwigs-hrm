import { lazy } from 'react'
import { hasAttendanceTrend } from '@/shared/utils/chartData'
import type { AttendanceTrendWeek } from '@/features/team/api/team'
import { Card, CardHeader } from '@/shared/components/ui/Card'
import LazyChart from '@/shared/components/ui/LazyChart'
import { ChartEmpty } from '@/shared/components/ui/States'

const AttendanceTrendChart = lazy(() => import('./AttendanceTrendChart'))

const AttendanceTrendCard = ({ trend }: { trend: AttendanceTrendWeek[] }) => {
  const latest = trend.at(-1)

  return (
    <Card>
      <CardHeader
        title="Team Attendance Trend"
        subtitle="Days attended vs expected working days, last 6 weeks."
        action={
          <div className="text-right">
            <p className="text-xl font-bold leading-tight text-on-surface">
              {latest?.rate != null ? `${latest.rate}%` : '—'}
            </p>
            <p className="text-xs text-on-surface-variant">this week</p>
          </div>
        }
      />
      {hasAttendanceTrend(trend) ? (
        <LazyChart heightClass="h-64">
          <AttendanceTrendChart trend={trend} />
        </LazyChart>
      ) : (
        <ChartEmpty
          message="No attendance recorded yet"
          hint="Weekly attendance shows here once your team starts checking in."
          heightClass="h-64"
        />
      )}
    </Card>
  )
}

export default AttendanceTrendCard
