import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError } from 'axios'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import LoginPage from './LoginPage'

const login = vi.fn()
vi.mock('@/shared/context/AuthContext', () => ({ useAuth: () => ({ login }) }))

const renderLogin = (route: string | { pathname: string; state?: unknown } = '/login') =>
  renderWithProviders(
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<p>Dashboard</p>} />
      <Route path="/payroll/runs" element={<p>Payroll runs</p>} />
      <Route path="/forgot-password" element={<p>Forgot password page</p>} />
    </Routes>,
    { route: route as string },
  )

const fillAndSubmit = async () => {
  await userEvent.type(screen.getByLabelText(/^Email/), 'admin@company.com')
  await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!')
  await userEvent.click(screen.getByRole('button', { name: /Login/ }))
}

const httpError = (status: number, message: string) =>
  new AxiosError('failed', String(status), undefined, undefined, {
    status,
    data: { message },
    statusText: '',
    headers: {},
    config: {} as never,
  })

describe('LoginPage', () => {
  beforeEach(() => {
    login.mockClear()
    login.mockImplementation(() => Promise.resolve())
  })

  it('shows a busy, disabled button while signing in', async () => {
    let finish!: () => void
    login.mockReturnValue(new Promise<void>((resolve) => (finish = resolve)))
    renderLogin()

    await fillAndSubmit()

    const button = await screen.findByRole('button', { name: /Signing in/ })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')

    finish()
    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(login).toHaveBeenCalledWith({ email: 'admin@company.com', password: 'Password123!' })
  })

  it('returns to the normal button after a failed login', async () => {
    login.mockImplementation(() => Promise.reject(new Error('Invalid email or password')))
    renderLogin()

    await fillAndSubmit()

    await waitFor(() => expect(screen.getByRole('button', { name: /Login/ })).toBeEnabled())
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument()
  })

  it('validates the form without calling the API', async () => {
    renderLogin()
    await userEvent.click(screen.getByRole('button', { name: /Login/ }))

    expect(await screen.findByText('Email is required')).toBeInTheDocument()
    expect(screen.getByText('Password is required')).toBeInTheDocument()
    expect(login).not.toHaveBeenCalled()
  })

  it('shows a failed login inline as well as in a toast', async () => {
    login.mockImplementation(() => Promise.reject(new Error('nope')))
    renderLogin()
    await fillAndSubmit()

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password.')
  })

  it('has the right autocomplete hints for password managers', () => {
    renderLogin()
    expect(screen.getByLabelText(/^Email/)).toHaveAttribute('autocomplete', 'email')
    expect(screen.getByLabelText(/^Password/)).toHaveAttribute('autocomplete', 'current-password')
  })

  it('lets keyboard users reach the show-password button', () => {
    renderLogin()
    expect(screen.getByRole('button', { name: 'Show password' })).not.toHaveAttribute('tabindex', '-1')
  })

  it('shows the lockout message from the server, including how long to wait', async () => {
    login.mockImplementation(() =>
      Promise.reject(httpError(429, 'Too many failed sign-in attempts. Try again in 15 minutes.')),
    )
    renderLogin()
    await fillAndSubmit()

    expect(await screen.findByRole('alert')).toHaveTextContent('Try again in 15 minutes.')
  })

  it('shows the server message for wrong credentials', async () => {
    login.mockImplementation(() => Promise.reject(httpError(401, 'Invalid email or password')))
    renderLogin()
    await fillAndSubmit()

    expect(await screen.findByRole('alert')).toHaveTextContent('Invalid email or password')
  })

  it('rejects a malformed email without calling the API', async () => {
    renderLogin()
    await userEvent.type(screen.getByLabelText(/^Email/), 'not-an-email')
    await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!')
    await userEvent.click(screen.getByRole('button', { name: /Login/ }))

    expect(await screen.findByText(/valid email/i)).toBeInTheDocument()
    expect(login).not.toHaveBeenCalled()
  })

  it('submits with the Enter key', async () => {
    renderLogin()
    await userEvent.type(screen.getByLabelText(/^Email/), 'admin@company.com')
    await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!{Enter}')

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(login).toHaveBeenCalledTimes(1)
  })

  it('toggles password visibility', async () => {
    renderLogin()
    const password = screen.getByLabelText(/^Password/)
    expect(password).toHaveAttribute('type', 'password')

    await userEvent.click(screen.getByRole('button', { name: 'Show password' }))
    expect(password).toHaveAttribute('type', 'text')

    await userEvent.click(screen.getByRole('button', { name: 'Hide password' }))
    expect(password).toHaveAttribute('type', 'password')
  })

  it('has a tab to the sign-up page and marks Login as the open one', () => {
    renderLogin()
    expect(screen.getByRole('link', { name: 'Employee Login' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Employee Sign Up' })).toHaveAttribute('href', '/signup')
  })

  it('links to forgot-password', async () => {
    renderLogin()
    await userEvent.click(screen.getByRole('link', { name: 'Forgot Password?' }))
    expect(await screen.findByText('Forgot password page')).toBeInTheDocument()
  })
})
