import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import type { AssetListItem } from '@/features/assets/api/assets'
import { ASSET_STATUS_LABEL, assetSpecLine } from '@/features/assets/api/assets'
import { employeePhotoSrc } from '@/shared/utils/employeePhoto'
import { formatDate } from '@/shared/utils/format'
import { format } from 'date-fns'
import { Crossfade } from '@/shared/components/anim/Skeleton'
import Avatar from '@/shared/components/ui/Avatar'
import { Card } from '@/shared/components/ui/Card'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import TableFooter from '@/shared/components/ui/TableFooter'
import { availableActions } from '@/features/assets/utils/assetActions'
import AssetRowActionsMenu from './AssetRowActionsMenu'
import { categoryMeta, STATUS_COLOR, STATUS_STYLES } from '@/features/assets/constants'
import type { AssetAction } from '@/features/assets/types'
import { useAssetAccess } from '@/features/assets/hooks/useAssetAccess'

interface AssetTableProps {
  assets: AssetListItem[]
  loading: boolean
  error?: string
  /** Tabs and filters, drawn at the top of the card. */
  toolbar?: ReactNode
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

const DAY_MS = 86_400_000

/** "Till Jan 2029", amber inside 90 days, red "Expired Jan 2025"; "Not applicable" when none was recorded. */
const warrantyCell = (asset: AssetListItem) => {
  if (!asset.warrantyExpiresAt) return <span className="text-on-surface-variant">Not applicable</span>
  const when = new Date(asset.warrantyExpiresAt)
  const month = format(when, 'MMM yyyy')
  const daysLeft = Math.ceil((when.getTime() - Date.now()) / DAY_MS)
  if (daysLeft < 0) return <span className="font-medium text-danger-text">Expired {month}</span>
  if (daysLeft <= 90) return <span className="font-medium text-warning-text">Till {month}</span>
  return <span className="font-medium text-on-surface">Till {month}</span>
}

const AssetTable = ({
  assets,
  loading,
  error,
  toolbar,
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
    <Card className="overflow-hidden p-0">
      {toolbar && <div className="flex flex-col gap-3 px-4 py-3">{toolbar}</div>}
      {error ? (
        <div className="p-4">
          <ErrorState message={error} />
        </div>
      ) : (
        <Crossfade loading={loading} skeleton={<TableSkeleton columns={6} label="Loading assets" />}>
          {assets.length === 0 ? (
            <EmptyState message="No assets found." hint="Try a different search or filter." />
          ) : (
            <div className="table-scroll overflow-x-auto">
              <table className="w-full min-w-[860px] text-left text-sm">
                <thead className="border-y border-border-base bg-page/70 text-[11px] font-semibold uppercase tracking-wide text-on-surface-variant">
                  <tr>
                    <th className="px-5 py-3">Asset</th>
                    <th className="px-5 py-3">Assigned to</th>
                    <th className="px-5 py-3">Since</th>
                    <th className="px-5 py-3">Warranty</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3 text-right">
                      <span className="sr-only">Actions</span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-base">
                  {assets.map((asset) => {
                    const holder = asset.currentAssignment?.employee
                    const CategoryIcon = categoryMeta(asset.category.code).icon
                    const repair = asset.openMaintenance
                    const since =
                      asset.currentAssignment?.assignedDate ??
                      repair?.reportedAt ??
                      (asset.status === 'RETIRED' ? asset.updatedAt : null)
                    return (
                      <tr
                        key={asset.id}
                        onClick={() => onSelect(asset.id)}
                        className={`cursor-pointer transition hover:bg-page/60 ${asset.id === selectedId ? 'bg-primary/5' : ''}`}
                      >
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control bg-page text-on-surface-variant">
                              <CategoryIcon size={18} aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                              <p className="truncate font-semibold text-on-surface">{asset.name}</p>
                              <p className="truncate text-xs text-on-surface-variant">
                                {asset.assetTag} · {asset.category.name} · {assetSpecLine(asset)}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3">
                          {holder ? (
                            <div className="flex items-center gap-2.5">
                              <Avatar
                                name={holder.name}
                                src={employeePhotoSrc(holder.id, holder.profilePhotoUrl)}
                                size="xs"
                              />
                              <div className="min-w-0">
                                <p className="truncate font-medium text-on-surface">{holder.name}</p>
                                <p className="truncate text-xs text-on-surface-variant">
                                  {holder.designation?.name ?? holder.employeeCode}
                                </p>
                              </div>
                            </div>
                          ) : asset.status === 'IN_STOCK' && can.assign ? (
                            <button
                              type="button"
                              onClick={(event) => {
                                event.stopPropagation()
                                onAction(asset, 'assign')
                              }}
                              className="inline-flex items-center gap-1.5 rounded-full border border-border-base px-3.5 py-1.5 text-sm font-semibold text-on-surface transition hover:border-primary hover:text-primary"
                            >
                              <Plus size={14} /> Assign
                            </button>
                          ) : asset.status === 'UNDER_MAINTENANCE' ? (
                            <span className="text-on-surface-variant">
                              {repair?.vendor ? `At ${repair.vendor.name} service` : 'Under maintenance'}
                            </span>
                          ) : asset.status === 'RETIRED' ? (
                            <span className="text-on-surface-variant">Disposed</span>
                          ) : (
                            <span className="text-on-surface-variant">—</span>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{formatDate(since)}</td>
                        <td className="whitespace-nowrap px-5 py-3">{warrantyCell(asset)}</td>
                        <td className="px-5 py-3">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_STYLES[asset.status]}`}
                          >
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: STATUS_COLOR[asset.status] }}
                              aria-hidden="true"
                            />
                            {ASSET_STATUS_LABEL[asset.status]}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-right" onClick={(event) => event.stopPropagation()}>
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
        </Crossfade>
      )}

      <TableFooter
        total={total}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        noun="assets"
        page={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
        compact
      />
    </Card>
  )
}

export default AssetTable
