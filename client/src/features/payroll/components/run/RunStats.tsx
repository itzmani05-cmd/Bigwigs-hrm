import { formatInr, type RunDetail } from '@/features/payroll/api/payroll'
import StatStrip from '@/shared/components/ui/StatStrip'

export const RunStats = ({ run }: { run: RunDetail }) => (
  <StatStrip
    items={[
      {
        label: 'Employees',
        value: run.employees,
        chip: run.itemCounts.hold ? { text: `${run.itemCounts.hold} on hold`, tone: 'bad' } : undefined,
        note: run.readiness ? `${run.readiness.eligibleEmployees} eligible` : undefined,
      },
      { label: 'Net salary', value: run.netSalary, format: 'currency', note: `Gross ${formatInr(run.totalEarnings)}` },
      { label: 'Deductions', value: run.totalDeductions, format: 'currency', note: 'PF, ESI, PT, TDS, recoveries' },
      {
        label: 'Employer cost',
        value: run.employerCost,
        format: 'currency',
        note: `Contributions ${formatInr(run.totalEmployerContributions)}`,
      },
    ]}
  />
)
