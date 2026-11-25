import type { AssetStatus } from '@/features/assets/api/assets'
import type { AssetAction } from '@/features/assets/types'
import type { AssetAccess } from '@/features/assets/hooks/useAssetAccess'

export const ACTION_LABEL: Record<AssetAction, string> = {
  assign: 'Assign to Employee',
  return: 'Mark as Returned',
  repair: 'Send for Repair',
  fixed: 'Mark as Fixed',
  retire: 'Retire Asset',
  restore: 'Restore to Stock',
}

/** The lifecycle actions open to this user for an asset in this state, in display order. */
export const availableActions = (
  asset: { status: AssetStatus; currentAssignment: unknown },
  can: AssetAccess,
): AssetAction[] => {
  const actions: AssetAction[] = []
  if (asset.status === 'IN_STOCK' && can.assign) actions.push('assign')
  if (asset.currentAssignment && can.assign) actions.push('return')
  if ((asset.status === 'IN_STOCK' || asset.status === 'ASSIGNED') && can.maintain) actions.push('repair')
  if (asset.status === 'UNDER_MAINTENANCE' && can.maintain) actions.push('fixed')
  if (asset.status !== 'RETIRED' && can.retire) actions.push('retire')
  if (asset.status === 'RETIRED' && can.retire) actions.push('restore')
  return actions
}
