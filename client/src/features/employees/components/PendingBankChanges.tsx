import { useQuery } from '@tanstack/react-query'
import { Landmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/shared/context/AuthContext'
import { employeeLabel, fetchBankApprovals } from '@/features/employees/api/bankDetails'
import { formatDate } from '@/shared/utils/format'
import NoticeStrip from '@/shared/components/ui/NoticeStrip'

/**
 * Approvers' to-do list: bank detail changes waiting on a decision, each
 * linking to the employee's profile where they are approved or rejected.
 * Hidden when there is nothing to review or the viewer can't approve.
 */
const PendingBankChanges = () => {
  const { hasPermission, profile } = useAuth()
  const canApprove = hasPermission('employee-bank-details:approve')

  const { data } = useQuery({
    queryKey: ['bank-approvals', 'PENDING'],
    queryFn: () => fetchBankApprovals('PENDING'),
    enabled: canApprove,
  })

  // You can't approve your own change, so it isn't a task for you.
  const pending = (data ?? []).filter((row) => row.requestedById !== profile?.user.id)
  if (!canApprove || pending.length === 0) return null

  return (
    <NoticeStrip
      icon={Landmark}
      title={`${pending.length} bank detail change${pending.length > 1 ? 's' : ''} awaiting approval`}
      hint="Open the employee's profile → Profile tab → Bank Details to approve or reject."
    >
      <ul className="mt-1.5 divide-y divide-warning/15">
        {pending.map((row) => (
          <li key={row.id}>
            <Link
              to={`/employees/${row.employee.id}`}
              className="flex items-center justify-between gap-3 py-1.5 text-sm transition-colors hover:text-primary"
            >
              <span className="font-semibold text-on-surface">
                {employeeLabel(row.employee)}{' '}
                <span className="font-normal text-on-surface-variant">· {row.employee.employeeCode}</span>
              </span>
              <span className="shrink-0 text-xs text-on-surface-variant">Requested {formatDate(row.requestedAt)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </NoticeStrip>
  )
}

export default PendingBankChanges
