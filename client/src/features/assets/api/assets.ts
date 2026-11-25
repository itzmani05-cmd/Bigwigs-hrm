import type { QueryClient } from '@tanstack/react-query'
import { api } from '@/shared/api/client'
import type { PaginatedResult } from '@/shared/types/api'

// Shapes returned by the server's assets module (server/src/assets). Calendar
// dates (purchase, warranty, assignment) are YYYY-MM-DD strings; money is a
// plain number in rupees.

export type AssetStatus = 'IN_STOCK' | 'ASSIGNED' | 'UNDER_MAINTENANCE' | 'RETIRED'
export type AssetCondition = 'NEW' | 'GOOD' | 'FAIR' | 'POOR' | 'DAMAGED'
export type AssetRequestType = 'NEW_ASSET' | 'REPORT_ISSUE' | 'REPLACEMENT' | 'RETURN'
export type AssetRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'
export type Urgency = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'

export const ASSET_STATUS_LABEL: Record<AssetStatus, string> = {
  IN_STOCK: 'In Stock',
  ASSIGNED: 'Assigned',
  UNDER_MAINTENANCE: 'Maintenance',
  RETIRED: 'Retired',
}

export const ASSET_CONDITION_LABEL: Record<AssetCondition, string> = {
  NEW: 'New',
  GOOD: 'Good',
  FAIR: 'Fair',
  POOR: 'Poor',
  DAMAGED: 'Damaged',
}

export const REQUEST_TYPE_LABEL: Record<AssetRequestType, string> = {
  NEW_ASSET: 'New Asset',
  REPORT_ISSUE: 'Report Issue',
  REPLACEMENT: 'Replacement',
  RETURN: 'Return',
}

export const REQUEST_STATUS_LABEL: Record<AssetRequestStatus, string> = {
  PENDING: 'Pending',
  APPROVED: 'Approved',
  REJECTED: 'Rejected',
  CANCELLED: 'Cancelled',
}

export const URGENCY_LABEL: Record<Urgency, string> = {
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
  URGENT: 'Urgent',
}

export interface IdName {
  id: string
  name: string
}

export interface AssetCategoryOption extends IdName {
  code: string
}

export interface EmployeeSummary {
  id: string
  employeeCode: string
  name: string
  profilePhotoUrl: string | null
  department: IdName | null
  designation: IdName | null
  workLocation: string | null
}

export interface AssetListItem {
  id: string
  assetTag: string
  name: string
  category: AssetCategoryOption
  brand: string | null
  model: string | null
  serialNumber: string | null
  specification: string | null
  status: AssetStatus
  condition: AssetCondition
  purchaseDate: string | null
  purchaseCost: number | null
  purchaseVendor: IdName | null
  warrantyExpiresAt: string | null
  location: IdName | null
  currentAssignment: {
    id: string
    assignedDate: string
    notes: string | null
    location: IdName | null
    employee: EmployeeSummary
  } | null
  openMaintenance: {
    id: string
    issueDescription: string
    status: string
    reportedAt: string
    vendor: IdName | null
  } | null
  createdAt: string
  updatedAt: string
}

interface AssetHistoryEvent {
  type: string
  label: string
  timestamp: string
  detail?: string | null
}

export interface AssetDocument {
  id: string
  documentType: string
  documentName: string
  mimeType: string | null
  fileSize: number | null
  uploadedAt: string
  uploadedBy?: { id: string; fullName: string | null }
}

export interface AssetDetail extends AssetListItem {
  history: AssetHistoryEvent[]
  documents: AssetDocument[]
}

export type AssetStatusCounts = Record<AssetStatus | 'ALL', number>

export interface AssetListResult extends PaginatedResult<AssetListItem> {
  statusCounts: AssetStatusCounts
  stats: AssetStatusCounts
}

export interface AssetQuery {
  page?: number
  limit?: number
  search?: string
  status?: AssetStatus
  categoryId?: string
  departmentId?: string
  locationId?: string
}

export interface AssetFilters {
  categories: AssetCategoryOption[]
  locations: IdName[]
  vendors: IdName[]
  departments: IdName[]
}

export interface AssetInput {
  assetTag?: string
  name: string
  categoryId: string
  brand?: string
  model?: string
  serialNumber?: string
  specification?: string
  condition?: AssetCondition
  purchaseDate?: string
  purchaseCost?: number
  purchaseVendorId?: string
  warrantyExpiresAt?: string
  currentLocationId?: string
}

export interface AssetRequestItem {
  id: string
  requestType: AssetRequestType
  status: AssetRequestStatus
  urgency: Urgency
  reason: string
  asset: { id: string; assetTag: string; name: string } | null
  category: AssetCategoryOption | null
  employee: EmployeeSummary
  requestedAt: string
  reviewedAt: string | null
  reviewedBy: { id: string; fullName: string | null } | null
  reviewComments: string | null
}

export interface AssetRequestListResult extends PaginatedResult<AssetRequestItem> {
  pendingCount: number
}

export interface MyAsset {
  id: string
  assignmentId: string
  assetTag: string
  name: string
  category: AssetCategoryOption
  brand: string | null
  model: string | null
  serialNumber: string | null
  specification: string | null
  condition: AssetCondition
  status: AssetStatus
  warrantyExpiresAt: string | null
  assignedDate: string
  location: IdName | null
  returnPending: boolean
}

export interface MyAssetsOverview {
  assets: MyAsset[]
  requests: AssetRequestItem[]
  history: Array<{ id: string; label: string; timestamp: string }>
  categories: AssetCategoryOption[]
}

export interface NewAssetRequest {
  requestType: AssetRequestType
  assetId?: string
  categoryId?: string
  reason: string
  urgency?: Urgency
}

/** "Dell · Latitude 5440" — the short spec line shown under an asset name. */
export const assetSpecLine = (asset: { brand: string | null; model: string | null; specification: string | null }) =>
  [asset.brand, asset.model].filter(Boolean).join(' · ') || asset.specification || '—'

// ---------------------------------------------------------------------------
// Register (asset managers)
// ---------------------------------------------------------------------------

export const fetchAssets = (params: AssetQuery) =>
  api.get<AssetListResult>('/assets', { params }).then((res) => res.data)

export const fetchAssetFilters = () => api.get<AssetFilters>('/assets/filters').then((res) => res.data)

export const fetchAsset = (id: string) => api.get<AssetDetail>(`/assets/${id}`).then((res) => res.data)

export const fetchAssignableEmployees = (search: string) =>
  api
    .get<EmployeeSummary[]>('/assets/assignable-employees', { params: { search: search || undefined } })
    .then((res) => res.data)

export const createAsset = (input: AssetInput) => api.post<AssetListItem>('/assets', input).then((res) => res.data)

/** Changed fields only; null clears an optional field. The asset tag never changes. */
export type AssetUpdate = { [K in keyof Omit<AssetInput, 'assetTag'>]?: AssetInput[K] | null }

export const updateAsset = (id: string, input: AssetUpdate) =>
  api.patch<AssetDetail>(`/assets/${id}`, input).then((res) => res.data)

export const deleteAsset = (id: string) => api.delete(`/assets/${id}`)

export const assignAsset = (id: string, input: { employeeId: string; assignedDate?: string; locationId?: string; notes?: string }) =>
  api.post<AssetDetail>(`/assets/${id}/assign`, input).then((res) => res.data)

export const returnAsset = (id: string, input: { condition?: AssetCondition; notes?: string } = {}) =>
  api.post<AssetDetail>(`/assets/${id}/return`, input).then((res) => res.data)

export const startMaintenance = (id: string, input: { issueDescription: string; vendorId?: string }) =>
  api.post<AssetDetail>(`/assets/${id}/maintenance`, input).then((res) => res.data)

export const resolveMaintenance = (
  id: string,
  input: { serviceCost?: number; resolutionNotes?: string; condition?: AssetCondition } = {},
) => api.post<AssetDetail>(`/assets/${id}/maintenance/resolve`, input).then((res) => res.data)

export const retireAsset = (id: string) => api.post<AssetDetail>(`/assets/${id}/retire`).then((res) => res.data)

export const restoreAsset = (id: string) => api.post<AssetDetail>(`/assets/${id}/restore`).then((res) => res.data)

export const uploadAssetDocument = (id: string, file: File, documentType: string) => {
  const form = new FormData()
  form.append('file', file)
  form.append('documentType', documentType)
  return api.post<AssetDocument>(`/assets/${id}/documents`, form).then((res) => res.data)
}

export const deleteAssetDocument = (documentId: string) => api.delete(`/assets/documents/${documentId}`)

/** Downloads a document with the session cookie. */
export const downloadAssetDocument = async (document: AssetDocument) => {
  const res = await api.get<Blob>(`/assets/documents/${document.id}/download`, { responseType: 'blob' })
  const url = URL.createObjectURL(res.data)
  const link = window.document.createElement('a')
  link.href = url
  link.download = document.documentName
  link.click()
  URL.revokeObjectURL(url)
}

export const fetchAssetRequests = (params: { page?: number; limit?: number; status?: AssetRequestStatus }) =>
  api.get<AssetRequestListResult>('/asset-requests', { params }).then((res) => res.data)

export const reviewAssetRequest = (id: string, decision: 'approve' | 'reject', comments?: string) =>
  api.post<AssetRequestItem>(`/asset-requests/${id}/${decision}`, { comments }).then((res) => res.data)

// ---------------------------------------------------------------------------
// Self-service
// ---------------------------------------------------------------------------

export const fetchMyAssets = () => api.get<MyAssetsOverview>('/my-assets').then((res) => res.data)

export const createMyAssetRequest = (input: NewAssetRequest) =>
  api.post<AssetRequestItem>('/my-assets/requests', input).then((res) => res.data)

export const cancelMyAssetRequest = (id: string) =>
  api.post<AssetRequestItem>(`/my-assets/requests/${id}/cancel`).then((res) => res.data)

/** Every asset screen reads from these keys; refresh them after any change. */
export const invalidateAssets = (queryClient: QueryClient) =>
  Promise.all(
    [['assets'], ['asset-requests'], ['my-assets']].map((queryKey) => queryClient.invalidateQueries({ queryKey })),
  )
