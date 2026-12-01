import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import AccountMenu from './AccountMenu'

const logout = vi.fn().mockResolvedValue(undefined)
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: () => false,
    profile: { employeeId: 'emp-1', roles: ['Employee'], user: { id: 'u1' } },
    logout,
  }),
}))

describe('AccountMenu', () => {
  beforeEach(() => logout.mockClear())

  it('shows the role next to the name', () => {
    renderWithProviders(<AccountMenu />)
    expect(screen.getByText('Employee')).toBeInTheDocument()
  })

  it('keeps Profile and Logout hidden until the avatar is clicked', () => {
    renderWithProviders(<AccountMenu />)
    expect(screen.queryByRole('menuitem', { name: 'Logout' })).not.toBeInTheDocument()
    expect(screen.queryByRole('menuitem', { name: 'Profile' })).not.toBeInTheDocument()
  })

  it('opens a menu with Profile and Logout, and Logout signs out', async () => {
    renderWithProviders(<AccountMenu />)
    screen.getByRole('button', { name: /account menu/ }).click()
    expect(await screen.findByRole('menuitem', { name: 'Profile' })).toHaveAttribute('href', '/settings')
    screen.getByRole('menuitem', { name: 'Logout' }).click()
    await vi.waitFor(() => expect(logout).toHaveBeenCalled())
  })
})
