import type { AssetRequest, HistoryEvent, MyAsset } from './types'

export const INITIAL_MY_ASSETS: MyAsset[] = [
  {
    id: '1',
    assetId: 'BW-LAP-001',
    name: 'MacBook Pro 14"',
    specs: 'Apple M2, 16GB, 512GB',
    category: 'Laptop',
    assignedDate: '12 Jan 2025',
    status: 'In Use',
  },
  {
    id: '2',
    assetId: 'BW-MON-003',
    name: 'LG 27" Monitor',
    specs: '4K UHD',
    category: 'Monitor',
    assignedDate: '12 Jan 2025',
    status: 'In Use',
  },
  {
    id: '3',
    assetId: 'BW-ACC-004',
    name: 'Logitech MX Keys',
    specs: 'Wireless Keyboard',
    category: 'Accessory',
    assignedDate: '12 Jan 2025',
    status: 'In Use',
  },
]

export const INITIAL_REQUESTS: AssetRequest[] = [
  {
    id: 'r1',
    type: 'New Asset',
    category: 'Monitor',
    reason: 'Need a second monitor for a dual-screen setup.',
    urgency: 'Medium',
    status: 'Pending',
    requestedDate: '20 Aug 2025',
  },
]

export const INITIAL_HISTORY: HistoryEvent[] = [
  { id: 'h1', label: 'MacBook Pro 14" assigned to you', date: '12 Jan 2025' },
  { id: 'h2', label: 'LG 27" Monitor assigned to you', date: '12 Jan 2025' },
  { id: 'h3', label: 'Logitech MX Keys assigned to you', date: '12 Jan 2025' },
]
