import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import RequirePermission from '../../components/layout/RequirePermission'
import Badge from '../../components/ui/Badge'
import PageHeader from '../../components/ui/PageHeader'
import { EmptyState, ErrorState } from '../../components/ui/States'
import { ListSkeleton } from '../../components/ui/Skeleton'
import Tabs from '../../components/ui/Tabs'
import { useAuth } from '../../context/AuthContext'
import { getApiErrorMessage, toastApiError } from '../../lib/api'
import {
  decideBankRequest,
  employeeLabel,
  fetchBankApprovals,
  revealBankRequest,
  type BankApprovalRow,
  type MaskedBankDetails,
} from '../../lib/bankDetailsApi'
import { formatDate } from '../../lib/format'

const TABS = [
  { id: 'PENDING', label: 'Pending' },
  { id: 'DECIDED', label: 'Decided' },
] as const
type TabId = (typeof TABS)[number]['id']

const Detail = ({ title, details, accountNumber }: { title: string; details: MaskedBankDetails | null; accountNumber?: string }) => (
  <div className="rounded-lg border border-border-base p-3">
    <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-on-surface-variant">{title}</p>
    {details ? (
      <dl className="space-y-1 text-sm">
        <div>
          <dt className="sr-only">Account holder</dt>
          <dd className="font-semibold text-on-surface">{details.accountHolderName}</dd>
        </div>
        <div className="text-on-surface-variant">
          {details.bankName}
          {details.branchName ? ` · ${details.branchName}` : ''}
        </div>
        <div className="font-mono text-on-surface">{accountNumber ?? details.accountNumberMasked}</div>
        <div className="text-on-surface-variant">
          {details.ifsc} · {details.accountType === 'SAVINGS' ? 'Savings' : 'Current'}
        </div>
      </dl>
    ) : (
      <p className="text-sm text-on-surface-variant">None on file</p>
    )}
  </div>
)

const RequestCard = ({ row }: { row: BankApprovalRow }) => {
  const queryClient = useQueryClient()
  const { profile } = useAuth()
  const [revealed, setRevealed] = useState<string | null>(null)
  const [note, setNote] = useState('')
  const isPending = row.status === 'PENDING'
  const isOwnRequest = row.requestedById === profile?.user.id

  const reveal = useMutation({
    mutationFn: () => revealBankRequest(row.id),
    onSuccess: (data) => setRevealed(data.accountNumber),
    onError: (error) => toastApiError(error, 'Could not show the full account number.'),
  })

  const decide = useMutation({
    mutationFn: (action: 'approve' | 'reject') => decideBankRequest(row.id, action, note.trim()),
    onSuccess: (_data, action) => {
      queryClient.invalidateQueries({ queryKey: ['bank-approvals'] })
      toast.success(action === 'approve' ? 'Bank details approved' : 'Bank details rejected')
    },
    onError: (error) => toastApiError(error, 'Could not save your decision.'),
  })

  return (
    <li className="rounded-xl border border-border-base bg-surface-container-lowest p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-body-semibold text-on-surface">
            {employeeLabel(row.employee)} <span className="text-on-surface-variant">· {row.employee.employeeCode}</span>
          </p>
          <p className="text-caption text-on-surface-variant">
            Requested by {row.requestedByName} on {formatDate(row.requestedAt)}
          </p>
        </div>
        <Badge status={row.status} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        <Detail title="Current" details={row.current} />
        <Detail title="Requested" details={row} accountNumber={revealed ?? undefined} />
      </div>

      {isPending ? (
        <div className="mt-4 space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => (revealed ? setRevealed(null) : reveal.mutate())}
              disabled={reveal.isPending}
              className="flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline disabled:opacity-60"
            >
              {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
              {revealed ? 'Hide full account number' : 'Show full account number'}
            </button>
            <span className="text-xs text-on-surface-variant">Viewing the full number is recorded in the audit log.</span>
          </div>

          {isOwnRequest ? (
            <p role="status" className="text-sm text-on-surface-variant">
              You requested this change, so someone else has to approve it.
            </p>
          ) : (
            <>
              <input
                className="w-full rounded-lg border border-border-base bg-surface-container-lowest px-3 py-2 text-sm text-on-surface focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                placeholder="Note (required to reject)"
                aria-label="Decision note"
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={decide.isPending}
                  onClick={() => decide.mutate('approve')}
                  className="rounded-md bg-success-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Approve
                </button>
                <button
                  type="button"
                  disabled={decide.isPending || !note.trim()}
                  title={note.trim() ? undefined : 'Add a note explaining why'}
                  onClick={() => decide.mutate('reject')}
                  className="rounded-md bg-danger-text px-3 py-1.5 text-xs font-bold text-on-primary hover:opacity-90 disabled:opacity-60"
                >
                  Reject
                </button>
              </div>
            </>
          )}
        </div>
      ) : (
        <p className="mt-4 text-sm text-on-surface-variant">
          {row.status === 'CANCELLED' ? 'Withdrawn' : 'Decided'} {row.decidedAt ? formatDate(row.decidedAt) : ''}
          {row.decidedByName ? ` by ${row.decidedByName}` : ''}
          {row.decisionNote ? ` — ${row.decisionNote}` : ''}
        </p>
      )}
    </li>
  )
}

const BankApprovalsPage = () => {
  const [tab, setTab] = useState<TabId>('PENDING')

  const { data, isLoading, error } = useQuery({
    queryKey: ['bank-approvals', tab],
    queryFn: async () => {
      if (tab === 'PENDING') return fetchBankApprovals('PENDING')
      const all = await fetchBankApprovals()
      return all.filter((row) => row.status !== 'PENDING')
    },
  })

  return (
    <RequirePermission permission="employee-bank-details:approve">
      <div className="flex flex-col gap-6">
        <PageHeader
          title="Bank Detail Approvals"
          subtitle="Check changes to where salary is paid before they reach payroll."
        />
        <Tabs tabs={TABS} value={tab} onChange={setTab} />

        {isLoading ? (
          <ListSkeleton rows={2} trailing label="Loading requests" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load requests.')} />
        ) : !data || data.length === 0 ? (
          <EmptyState message={tab === 'PENDING' ? 'No bank detail changes are waiting.' : 'Nothing decided yet.'} />
        ) : (
          <ul className="flex flex-col gap-4">
            {data.map((row) => (
              <RequestCard key={row.id} row={row} />
            ))}
          </ul>
        )}
      </div>
    </RequirePermission>
  )
}

export default BankApprovalsPage
