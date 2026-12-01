import { screen, within } from '@testing-library/react'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import Sidebar from './Sidebar'

const auth = {
  permissions: new Set<string>(),
  roles: [] as string[],
  employeeId: 'emp-1' as string | null,
}
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({
    hasPermission: (key: string) => auth.permissions.has(key),
    profile: { employeeId: auth.employeeId, roles: auth.roles, user: { id: 'u1' } },
  }),
}))
vi.mock('@/features/chat/hooks/useChatUnread', () => ({
  useChatUnread: () => ({ company: 3, byProject: new Map(), hasUnread: true, total: 3 }),
}))
vi.mock('@/features/onboarding/api/checklist', () => ({
  MY_ONBOARDING_KEY: ['checklist', 'mine'],
  fetchMyOnboarding: vi.fn().mockResolvedValue(null),
}))

const EMPLOYEE = [
  'attendance:read',
  'leave-requests:apply',
  'payroll-reports:read',
  'my-assets:read',
  'exit:submit',
  'holidays:read',
  'policies:read',
  'projects:read',
  'chat:read',
]
const ADMIN = [
  'roles:create',
  'roles:read',
  'employees:read',
  'teams:read',
  'activity:read-all',
  'attendance:read-all',
  'leave-requests:approve',
  'exit:manage',
  'checklists:manage',
  'payroll-reports:read',
  'payroll-reports:read-all',
  'projects:read',
  'assets:read',
  'policies:read',
  'chat:read',
  'audit-flags:read',
  'clients:read',
  'invoices:read',
  'billing-reports:read',
]

const render = () => renderWithProviders(<Sidebar />)
const group = (name: string) => within(screen.getByRole('group', { name }))
/** The section's own links, not the ones inside its Payroll / Billing sub-menus. */
const links = (name: string) => {
  const section = screen.getByRole('group', { name })
  return within(section)
    .getAllByRole('link')
    .filter((a) => a.parentElement === section)
    .map((a) => a.getAttribute('aria-label'))
}

beforeEach(() => {
  auth.permissions = new Set(EMPLOYEE)
  auth.roles = ['Employee']
  auth.employeeId = 'emp-1'
})

describe('Sidebar', () => {
  describe('for an employee', () => {
    it('groups pages by who they are for, not one long list', () => {
      render()
      expect(links('Main')).toEqual(['Dashboard'])
      expect(links('My work')).toEqual(['Attendance', 'Leave', 'Payroll', 'My Assets'])
      expect(links('Work')).toEqual(['Projects', 'Chat'])
      expect(links('Company')).toEqual(['Policies', 'Holidays & Events'])
    })

    it('leaves out whole sections they have nothing in, labels included', () => {
      render()
      expect(screen.queryByRole('group', { name: 'People' })).not.toBeInTheDocument()
      expect(screen.queryByText('Administration')).not.toBeInTheDocument()
      expect(screen.queryByText('People')).not.toBeInTheDocument()
    })

    it('labels each section', () => {
      render()
      for (const label of ['My work', 'Work', 'Company']) {
        expect(within(screen.getByRole('group', { name: label })).getByText(label)).toBeInTheDocument()
      }
    })

    it('shows an unread count on Chat', () => {
      render()
      expect(
        within(group('Work').getByRole('link', { name: /Chat/ })).getByLabelText('New unread chat messages'),
      ).toBeInTheDocument()
    })
  })

  describe('for an administrator', () => {
    beforeEach(() => {
      auth.permissions = new Set(ADMIN)
      auth.roles = ['Super Admin']
    })

    it('puts people-management pages together under People, with Payroll', () => {
      render()
      expect(links('People')).toEqual(['Team Attendance', 'People', 'Leave Approvals', 'Onboarding & Offboarding', 'Payroll'])
      expect(group('People').getByRole('link', { name: 'Payroll' })).toHaveAttribute('href', '/payroll')
    })

    it('puts Policies, Assets and Invoice & Billing under Company', () => {
      render()
      expect(links('Company')).toEqual(['Policies', 'Holidays & Events', 'Assets', 'Invoice & Billing'])
    })

    it('does not show personal pages to the super admin account', () => {
      render()
      expect(screen.queryByRole('group', { name: 'My work' })).not.toBeInTheDocument()
    })

    it('keeps the administration tools in their own block', () => {
      render()
      expect(screen.getByText('Administration')).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Audit Flags' })).toBeInTheDocument()
      expect(screen.getByRole('link', { name: 'Company Setup' })).toBeInTheDocument()
      expect(screen.queryByRole('link', { name: 'Roles & Permissions' })).not.toBeInTheDocument()
    })
  })

  describe('placeholders', () => {
    it.each([
      ['Employee', EMPLOYEE],
      ['Super Admin', ADMIN],
    ])('are not shown to a %s', (role, permissions) => {
      auth.roles = [role]
      auth.permissions = new Set(permissions)
      render()

      expect(screen.queryByText('CRM')).not.toBeInTheDocument()
      expect(screen.queryByText(/Employee 360/)).not.toBeInTheDocument()
      expect(screen.queryByLabelText('Locked')).not.toBeInTheDocument()
      expect(screen.queryByText(/coming soon/i)).not.toBeInTheDocument()
    })
  })

  describe('permissions still decide what shows', () => {
    it('hides a page without its permission', () => {
      auth.permissions = new Set(['policies:read'])
      render()
      expect(links('Company')).toEqual(['Policies', 'Holidays & Events'])
      expect(screen.queryByRole('link', { name: 'Projects' })).not.toBeInTheDocument()
      expect(screen.queryByRole('group', { name: 'Work' })).not.toBeInTheDocument()
    })

    it('shows only the sections that still have something, even for a single page', () => {
      auth.permissions = new Set(['chat:read'])
      render()
      expect(screen.getAllByRole('group').map((g) => g.getAttribute('aria-label'))).toEqual(['Main', 'Work', 'Company'])
    })
  })

  describe('wide sidebar', () => {
    it('shows each page with its label and no expand/collapse button', () => {
      render()
      const dashboard = screen.getByRole('link', { name: 'Dashboard' })
      expect(within(dashboard).getByText('Dashboard')).toBeInTheDocument()
      expect(screen.queryByRole('button', { name: /expand sidebar|collapse sidebar/i })).not.toBeInTheDocument()
    })

    it('lists every page without a More button, with Company Setup in the bottom block', () => {
      auth.permissions = new Set([...EMPLOYEE, 'roles:read'])
      render()
      const nav = screen.getByRole('navigation', { name: 'Main' })
      expect(within(nav).queryByRole('button', { name: 'More pages' })).not.toBeInTheDocument()
      expect(within(nav).getAllByRole('link').length).toBeGreaterThan(6)
      expect(nav.contains(screen.getByRole('link', { name: 'Company Setup' }))).toBe(false)
    })

    it('leaves the account menu to the header', () => {
      render()
      expect(screen.queryByRole('button', { name: /account menu/ })).not.toBeInTheDocument()
    })
  })
})
