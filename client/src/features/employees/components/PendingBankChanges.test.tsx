import { screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import PendingBankChanges from './PendingBankChanges'

const permissions = new Set<string>()
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => permissions.has(key),
    profile: { user: { id: 'me' } },
  }),
}))

const row = (id: string, name: string, requestedById: string) => ({
  id,
  status: 'PENDING',
  requestedAt: '2026-10-13T00:00:00.000Z',
  requestedById,
  employee: { id: `emp-${id}`, employeeCode: `BW-${id}`, firstName: name, lastName: null, displayName: null },
})

const renderList = () => renderWithProviders(<PendingBankChanges />)

beforeEach(() => permissions.clear())
afterEach(() => vi.restoreAllMocks())

describe('PendingBankChanges', () => {
  it("lists other people's pending changes, linking to their profiles", async () => {
    permissions.add('employee-bank-details:approve')
    vi.spyOn(api, 'get').mockResolvedValue({ data: [row('1', 'Asha', 'u1'), row('2', 'Ravi', 'me')] })
    renderList()

    expect(await screen.findByText('1 bank detail change awaiting approval')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Asha/ })).toHaveAttribute('href', '/employees/emp-1')
    // Your own request isn't yours to approve.
    expect(screen.queryByText(/Ravi/)).not.toBeInTheDocument()
  })

  it('renders nothing without the approve permission', () => {
    const get = vi.spyOn(api, 'get').mockResolvedValue({ data: [row('1', 'Asha', 'u1')] })
    const { container } = renderList()
    expect(container).toBeEmptyDOMElement()
    expect(get).not.toHaveBeenCalled()
  })
})
