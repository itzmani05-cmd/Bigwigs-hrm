import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../../test/utils'
import { BillingRoute, ExitRoute, PoliciesRoute } from './ModuleRoutes'
import ProtectedRoute from './ProtectedRoute'
import RequirePermission from './RequirePermission'

const auth = {
  isAuthenticated: true,
  isLoading: false,
  permissions: new Set<string>(),
  profile: { employeeId: 'emp-1' } as { employeeId: string | null; setupRequired?: boolean } | null,
}
vi.mock('../../context/AuthContext', () => ({
  useAuth: () => ({
    isAuthenticated: auth.isAuthenticated,
    isLoading: auth.isLoading,
    profile: auth.profile,
    hasPermission: (key: string) => auth.permissions.has(key),
  }),
}))

const DENIED = /don't have permission/i

beforeEach(() => {
  auth.isAuthenticated = true
  auth.isLoading = false
  auth.permissions = new Set()
  auth.profile = { employeeId: 'emp-1' }
})

describe('ProtectedRoute', () => {
  const renderAt = (route: string) =>
    renderWithProviders(
      <Routes>
        <Route path="/login" element={<p>Login screen</p>} />
        <Route
          path="/payroll/runs"
          element={
            <ProtectedRoute>
              <p>Payroll runs</p>
            </ProtectedRoute>
          }
        />
      </Routes>,
      { route },
    )

  it('shows the page to a signed-in user', () => {
    renderAt('/payroll/runs')
    expect(screen.getByText('Payroll runs')).toBeInTheDocument()
  })

  it('sends a signed-out visitor to the login page', () => {
    auth.isAuthenticated = false
    renderAt('/payroll/runs')
    expect(screen.getByText('Login screen')).toBeInTheDocument()
    expect(screen.queryByText('Payroll runs')).not.toBeInTheDocument()
  })

  it('keeps a new employee on the account setup until it is finished', () => {
    auth.profile = { employeeId: 'emp-1', setupRequired: true }
    renderWithProviders(
      <Routes>
        <Route path="/setup" element={<p>Account setup</p>} />
        <Route
          path="/payroll/runs"
          element={
            <ProtectedRoute>
              <p>Payroll runs</p>
            </ProtectedRoute>
          }
        />
      </Routes>,
      { route: '/payroll/runs' },
    )
    expect(screen.getByText('Account setup')).toBeInTheDocument()
    expect(screen.queryByText('Payroll runs')).not.toBeInTheDocument()
  })

  it('waits while the session is being checked, without redirecting', () => {
    auth.isAuthenticated = false
    auth.isLoading = true
    renderAt('/payroll/runs')
    expect(screen.getByText('Loading...')).toBeInTheDocument()
    expect(screen.queryByText('Login screen')).not.toBeInTheDocument()
  })
})

describe('RequirePermission', () => {
  it('renders children only with the permission', () => {
    auth.permissions = new Set(['payroll:read'])
    const { unmount } = renderWithProviders(
      <RequirePermission permission="payroll:read">
        <p>Secret payroll</p>
      </RequirePermission>,
    )
    expect(screen.getByText('Secret payroll')).toBeInTheDocument()
    unmount()

    auth.permissions = new Set()
    renderWithProviders(
      <RequirePermission permission="payroll:read">
        <p>Secret payroll</p>
      </RequirePermission>,
    )
    expect(screen.queryByText('Secret payroll')).not.toBeInTheDocument()
    expect(screen.getByText(DENIED)).toBeInTheDocument()
  })
})

describe('module route guards', () => {
  it('BillingRoute checks the permission for that specific page', () => {
    auth.permissions = new Set(['clients:read'])
    const { unmount } = renderWithProviders(
      <BillingRoute page="clients">
        <p>Clients page</p>
      </BillingRoute>,
    )
    expect(screen.getByText('Clients page')).toBeInTheDocument()
    unmount()

    renderWithProviders(
      <BillingRoute page="payments">
        <p>Payments page</p>
      </BillingRoute>,
    )
    expect(screen.queryByText('Payments page')).not.toBeInTheDocument()
    expect(screen.getByText(DENIED)).toBeInTheDocument()
  })

  it('ExitRoute needs both an employee profile and the exit permission', () => {
    auth.permissions = new Set(['exit:submit'])
    auth.profile = { employeeId: null }
    const { unmount } = renderWithProviders(
      <ExitRoute>
        <p>Resign</p>
      </ExitRoute>,
    )
    expect(screen.getByText(DENIED)).toBeInTheDocument()
    unmount()

    auth.profile = { employeeId: 'emp-1' }
    renderWithProviders(
      <ExitRoute>
        <p>Resign</p>
      </ExitRoute>,
    )
    expect(screen.getByText('Resign')).toBeInTheDocument()
  })
})

describe('PoliciesRoute', () => {
  const renderPolicies = () =>
    renderWithProviders(
      <PoliciesRoute>
        <p>Company policies</p>
      </PoliciesRoute>,
    )

  it('opens for anyone who can read policies', () => {
    auth.permissions = new Set(['policies:read'])
    renderPolicies()
    expect(screen.getByText('Company policies')).toBeInTheDocument()
  })

  it('blocks everyone else, even a manager-only account', () => {
    auth.permissions = new Set(['policies:manage'])
    renderPolicies()
    expect(screen.getByText(DENIED)).toBeInTheDocument()
    expect(screen.queryByText('Company policies')).not.toBeInTheDocument()
  })
})
