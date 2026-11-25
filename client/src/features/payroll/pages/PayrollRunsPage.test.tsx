import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import PayrollRunsPage from './PayrollRunsPage'

vi.mock('@/features/payroll/components/CreateRunModal', () => ({
  default: () => <div role="dialog">Create payroll run form</div>,
}))

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ hasPermission: (key: string) => permissions.has(key) }),
}))

const stats = { total: 0, draft: 0, calculated: 0, approved: 0, finalized: 0, cancelled: 0 }
const respondEmpty = () =>
  vi.spyOn(api, 'get').mockResolvedValue({ data: { items: [], total: 0, page: 1, limit: 20, stats } })

beforeEach(() => {
  permissions.clear()
  permissions.add('payroll:read')
})
afterEach(() => vi.restoreAllMocks())

describe('PayrollRunsPage empty state', () => {
  it('explains what a run is and offers to create one, to someone who can', async () => {
    permissions.add('payroll:process')
    respondEmpty()
    renderWithProviders(<PayrollRunsPage />)

    expect(await screen.findByText('No payroll runs yet.')).toBeInTheDocument()
    expect(screen.getByText(/calculates everyone's salary for a month/)).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'Create payroll run' }))
    expect(await screen.findByRole('dialog')).toHaveTextContent('Create payroll run form')
  })

  it('offers no button to someone who cannot create runs', async () => {
    respondEmpty()
    renderWithProviders(<PayrollRunsPage />)

    expect(await screen.findByText('No payroll runs yet.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Create payroll run' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Create Payroll Run/ })).not.toBeInTheDocument()
  })

  it('tells a filtered search apart from a truly empty list', async () => {
    permissions.add('payroll:process')
    respondEmpty()
    renderWithProviders(<PayrollRunsPage />)
    await screen.findByText('No payroll runs yet.')

    await userEvent.type(screen.getByPlaceholderText('Search by month or year...'), 'march')

    expect(await screen.findByText('No payroll runs match.')).toBeInTheDocument()
    expect(screen.getByText('Try a different month, or clear the filters.')).toBeInTheDocument()
    // It is not the "get started" message, so no create button is pushed at them.
    await waitFor(() => expect(screen.queryByText('No payroll runs yet.')).not.toBeInTheDocument())
    expect(screen.queryByRole('button', { name: 'Create payroll run' })).not.toBeInTheDocument()
  })
})
