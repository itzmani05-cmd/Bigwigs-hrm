import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import ProtectedRoute from '@/features/layout/components/ProtectedRoute'
import { renderWithProviders } from '@/test/utils'
import LoginPage from './LoginPage'

// A tiny stand-in for AuthContext: signing in flips isAuthenticated.
const auth = { isAuthenticated: false, login: vi.fn() }
vi.mock('@/shared/context/AuthContext', () => ({
  useAuth: () => ({ isAuthenticated: auth.isAuthenticated, isLoading: false, login: auth.login }),
}))

const renderApp = (route: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<p>Dashboard</p>} />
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

const signIn = async () => {
  await userEvent.type(screen.getByLabelText(/^Email/), 'admin@company.com')
  await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!')
  await userEvent.click(screen.getByRole('button', { name: /Login/ }))
}

describe('sign-in redirect flow', () => {
  beforeEach(() => {
    auth.isAuthenticated = false
    auth.login.mockReset()
    auth.login.mockImplementation(async () => {
      auth.isAuthenticated = true
    })
  })

  it('returns to the page the visitor originally asked for', async () => {
    renderApp('/payroll/runs')

    // Bounced to the login page first.
    expect(await screen.findByRole('heading', { name: 'Sign in to BIGWIGS WorkOS' })).toBeInTheDocument()
    await signIn()

    expect(await screen.findByText('Payroll runs')).toBeInTheDocument()
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument()
  })

  it('goes to the dashboard when there was no original page', async () => {
    renderApp('/login')
    await signIn()
    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
  })
})
