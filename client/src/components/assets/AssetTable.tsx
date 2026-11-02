import type { AssetListItem } from '../../lib/assetsApi'
import { ASSET_STATUS_LABEL, assetSpecLine } from '../../lib/assetsApi'
import { Card } from '../ui/Card'
import { EmptyState } from '../ui/States'
import { TableSkeleton } from '../ui/Skeleton'
import TableFooter from '../ui/TableFooter'
import { availableActions } from './assetActions'
import AssetRowActionsMenu from './AssetRowActionsMenu'
import { categoryMeta, STATUS_STYLES } from './constants'
import type { AssetAction } from './types'
import { useAssetAccess } from './useAssetAccess'

interface AssetTableProps {
  assets: AssetListItem[]
  loading: boolean
  selectedId: string | null
  total: number
  rangeStart: number
  rangeEnd: number
  page: number
  totalPages: number
  onPageChange: (page: number) => void
  onSelect: (id: string) => void
  onAction: (asset: AssetListItem, action: AssetAction) => void
}

const AssetTable = ({
  assets,
  loading,
  selectedId,
  total,
  rangeStart,
  rangeEnd,
  page,
  totalPages,
  onPageChange,
  onSelect,
  onAction,
}: AssetTableProps) => {
  const can = useAssetAccess()

  return (
    <Card className="p-0">
      {loading ? (
        <TableSkeleton columns={6} label="Loading assets" />
      ) : assets.length === 0 ? (
        <EmptyState message="No assets found." hint="Try a different search or filter." />
      ) : (
        <div className="overflow-x-auto table-scroll">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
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
                const holder = asset.currentAssignment?.employee
                return (
                  <tr
                    key={asset.id}
                    onClick={() => onSelect(asset.id)}
                    className={`cursor-pointer transition hover:bg-surface-container-low ${asset.id === selectedId ? 'bg-primary/5' : ''}`}
                  >
                    <td className="px-5 py-3">
                      <p className="font-semibold text-on-surface">{asset.name}</p>
                      <p className="truncate text-xs text-on-surface-variant">
                        {asset.assetTag} · {assetSpecLine(asset)}
                      </p>
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${categoryMeta(asset.category.code).tone}`}
                      >
                        {asset.category.name}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      {holder ? (
                        <div className="min-w-0">
                          <p className="truncate font-medium text-on-surface">{holder.name}</p>
                          <p className="truncate text-xs text-on-surface-variant">
                            {holder.designation?.name ?? holder.employeeCode}
                          </p>
                        </div>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}>
                        {ASSET_STATUS_LABEL[asset.status]}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <AssetRowActionsMenu
                        actions={availableActions(asset, can)}
                        onView={() => onSelect(asset.id)}
                        onAction={(action) => onAction(asset, action)}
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
}

export default AssetTable
