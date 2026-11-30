import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import type { EmployeeBankDetails } from '@/features/employees/api/bankDetails'
import { renderWithProviders } from '@/test/utils'
import BankDetailsSection from './BankDetailsSection'

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

const current = {
  accountHolderName: 'Asha Rao',
  bankName: 'HDFC Bank',
  branchName: 'Indiranagar',
  accountNumberMasked: 'XXXXXX6789',
  ifsc: 'HDFC0001234',
  accountType: 'SAVINGS' as const,
  savedAt: '2026-10-01T00:00:00.000Z',
}

const view = (over: Partial<EmployeeBankDetails> = {}): EmployeeBankDetails => ({
  current,
  ...over,
})

const setup = async (data: EmployeeBankDetails, canEdit = true) => {
  vi.spyOn(api, 'get').mockResolvedValue({ data })
  renderWithProviders(<BankDetailsSection employeeId="emp-1" canEdit={canEdit} />)
  await screen.findByText('Bank Details')
}

beforeEach(() => {
  permissions.clear()
  permissions.add('employee-bank-details:read')
  permissions.add('employee-bank-details:update')
})
afterEach(() => vi.restoreAllMocks())

const fill = async (label: string, value: string) => {
  const field = screen.getByLabelText(label)
  await userEvent.clear(field)
  await userEvent.type(field, value)
}

describe('BankDetailsSection', () => {
  it('shows approved details read-only, with the account number masked', async () => {
    await setup(view())
    expect(screen.getByText('XXXXXX6789')).toBeInTheDocument()
    expect(screen.getByText('HDFC Bank')).toBeInTheDocument()
    expect(screen.queryByLabelText('Account number')).not.toBeInTheDocument()
  })

  it('opens a form on Edit and never pre-fills the account number', async () => {
    await setup(view())
    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))

    expect(screen.getByLabelText('Bank name')).toHaveValue('HDFC Bank')
    expect(screen.getByLabelText('Account number')).toHaveValue('')
    expect(screen.getByLabelText('Confirm account number')).toHaveValue('')
  })

  it('validates account number, confirmation and IFSC before submitting', async () => {
    await setup(view({ current: null }))
    const put = vi.spyOn(api, 'put')
    await userEvent.click(screen.getByRole('button', { name: /Add details/ }))
    await fill('Account holder name', 'Asha Rao')
    await fill('Bank name', 'HDFC Bank')
    await fill('IFSC', 'BADCODE')
    await fill('Account number', '123')
    await fill('Confirm account number', '456')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('Account number must be 9 to 18 digits')).toBeInTheDocument()
    expect(screen.getByText('IFSC must look like HDFC0001234')).toBeInTheDocument()
    expect(put).not.toHaveBeenCalled()
  })

  it('requires the two account numbers to match', async () => {
    await setup(view({ current: null }))
    const put = vi.spyOn(api, 'put')
    await userEvent.click(screen.getByRole('button', { name: /Add details/ }))
    await fill('Account holder name', 'Asha Rao')
    await fill('Bank name', 'HDFC Bank')
    await fill('IFSC', 'HDFC0001234')
    await fill('Account number', '50100123456789')
    await fill('Confirm account number', '50100123456780')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(await screen.findByText('Account numbers do not match')).toBeInTheDocument()
    expect(put).not.toHaveBeenCalled()
  })

  it('saves tidied details, then returns to read-only', async () => {
    await setup(view())
    const put = vi.spyOn(api, 'put').mockResolvedValue({ data: {} })
    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))
    await fill('IFSC', 'icic0009999')
    await fill('Account number', '5010 0123 4567 89')
    await fill('Confirm account number', '50100123456789')
    await userEvent.click(screen.getByRole('button', { name: 'Save' }))

    await waitFor(() => expect(put).toHaveBeenCalled())
    expect(put.mock.calls[0][0]).toBe('/employees/emp-1/bank-details')
    expect(put.mock.calls[0][1]).toMatchObject({
      accountNumber: '50100123456789',
      ifsc: 'ICIC0009999',
      accountType: 'SAVINGS',
    })
    // The confirmation field is a client-side check only.
    expect(put.mock.calls[0][1]).not.toHaveProperty('confirmAccountNumber')
    await waitFor(() => expect(screen.queryByLabelText('Account number')).not.toBeInTheDocument())
  })

  it('hides Edit on someone else’s record', async () => {
    await setup(view(), false)
    expect(screen.queryByRole('button', { name: /Edit/ })).not.toBeInTheDocument()
    expect(screen.getByText('XXXXXX6789')).toBeInTheDocument()
  })

  it('renders nothing without the read permission', () => {
    permissions.clear()
    vi.spyOn(api, 'get').mockResolvedValue({ data: view() })
    renderWithProviders(<BankDetailsSection employeeId="emp-1" canEdit />)
    expect(screen.queryByText('Bank Details')).not.toBeInTheDocument()
  })
})
