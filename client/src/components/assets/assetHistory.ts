import type { Asset } from './types'

export interface AssetHistoryEvent {
  label: string
  date: string
}

export const buildHistory = (asset: Asset): AssetHistoryEvent[] => {
  const events: AssetHistoryEvent[] = [{ label: 'Asset added to inventory', date: asset.purchaseDate }]
  if (asset.assignedTo) {
    events.push({ label: `Assigned to ${asset.assignedTo.name}`, date: asset.assignedTo.assignedDate })
  }
  if (asset.status === 'Maintenance') {
    events.push({ label: 'Sent for maintenance', date: asset.purchaseDate })
  }
  if (asset.status === 'Retired') {
    events.push({ label: 'Asset retired', date: asset.purchaseDate })
  }
  return events
}
