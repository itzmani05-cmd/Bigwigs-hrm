export type AssetStatus = 'Assigned' | 'In Stock' | 'Maintenance' | 'Retired'

export type AssetCategory =
  | 'Laptop'
  | 'Monitor'
  | 'Keyboard'
  | 'Mouse'
  | 'Mobile'
  | 'Printer'
  | 'Chair'
  | 'Table'
  | 'Desk'
  | 'Cabinet'

export interface AssetAssignment {
  name: string
  role: string
  department: string
  location: string
  assignedDate: string
}

export interface Asset {
  id: string
  assetId: string
  name: string
  specs: string
  category: AssetCategory
  brand: string
  model: string
  serialNumber: string
  purchaseDate: string
  purchaseCost: string
  warrantyExpiry: string
  status: AssetStatus
  assignedTo?: AssetAssignment
}

export const TABS = ['All Assets', 'Assigned', 'In Stock', 'Maintenance', 'Retired'] as const
export type Tab = (typeof TABS)[number]

export const DETAIL_TABS = ['Details', 'Assignment', 'History', 'Files'] as const
export type DetailTab = (typeof DETAIL_TABS)[number]
