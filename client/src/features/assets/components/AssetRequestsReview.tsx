import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { toast } from 'sonner'
import { getApiErrorMessage, toastApiError } from '@/shared/api/client'
import {
  fetchAssetRequests,
  invalidateAssets,
  REQUEST_STATUS_LABEL,
  REQUEST_TYPE_LABEL,
  reviewAssetRequest,
  URGENCY_LABEL,
  type AssetRequestItem,
  type AssetRequestStatus,
} from '@/features/assets/api/assets'
import { formatDate } from '@/shared/utils/format'
import { Card } from '@/shared/components/ui/Card'
import { Modal } from '@/shared/components/ui/Modal'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import TableFooter from '@/shared/components/ui/TableFooter'
import { inputClass, labelClass, PAGE_SIZE, REQUEST_STATUS_STYLES, selectClass } from '@/features/assets/constants'

// What approving does, so the reviewer knows before clicking.
const APPROVE_EFFECT: Record<AssetRequestItem['requestType'], string> = {
  NEW_ASSET: 'Approving records the decision. Assign a unit from stock afterwards.',
  REPLACEMENT: 'Approving records the decision. Take the old unit back and assign a new one afterwards.',
  REPORT_ISSUE: 'Approving sends the asset for repair right away.',
  RETURN: 'Approving takes the asset back into stock right away.',
}

interface Decision {
  request: AssetRequestItem
  decision: 'approve' | 'reject'
}

const AssetRequestsReview = () => {
  const queryClient = useQueryClient()
  const [status, setStatus] = useState<'' | AssetRequestStatus>('PENDING')
  const [page, setPage] = useState(1)
  const [pending, setPending] = useState<Decision | null>(null)
  const [comments, setComments] = useState('')

  const { data, isLoading, error } = useQuery({
    queryKey: ['asset-requests', 'list', { status, page }],
    queryFn: () => fetchAssetRequests({ status: status || undefined, page, limit: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  })

  const mutation = useMutation({
    mutationFn: ({ request, decision }: Decision) =>
      reviewAssetRequest(request.id, decision, comments.trim() || undefined),
    onSuccess: (request) => {
      invalidateAssets(queryClient)
      toast.success(`Request ${REQUEST_STATUS_LABEL[request.status].toLowerCase()}`)
      setPending(null)
      setComments('')
    },
    onError: (err) => toastApiError(err, 'Could not review the request.'),
  })

  const items = data?.items ?? []
  const total = data?.total ?? 0
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value as '' | AssetRequestStatus)
            setPage(1)
          }}
          className={selectClass}
        >
          <option value="">All Requests</option>
          {Object.entries(REQUEST_STATUS_LABEL).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>

      <Card className="p-0">
        {isLoading ? (
          <TableSkeleton columns={5} label="Loading requests" />
        ) : error ? (
          <ErrorState message={getApiErrorMessage(error, 'Could not load requests.')} />
        ) : items.length === 0 ? (
          <EmptyState message="No requests to show." />
        ) : (
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
                <tr>
                  <th className="px-5 py-3">Employee</th>
                  <th className="px-5 py-3">Request</th>
                  <th className="px-5 py-3">Urgency</th>
                  <th className="px-5 py-3">Requested</th>
                  <th className="px-5 py-3">Status</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-base">
                {items.map((request) => (
                  <tr key={request.id} className="align-top hover:bg-primary/5">
                    <td className="px-5 py-3">
                      <p className="font-medium text-on-surface">{request.employee.name}</p>
                      <p className="text-xs text-on-surface-variant">
                        {[request.employee.employeeCode, request.employee.department?.name].filter(Boolean).join(' · ')}
                      </p>
                    </td>
                    <td className="max-w-xs px-5 py-3">
                      <p className="font-semibold text-on-surface">
                        {REQUEST_TYPE_LABEL[request.requestType]}
                        {request.asset ? ` · ${request.asset.name} (${request.asset.assetTag})` : ''}
                        {request.category ? ` · ${request.category.name}` : ''}
                      </p>
                      <p className="text-xs text-on-surface-variant">{request.reason}</p>
                      {request.reviewComments && (
                        <p className="mt-1 text-xs italic text-on-surface-variant">
                          Reviewer: {request.reviewComments}
                        </p>
                      )}
                    </td>
                    <td className="px-5 py-3 text-on-surface-variant">{URGENCY_LABEL[request.urgency]}</td>
                    <td className="px-5 py-3 text-on-surface-variant">{formatDate(request.requestedAt)}</td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${REQUEST_STATUS_STYLES[request.status]}`}
                      >
                        {REQUEST_STATUS_LABEL[request.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right">
                      {request.status === 'PENDING' && (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => setPending({ request, decision: 'approve' })}
                            className="rounded-control border border-success/30 px-3 py-1.5 text-xs font-bold text-success-text transition hover:bg-success/10"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={() => setPending({ request, decision: 'reject' })}
                            className="rounded-control border border-danger/30 px-3 py-1.5 text-xs font-bold text-danger-text transition hover:bg-danger/10"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        <TableFooter
          total={total}
          rangeStart={total === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1}
          rangeEnd={Math.min(currentPage * PAGE_SIZE, total)}
          noun="requests"
          page={currentPage}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </Card>

      {pending && (
        <Modal
          title={pending.decision === 'approve' ? 'Approve Request' : 'Reject Request'}
          subtitle={`${REQUEST_TYPE_LABEL[pending.request.requestType]} from ${pending.request.employee.name}`}
          onClose={() => setPending(null)}
          widthClassName="max-w-md"
        >
          {pending.decision === 'approve' && (
            <p className="mb-3 text-sm text-on-surface-variant">{APPROVE_EFFECT[pending.request.requestType]}</p>
          )}
          <label className={labelClass}>Comments (optional)</label>
          <textarea value={comments} onChange={(e) => setComments(e.target.value)} rows={3} className={inputClass} />
          <div className="mt-5 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setPending(null)}
              className="rounded-control px-4 py-2 text-sm font-semibold text-on-surface-variant transition hover:bg-surface-container-low"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => mutation.mutate(pending)}
              disabled={mutation.isPending}
              className={`rounded-control px-4 py-2 text-sm font-semibold text-on-primary transition disabled:opacity-50 ${
                pending.decision === 'approve'
                  ? 'bg-primary hover:bg-primary-container'
                  : 'bg-danger-text hover:opacity-90'
              }`}
            >
              {mutation.isPending ? 'Saving...' : pending.decision === 'approve' ? 'Approve' : 'Reject'}
            </button>
          </div>
        </Modal>
      )}
    </div>
  )
}

export default AssetRequestsReview
