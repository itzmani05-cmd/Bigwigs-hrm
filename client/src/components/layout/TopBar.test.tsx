import { screen } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/utils'
import TopBar from './TopBar'

const auth = { permissions: new Set<string>() }
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => auth.permissions.has(key),
    profile: { employeeId: 'emp-1', roles: [], user: { id: 'u1', email: 'eli@example.com', fullName: 'Eli S' } },
  }),
}))
vi.mock('./StickyNotesPopover', () => ({ default: () => null }))

describe('TopBar', () => {
  beforeEach(() => {
    auth.permissions = new Set()
  })

  it('ON-UI-01 shows the Checklists link to people who can manage checklists', () => {
    auth.permissions = new Set(['checklists:manage'])
    renderWithProviders(<TopBar />)
    const link = screen.getByRole('link', { name: 'Checklists' })
    expect(link).toHaveAttribute('href', '/checklist-templates')
  })

  it('ON-UI-02 hides the Checklists link from everyone else', () => {
    auth.permissions = new Set(['checklists:read', 'exit:manage'])
    renderWithProviders(<TopBar />)
    expect(screen.queryByRole('link', { name: 'Checklists' })).not.toBeInTheDocument()
  })
})
