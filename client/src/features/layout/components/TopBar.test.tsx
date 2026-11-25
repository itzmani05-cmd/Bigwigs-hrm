import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import TopBar from './TopBar'

const auth = { permissions: new Set<string>() }
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => auth.permissions.has(key),
    profile: { employeeId: 'emp-1', roles: [], user: { id: 'u1', email: 'eli@example.com', fullName: 'Eli S' } },
  }),
}))
vi.mock('./StickyNotesPopover', () => ({ default: () => null }))
vi.mock('@/features/notifications/components/NotificationBell', () => ({ default: () => null }))

describe('TopBar', () => {
  beforeEach(() => {
    auth.permissions = new Set()
  })

  it('has no Checklists link, even for people who can manage checklists', () => {
    auth.permissions = new Set(['checklists:manage'])
    renderWithProviders(<TopBar />)
    expect(screen.queryByRole('link', { name: 'Checklists' })).not.toBeInTheDocument()
  })
})
