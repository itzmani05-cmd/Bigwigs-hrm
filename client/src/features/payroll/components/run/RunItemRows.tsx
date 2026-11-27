import type { RunItemRow } from '@/features/payroll/api/payroll'
import { formatInr } from '@/features/payroll/api/payroll'
import { EmployeeCell } from '@/features/payroll/components/ui'
import Badge from '@/shared/components/ui/Badge'
import { tdClass, trClass } from '@/shared/components/ui/tableStyles'

interface RunItemTableRowProps {
  item: RunItemRow
  index: number
  isFinalized: boolean
  onSelect: (itemId: string) => void
}

export const RunItemTableRow = ({ item, index, isFinalized, onSelect }: RunItemTableRowProps) => (
  <tr onClick={() => onSelect(item.id)} className={`${trClass} cursor-pointer`}>
    <td className={tdClass}>
      <EmployeeCell name={item.employee.name} sub={item.employee.employeeCode} index={index} />
    </td>
    <td className={`${tdClass} whitespace-nowrap text-on-surface-variant`}>{item.employee.department?.name ?? '—'}</td>
    <td className={`${tdClass} whitespace-nowrap text-on-surface-variant`}>{item.employee.shift?.name ?? '—'}</td>
    <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
      {item.paidDays}
      {item.lopDays > 0 && <span className="ml-1 text-xs text-danger-text">({item.lopDays} LOP)</span>}
    </td>
    <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
      {formatInr(item.totalEarnings)}
    </td>
    <td className={`${tdClass} whitespace-nowrap text-right tabular-nums text-on-surface-variant`}>
      {formatInr(item.totalDeductions)}
    </td>
    <td className={`${tdClass} whitespace-nowrap text-right font-semibold tabular-nums text-on-surface`}>
      {formatInr(item.netSalary)}
      {item.adjustmentCount > 0 && (
        <span className="ml-1 text-xs font-normal text-info-text">+{item.adjustmentCount} adj.</span>
      )}
    </td>
    <td className={tdClass}>
      <Badge status={item.status} />
    </td>
    {isFinalized && (
      <td className={tdClass}>
        {item.payment ? (
          <Badge status={item.payment.status} />
        ) : (
          <span className="text-xs text-on-surface-variant">—</span>
        )}
      </td>
    )}
  </tr>
)
