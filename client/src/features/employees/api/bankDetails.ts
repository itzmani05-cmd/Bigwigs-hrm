import { api } from '@/shared/api/client'

type BankAccountType = 'SAVINGS' | 'CURRENT'

/** Bank details as every screen sees them: the account number is only ever masked. */
export interface MaskedBankDetails {
  accountHolderName: string
  bankName: string
  branchName: string | null
  accountNumberMasked: string
  ifsc: string
  accountType: BankAccountType
}

export interface EmployeeBankDetails {
  current: (MaskedBankDetails & { savedAt: string | null }) | null
}

interface BankDetailsInput {
  accountHolderName: string
  bankName: string
  branchName?: string
  accountNumber: string
  ifsc: string
  accountType: BankAccountType
}

export const IFSC_PATTERN = /^[A-Z]{4}0[A-Z0-9]{6}$/

export const fetchEmployeeBankDetails = async (employeeId: string) =>
  (await api.get<EmployeeBankDetails>(`/employees/${employeeId}/bank-details`)).data

export const saveBankDetails = async (employeeId: string, input: BankDetailsInput) =>
  (await api.put(`/employees/${employeeId}/bank-details`, input)).data
