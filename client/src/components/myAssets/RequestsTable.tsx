import { Card, CardHeader } from '../ui/Card'
import { EmptyState } from '../ui/States'
import { REQUEST_STATUS_STYLES } from './constants'
import type { AssetRequest } from './types'

const RequestsTable = ({ requests }: { requests: AssetRequest[] }) => (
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
          <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
            <tr>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Details</th>
              <th className="px-5 py-3">Requested Date</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base">
            {requests.map((request) => (
              <tr key={request.id} className="hover:bg-surface-container-low">
                <td className="px-5 py-3 font-semibold text-on-surface">{request.type}</td>
                <td className="px-5 py-3 text-on-surface-variant">
                  {request.assetName ? `${request.assetName} — ` : ''}
                  {request.reason}
                </td>
                <td className="px-5 py-3 text-on-surface-variant">{request.requestedDate}</td>
                <td className="px-5 py-3">
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${REQUEST_STATUS_STYLES[request.status]}`}
                  >
                    {request.status}
                  </span>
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
