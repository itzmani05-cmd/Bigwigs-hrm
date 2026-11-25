import { api } from '@/shared/api/client'

type BankAccountType = 'SAVINGS' | 'CURRENT'
export type BankChangeStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'CANCELLED'

/** Bank details as every screen sees them: the account number is only ever masked. */
export interface MaskedBankDetails {
  accountHolderName: string
  bankName: string
  branchName: string | null
  accountNumberMasked: string
  ifsc: string
  accountType: BankAccountType
}

export interface BankChangeRequestView extends MaskedBankDetails {
  id: string
  status: BankChangeStatus
  requestedAt: string
  decidedAt: string | null
  decisionNote: string | null
}

export interface EmployeeBankDetails {
  current: (MaskedBankDetails & { approvedAt: string | null }) | null
  pending: BankChangeRequestView | null
  history: BankChangeRequestView[]
}

export interface BankChangeInput {
  accountHolderName: string
  bankName: string
  branchName?: string
  accountNumber: string
  ifsc: string
  accountType: BankAccountType
}

export interface BankApprovalRow extends BankChangeRequestView {
  employeeId?: string
  employee: {
    id: string
    employeeCode: string
    firstName: string
    lastName: string | null
    displayName: string | null
  }
  requestedById: string
  requestedByName: string
  decidedByName: string | null
  current: MaskedBankDetails | null
}

export const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/

export const fetchEmployeeBankDetails = async (employeeId: string) =>
  (await api.get<EmployeeBankDetails>(`/employees/${employeeId}/bank-details`)).data

export const requestBankDetailsChange = async (employeeId: string, input: BankChangeInput) =>
  (await api.post<BankChangeRequestView>(`/employees/${employeeId}/bank-details/change-requests`, input)).data

export const cancelBankDetailsChange = async (employeeId: string, requestId: string) =>
  api.delete(`/employees/${employeeId}/bank-details/change-requests/${requestId}`)

export const fetchBankApprovals = async (status?: BankChangeStatus) =>
  (await api.get<BankApprovalRow[]>('/bank-detail-requests', { params: { status } })).data

export const revealBankRequest = async (requestId: string) =>
  (await api.get<BankChangeRequestView & { accountNumber: string; employeeId: string }>(
    `/bank-detail-requests/${requestId}/reveal`,
  )).data

export const decideBankRequest = async (requestId: string, action: 'approve' | 'reject', note?: string) =>
  api.post(`/bank-detail-requests/${requestId}/${action}`, { note: note || undefined })

export const employeeLabel = (employee: BankApprovalRow['employee']) =>
  employee.displayName || [employee.firstName, employee.lastName].filter(Boolean).join(' ')
