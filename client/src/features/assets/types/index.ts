import type { AssetStatus } from '@/features/assets/api/assets'

export const TABS = ['All Assets', 'Assigned', 'In Stock', 'Maintenance', 'Retired', 'Requests', 'Setup'] as const
export type Tab = (typeof TABS)[number]

/** The status each register tab filters on; Requests and Setup are separate views. */
export const TAB_STATUS: Partial<Record<Tab, AssetStatus>> = {
  Assigned: 'ASSIGNED',
  'In Stock': 'IN_STOCK',
  Maintenance: 'UNDER_MAINTENANCE',
  Retired: 'RETIRED',
}

export const DETAIL_TABS = ['Details', 'Assignment', 'History', 'Files'] as const
export type DetailTab = (typeof DETAIL_TABS)[number]

/** Lifecycle actions offered from the table row menu and the detail panel. */
export type AssetAction = 'assign' | 'return' | 'repair' | 'fixed' | 'retire' | 'restore'
