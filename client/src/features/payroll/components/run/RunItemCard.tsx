import type { RunItemRow } from '@/features/payroll/api/payroll'
import { formatInr } from '@/features/payroll/api/payroll'
import { EmployeeCell } from '@/features/payroll/components/ui'
import Badge from '@/shared/components/ui/Badge'

interface RunItemCardProps {
  item: RunItemRow
  index: number
  isFinalized: boolean
  onSelect: (itemId: string) => void
}

/** Below desktop width: one tappable card per employee instead of a cut-off table. */
export const RunItemCard = ({ item, index, isFinalized, onSelect }: RunItemCardProps) => (
  <li
    onClick={() => onSelect(item.id)}
    className="cursor-pointer px-4 py-3 transition-colors hover:bg-surface-container-low"
  >
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <EmployeeCell name={item.employee.name} sub={item.employee.employeeCode} index={index} />
        <p className="mt-1 pl-11 text-xs text-on-surface-variant">
          {[item.employee.department?.name, item.employee.shift?.name].filter(Boolean).join(' · ') || '—'}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        <Badge status={item.status} />
        {isFinalized && item.payment && <Badge status={item.payment.status} />}
      </div>
    </div>
    <dl className="mt-2 grid grid-cols-3 gap-x-3 text-xs tabular-nums">
      <div>
        <dt className="text-on-surface-variant">Paid days</dt>
        <dd className="text-on-surface">
          {item.paidDays}
          {item.lopDays > 0 && <span className="ml-1 text-danger-text">({item.lopDays} LOP)</span>}
        </dd>
      </div>
      <div>
        <dt className="text-on-surface-variant">Gross / Deductions</dt>
        <dd className="text-on-surface">
          {formatInr(item.totalEarnings)} / {formatInr(item.totalDeductions)}
        </dd>
      </div>
      <div>
        <dt className="text-on-surface-variant">Net salary</dt>
        <dd className="font-semibold text-on-surface">
          {formatInr(item.netSalary)}
          {item.adjustmentCount > 0 && (
            <span className="ml-1 font-normal text-info-text">+{item.adjustmentCount} adj.</span>
          )}
        </dd>
      </div>
    </dl>
  </li>
)
