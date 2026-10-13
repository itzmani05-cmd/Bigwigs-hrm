import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { AxiosError, type AxiosResponse } from 'axios'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '../test/utils'
import SignupPage from './SignupPage'

const register = vi.fn()
vi.mock('../context/AuthContext', () => ({ useAuth: () => ({ register }) }))

const renderSignup = () =>
  renderWithProviders(
    <Routes>
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<p>Dashboard</p>} />
    </Routes>,
    { route: '/signup' },
  )

const httpError = (status: number, message: string) =>
  new AxiosError('failed', 'ERR_BAD_REQUEST', undefined, undefined, {
    status,
    data: { message },
  } as AxiosResponse)

const fill = async (over: Partial<Record<'name' | 'email' | 'password' | 'confirm', string>> = {}, agree = true) => {
  await userEvent.type(screen.getByLabelText(/^Full Name/), over.name ?? '  Jane Doe  ')
  await userEvent.type(screen.getByLabelText(/^Work Email/), over.email ?? 'jane@company.com')
  await userEvent.type(screen.getByLabelText(/^Password/), over.password ?? 'Password1')
  await userEvent.type(screen.getByLabelText(/^Confirm Password/), over.confirm ?? over.password ?? 'Password1')
  if (agree) await userEvent.click(screen.getByLabelText(/I agree to the/))
  await userEvent.click(screen.getByRole('button', { name: 'Sign Up' }))
}

describe('SignupPage', () => {
  beforeEach(() => {
    register.mockReset()
    register.mockResolvedValue(undefined)
  })

  it('creates the account with a trimmed name and goes to the dashboard', async () => {
    renderSignup()
    await fill()

    expect(await screen.findByText('Dashboard')).toBeInTheDocument()
    expect(register).toHaveBeenCalledWith({ fullName: 'Jane Doe', email: 'jane@company.com', password: 'Password1' })
  })

  it('does not call the API when the form is invalid', async () => {
    renderSignup()
    await fill({ password: 'short', confirm: 'different' }, false)

    expect(await screen.findByText('Must be at least 8 characters.')).toBeInTheDocument()
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    expect(screen.getByText('You must agree to the Terms of Service and Privacy Policy')).toBeInTheDocument()
    expect(register).not.toHaveBeenCalled()
  })

  it('requires a number in the password', async () => {
    renderSignup()
    await fill({ password: 'Passwordonly' })
    expect(await screen.findByText('Must contain a number.')).toBeInTheDocument()
    expect(register).not.toHaveBeenCalled()
  })

  it('shows a duplicate email on the email field', async () => {
    register.mockRejectedValue(httpError(409, 'A user with this email already exists'))
    renderSignup()
    await fill()

    expect(await screen.findByText(/account with this email already exists/i)).toBeInTheDocument()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Sign Up' })).toBeEnabled())
  })

  it('shows other failures in an alert banner', async () => {
    register.mockRejectedValue(httpError(500, 'Server exploded'))
    renderSignup()
    await fill()

    expect(await screen.findByRole('alert')).toHaveTextContent('Server exploded')
  })

  it('links to the real terms and privacy pages', () => {
    renderSignup()
    expect(screen.getByRole('link', { name: 'Terms of Service' })).toHaveAttribute('href', '/terms')
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '/privacy')
  })
})
