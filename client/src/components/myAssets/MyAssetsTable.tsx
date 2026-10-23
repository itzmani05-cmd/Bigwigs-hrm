import { assetSpecLine, type MyAsset } from '../../lib/assetsApi'
import { formatDate } from '../../lib/format'
import { Card, CardHeader } from '../ui/Card'
import { EmptyState } from '../ui/States'
import { myAssetStatus } from './constants'

interface MyAssetsTableProps {
  assets: MyAsset[]
  onViewDetails: (id: string) => void
}

const MyAssetsTable = ({ assets, onViewDetails }: MyAssetsTableProps) => (
  <Card className="p-0">
    <div className="p-5 pb-0">
      <CardHeader title="My Assigned Assets" subtitle="Assets currently issued to you." />
    </div>
    {assets.length === 0 ? (
      <div className="p-5 pt-0">
        <EmptyState message="No assets are currently assigned to you." />
      </div>
    ) : (
      <div className="overflow-x-auto table-scroll">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-base bg-surface-container-low/50 text-xs font-semibold uppercase text-on-surface-variant">
            <tr>
              <th className="px-5 py-3">Asset</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Assigned Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base">
            {assets.map((asset) => {
              const status = myAssetStatus(asset)
              return (
                <tr key={asset.id} className="hover:bg-surface-container-low">
                  <td className="px-5 py-3">
                    <p className="font-semibold text-on-surface">{asset.name}</p>
                    <p className="truncate text-xs text-on-surface-variant">{assetSpecLine(asset)}</p>
                  </td>
                  <td className="px-5 py-3 text-on-surface-variant">{asset.category.name}</td>
                  <td className="px-5 py-3 text-on-surface-variant">{formatDate(asset.assignedDate)}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`}>
                      {status.label}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => onViewDetails(asset.id)}
                      className="rounded-control border border-primary/30 px-3 py-1.5 text-xs font-bold text-primary transition hover:bg-primary/10"
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )}
  </Card>
)

export default MyAssetsTable
