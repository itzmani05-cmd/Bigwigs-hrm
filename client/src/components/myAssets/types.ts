export type MyAssetCategory = 'Laptop' | 'Monitor' | 'Accessory' | 'Mobile' | 'Printer' | 'Chair' | 'Table' | 'Desk' | 'Cabinet'

export type MyAssetStatus = 'In Use' | 'Under Service' | 'Returned'

export interface MyAsset {
  id: string
  assetId: string
  name: string
  specs: string
  category: MyAssetCategory
  assignedDate: string
  status: MyAssetStatus
  dueForReturn?: boolean
}

export type RequestType = 'New Asset' | 'Report Issue' | 'Replacement' | 'Return'

export type RequestStatus = 'Pending' | 'Approved' | 'Rejected'

export type Urgency = 'Low' | 'Medium' | 'High'

export interface AssetRequest {
  id: string
  type: RequestType
  assetName?: string
  category?: MyAssetCategory
  reason: string
  urgency?: Urgency
  status: RequestStatus
  requestedDate: string
}

export interface HistoryEvent {
  id: string
  label: string
  date: string
}

export const MY_ASSETS_TABS = ['My Assets', 'Requests', 'History'] as const
export type MyAssetsTab = (typeof MY_ASSETS_TABS)[number]

export type ActionModalMode = 'new' | 'issue' | 'replacement' | 'return'
