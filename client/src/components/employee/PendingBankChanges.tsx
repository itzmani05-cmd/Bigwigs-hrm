import { useQuery } from '@tanstack/react-query'
import { Landmark } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { employeeLabel, fetchBankApprovals } from '../../lib/bankDetailsApi'
import { formatDate } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'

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
    <Card>
      <CardHeader
        title={`${pending.length} bank detail change${pending.length > 1 ? 's' : ''} awaiting approval`}
        subtitle="Open the employee's profile → Profile tab → Bank Details to approve or reject."
        action={<Landmark size={18} className="text-warning-text" aria-hidden="true" />}
      />
      <ul className="divide-y divide-border-base">
        {pending.map((row) => (
          <li key={row.id}>
            <Link
              to={`/employees/${row.employee.id}`}
              className="flex items-center justify-between gap-3 py-2.5 text-sm transition-colors hover:text-primary"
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
    </Card>
  )
}

export default PendingBankChanges
