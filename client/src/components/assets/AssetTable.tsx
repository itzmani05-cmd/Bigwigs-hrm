import { Card } from '../ui/Card'
import { EmptyState } from '../ui/States'
import TableFooter from '../ui/TableFooter'
import AssetRowActionsMenu from './AssetRowActionsMenu'
import { CATEGORY_META, STATUS_STYLES } from './constants'
import type { Asset } from './types'

interface AssetTableProps {
  assets: Asset[]
  selectedId: string | null
  total: number
  rangeStart: number
  rangeEnd: number
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onSelect: (id: string) => void
  onMarkReturned: (id: string) => void
  onSendForRepair: (id: string) => void
  onRetire: (id: string) => void
}

const AssetTable = ({
  assets,
  selectedId,
  total,
  rangeStart,
  rangeEnd,
  page,
  totalPages,
  onPageChange,
  onSelect,
  onMarkReturned,
  onSendForRepair,
  onRetire,
}: AssetTableProps) => (
  <Card className="p-0">
    {assets.length === 0 ? (
      <EmptyState message="No assets found." />
    ) : (
      <div className="overflow-x-auto table-scroll">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
            <tr>
              <th className="px-5 py-3">Asset Name</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Assigned To</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-base">
            {assets.map((asset) => {
              const meta = CATEGORY_META[asset.category]
              const isSelected = asset.id === selectedId
              return (
                <tr
                  key={asset.id}
                  onClick={() => onSelect(asset.id)}
                  className={`cursor-pointer transition hover:bg-surface-container-low ${isSelected ? 'bg-primary/5' : ''}`}
                >
                  <td className="px-5 py-3">
                    <p className="font-semibold text-on-surface">{asset.name}</p>
                    <p className="truncate text-xs text-on-surface-variant">{asset.specs}</p>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${meta.tone}`}>
                      {asset.category}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    {asset.assignedTo ? (
                      <div className="min-w-0">
                        <p className="truncate font-medium text-on-surface">{asset.assignedTo.name}</p>
                        <p className="truncate text-xs text-on-surface-variant">{asset.assignedTo.role}</p>
                      </div>
                    ) : (
                      <span className="text-on-surface-variant">—</span>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
                      {asset.status}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                    <AssetRowActionsMenu
                      asset={asset}
                      onView={() => onSelect(asset.id)}
                      onMarkReturned={() => onMarkReturned(asset.id)}
                      onSendForRepair={() => onSendForRepair(asset.id)}
                      onRetire={() => onRetire(asset.id)}
                    />
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    )}

    <TableFooter
      total={total}
      rangeStart={rangeStart}
      rangeEnd={rangeEnd}
      noun="assets"
      page={page}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  </Card>
)

export default AssetTable
