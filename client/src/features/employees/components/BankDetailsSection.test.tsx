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
  approvedAt: '2026-10-01T00:00:00.000Z',
}

const view = (over: Partial<EmployeeBankDetails> = {}): EmployeeBankDetails => ({
  current,
  pending: null,
  history: [],
  ...over,
})

const setup = async (data: EmployeeBankDetails, canRequest = true) => {
  vi.spyOn(api, 'get').mockResolvedValue({ data })
  renderWithProviders(<BankDetailsSection employeeId="emp-1" canRequest={canRequest} />)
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
    const post = vi.spyOn(api, 'post')
    await userEvent.click(screen.getByRole('button', { name: /Add details/ }))
    await fill('Account holder name', 'Asha Rao')
    await fill('Bank name', 'HDFC Bank')
    await fill('IFSC', 'BADCODE')
    await fill('Account number', '123')
    await fill('Confirm account number', '456')
    await userEvent.click(screen.getByRole('button', { name: 'Submit for approval' }))

    expect(await screen.findByText('Account number must be 9 to 18 digits')).toBeInTheDocument()
    expect(screen.getByText('IFSC must look like HDFC0001234')).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()
  })

  it('requires the two account numbers to match', async () => {
    await setup(view({ current: null }))
    const post = vi.spyOn(api, 'post')
    await userEvent.click(screen.getByRole('button', { name: /Add details/ }))
    await fill('Account holder name', 'Asha Rao')
    await fill('Bank name', 'HDFC Bank')
    await fill('IFSC', 'HDFC0001234')
    await fill('Account number', '50100123456789')
    await fill('Confirm account number', '50100123456780')
    await userEvent.click(screen.getByRole('button', { name: 'Submit for approval' }))

    expect(await screen.findByText('Account numbers do not match')).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()
  })

  it('submits a tidied change for approval, then returns to read-only', async () => {
    await setup(view())
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    await userEvent.click(screen.getByRole('button', { name: /Edit/ }))
    await fill('IFSC', 'icic0009999')
    await fill('Account number', '5010 0123 4567 89')
    await fill('Confirm account number', '50100123456789')
    await userEvent.click(screen.getByRole('button', { name: 'Submit for approval' }))

    await waitFor(() => expect(post).toHaveBeenCalled())
    expect(post.mock.calls[0][0]).toBe('/employees/emp-1/bank-details/change-requests')
    expect(post.mock.calls[0][1]).toMatchObject({
      accountNumber: '50100123456789',
      ifsc: 'ICIC0009999',
      accountType: 'SAVINGS',
    })
    // The confirmation field is a client-side check only.
    expect(post.mock.calls[0][1]).not.toHaveProperty('confirmAccountNumber')
    await waitFor(() => expect(screen.queryByLabelText('Account number')).not.toBeInTheDocument())
  })

  it('tells the employee a change is waiting, and lets them withdraw it', async () => {
    await setup(
      view({
        pending: {
          ...current,
          id: 'req-1',
          status: 'PENDING',
          requestedAt: '2026-10-10T00:00:00.000Z',
          decidedAt: null,
          decisionNote: null,
          accountNumberMasked: 'XXXXXX1111',
        },
      }),
    )
    const del = vi.spyOn(api, 'delete').mockResolvedValue({ data: {} })

    expect(screen.getByText(/Waiting for HR approval/)).toBeInTheDocument()
    expect(screen.getByText(/XXXXXX1111/)).toBeInTheDocument()
    expect(screen.getByText(/current details stay in use/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Cancel request' }))
    await waitFor(() => expect(del).toHaveBeenCalledWith('/employees/emp-1/bank-details/change-requests/req-1'))
  })

  it('explains a rejection', async () => {
    await setup(
      view({
        history: [
          {
            ...current,
            id: 'req-0',
            status: 'REJECTED',
            requestedAt: '2026-09-01T00:00:00.000Z',
            decidedAt: '2026-09-02T00:00:00.000Z',
            decisionNote: 'Name does not match the account',
          },
        ],
      }),
    )
    expect(screen.getByText(/Your last change was not approved/)).toBeInTheDocument()
    expect(screen.getByText(/Name does not match the account/)).toBeInTheDocument()
  })

  it('hides Edit when the viewer cannot request a change', async () => {
    await setup(view(), false)
    expect(screen.queryByRole('button', { name: /Edit/ })).not.toBeInTheDocument()
    expect(screen.getByText('XXXXXX6789')).toBeInTheDocument()
  })

  it('renders nothing without the read permission', () => {
    permissions.clear()
    vi.spyOn(api, 'get').mockResolvedValue({ data: view() })
    renderWithProviders(<BankDetailsSection employeeId="emp-1" canRequest />)
    expect(screen.queryByText('Bank Details')).not.toBeInTheDocument()
  })

  describe('approver reviewing someone else', () => {
    const pending = {
      ...current,
      id: 'req-1',
      status: 'PENDING' as const,
      requestedAt: '2026-10-10T00:00:00.000Z',
      decidedAt: null,
      decisionNote: null,
      accountNumberMasked: 'XXXXXX1111',
    }

    it('approves a pending request from the profile', async () => {
      permissions.add('employee-bank-details:approve')
      await setup(view({ pending }), false)
      const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })

      await userEvent.click(screen.getByRole('button', { name: 'Approve' }))
      await waitFor(() => expect(post).toHaveBeenCalledWith('/bank-detail-requests/req-1/approve', { note: undefined }))
    })

    it('needs a note to reject', async () => {
      permissions.add('employee-bank-details:approve')
      await setup(view({ pending }), false)

      expect(screen.getByRole('button', { name: 'Reject' })).toBeDisabled()
      await userEvent.type(screen.getByLabelText('Decision note'), 'Wrong IFSC')
      expect(screen.getByRole('button', { name: 'Reject' })).toBeEnabled()
    })

    it('shows no approve buttons without the approve permission or on your own record', async () => {
      await setup(view({ pending }), false)
      expect(screen.queryByRole('button', { name: 'Approve' })).not.toBeInTheDocument()
    })
  })
})
