import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '../../lib/api'
import type { BankApprovalRow } from '../../lib/bankDetailsApi'
import { renderWithProviders } from '../../test/utils'
import BankApprovalsPage from './BankApprovalsPage'

const permissions = new Set<string>()
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => permissions.has(key),
    profile: { user: { id: 'user-hr' } },
  }),
}))

const row = (over: Partial<BankApprovalRow> = {}): BankApprovalRow => ({
  id: 'req-1',
  status: 'PENDING',
  requestedAt: '2026-10-10T00:00:00.000Z',
  decidedAt: null,
  decisionNote: null,
  accountHolderName: 'Asha Rao',
  bankName: 'ICICI Bank',
  branchName: null,
  accountNumberMasked: 'XXXXXX1111',
  ifsc: 'ICIC0009999',
  accountType: 'SAVINGS',
  employee: { id: 'emp-1', employeeCode: 'BW-001', firstName: 'Asha', lastName: 'Rao', displayName: null },
  requestedById: 'user-emp',
  requestedByName: 'Asha Rao',
  decidedByName: null,
  current: {
    accountHolderName: 'Asha Rao',
    bankName: 'HDFC Bank',
    branchName: null,
    accountNumberMasked: 'XXXXXX6789',
    ifsc: 'HDFC0001234',
    accountType: 'SAVINGS',
  },
  ...over,
})

beforeEach(() => {
  permissions.clear()
  permissions.add('employee-bank-details:approve')
})
afterEach(() => vi.restoreAllMocks())

describe('BankApprovalsPage', () => {
  it('compares current and requested details, both masked', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [row()] })
    renderWithProviders(<BankApprovalsPage />)

    expect(await screen.findByText('XXXXXX6789')).toBeInTheDocument()
    expect(screen.getByText('XXXXXX1111')).toBeInTheDocument()
    expect(screen.getByText('HDFC Bank')).toBeInTheDocument()
    expect(screen.getByText('ICICI Bank')).toBeInTheDocument()
  })

  it('shows the full number only after asking, and says it is audited', async () => {
    const get = vi.spyOn(api, 'get').mockImplementation((url: string) =>
      Promise.resolve({ data: url.endsWith('/reveal') ? { ...row(), accountNumber: '50100123456789' } : [row()] }),
    )
    renderWithProviders(<BankApprovalsPage />)

    await userEvent.click(await screen.findByRole('button', { name: /Show full account number/ }))

    expect(await screen.findByText('50100123456789')).toBeInTheDocument()
    expect(get).toHaveBeenCalledWith('/bank-detail-requests/req-1/reveal')
    expect(screen.getByText(/recorded in the audit log/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: /Hide full account number/ }))
    expect(screen.queryByText('50100123456789')).not.toBeInTheDocument()
  })

  it('approves a request', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [row()] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderWithProviders(<BankApprovalsPage />)

    await userEvent.type(await screen.findByLabelText('Decision note'), 'Matches cheque')
    await userEvent.click(screen.getByRole('button', { name: 'Approve' }))

    await waitFor(() =>
      expect(post).toHaveBeenCalledWith('/bank-detail-requests/req-1/approve', { note: 'Matches cheque' }),
    )
  })

  it('will not reject without a reason', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [row()] })
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderWithProviders(<BankApprovalsPage />)

    const reject = await screen.findByRole('button', { name: 'Reject' })
    expect(reject).toBeDisabled()

    await userEvent.type(screen.getByLabelText('Decision note'), 'Name mismatch')
    expect(reject).toBeEnabled()
    await userEvent.click(reject)
    await waitFor(() =>
      expect(post).toHaveBeenCalledWith('/bank-detail-requests/req-1/reject', { note: 'Name mismatch' }),
    )
  })

  it('does not let someone approve their own request', async () => {
    vi.spyOn(api, 'get').mockResolvedValue({ data: [row({ requestedById: 'user-hr' })] })
    renderWithProviders(<BankApprovalsPage />)

    expect(await screen.findByText(/someone else has to approve it/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Approve' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Reject' })).not.toBeInTheDocument()
  })

  it('is closed to people without the approve permission', () => {
    permissions.clear()
    vi.spyOn(api, 'get').mockResolvedValue({ data: [] })
    renderWithProviders(<BankApprovalsPage />)
    expect(screen.getByText(/don't have permission/i)).toBeInTheDocument()
  })
})
