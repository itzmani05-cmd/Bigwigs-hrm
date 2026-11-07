import { Box, CheckCircle2, Clock, Wrench } from 'lucide-react'
import StatTile from '../ui/StatTile'

interface MyAssetsStats {
  totalAssigned: number
  inUse: number
  underService: number
  returnPending: number
}

const MyAssetsStatsRow = ({ stats }: { stats: MyAssetsStats }) => (
  <div className="grid grid-cols-2 gap-gutter lg:grid-cols-4">
    <StatTile icon={Box} value={stats.totalAssigned} label="Total Assigned" />
    <StatTile icon={CheckCircle2} tone="success" value={stats.inUse} label="In Use" />
    <StatTile icon={Wrench} tone="neutral" value={stats.underService} label="Under Service" />
    <StatTile icon={Clock} tone="warning" value={stats.returnPending} label="Return Pending" />
  </div>
)

export default MyAssetsStatsRow
