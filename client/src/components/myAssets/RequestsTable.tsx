import { REQUEST_STATUS_LABEL, REQUEST_TYPE_LABEL, type AssetRequestItem } from '../../lib/assetsApi'
import { formatDate } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState } from '../ui/States'
import { REQUEST_STATUS_STYLES } from './constants'

interface RequestsTableProps {
  requests: AssetRequestItem[]
  onCancel: (request: AssetRequestItem) => void
}

const RequestsTable = ({ requests, onCancel }: RequestsTableProps) => (
  <Card className="p-0">
    <div className="p-5 pb-0">
      <CardHeader title="My Requests" subtitle="Track the status of your asset requests." />
    </div>
    {requests.length === 0 ? (
      <div className="p-5 pt-0">
        <EmptyState message="You haven't raised any asset requests yet." />
      </div>
    ) : (
      <div className="overflow-x-auto table-scroll">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
            <tr>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Details</th>
              <th className="px-5 py-3">Requested Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base">
            {requests.map((request) => (
              <tr key={request.id} className="align-top hover:bg-surface-container-low">
                <td className="px-5 py-3 font-semibold text-on-surface">{REQUEST_TYPE_LABEL[request.requestType]}</td>
                <td className="px-5 py-3 text-on-surface-variant">
                  {request.asset ? `${request.asset.name} — ` : request.category ? `${request.category.name} — ` : ''}
                  {request.reason}
                  {request.reviewComments && <p className="mt-1 text-xs italic">Reviewer: {request.reviewComments}</p>}
                </td>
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
                    <button
                      type="button"
                      onClick={() => onCancel(request)}
                      className="rounded-control border border-border-base px-3 py-1.5 text-xs font-bold text-on-surface-variant transition hover:bg-surface-container-low"
                    >
                      Cancel
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </Card>
)

export default RequestsTable
