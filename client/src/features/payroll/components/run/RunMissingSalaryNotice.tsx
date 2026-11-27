import type { MissingSalary } from '@/features/payroll/api/payroll'
import NoticeStrip from '@/shared/components/ui/NoticeStrip'
import { Link } from 'react-router-dom'

export const RunMissingSalaryNotice = ({ missing }: { missing: MissingSalary[] }) => (
  <NoticeStrip title={`${missing.length} active employee(s) have no salary and won't be paid in this run`}>
    <p className="mt-1 text-sm text-on-surface-variant">
      {missing
        .slice(0, 6)
        .map((m) => m.name)
        .join(', ')}
      {missing.length > 6 ? ` and ${missing.length - 6} more` : ''}.{' '}
      <Link to="/payroll/employees?inPayroll=false" className="font-semibold text-primary hover:underline">
        Add them to payroll
      </Link>
    </p>
  </NoticeStrip>
)
