import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { renderWithProviders } from '@/test/utils'
import SignupPage from './SignupPage'

const register = vi.fn()
vi.mock('@/shared/context/AuthContext', () => ({ useAuth: () => ({ register }) }))
vi.mock('@/shared/api/client', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/shared/api/client')>()),
  api: { get: vi.fn().mockResolvedValue({ data: [] }) },
}))

const renderSignup = () =>
  renderWithProviders(
    <Routes>
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/dashboard" element={<p>Dashboard</p>} />
      <Route path="/login" element={<p>Login page</p>} />
    </Routes>,
    { route: '/signup' },
  )

describe('SignupPage', () => {
  beforeEach(() => {
    register.mockReset()
    register.mockResolvedValue(undefined)
  })

  it('waits for approval after signing up instead of opening the app', async () => {
    renderSignup()

    await userEvent.type(screen.getByLabelText(/^Full Name/), 'New Person')
    await userEvent.type(screen.getByLabelText(/^Email/), 'new@company.com')
    await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!')
    await userEvent.type(screen.getByLabelText(/^Confirm Password/), 'Password123!')
    await userEvent.click(screen.getByRole('button', { name: /Sign Up/ }))

    expect(await screen.findByRole('heading', { name: 'Awaiting approval' })).toBeInTheDocument()
    expect(screen.getByText('new@company.com')).toBeInTheDocument()
    expect(screen.queryByText('Dashboard')).not.toBeInTheDocument()
    expect(register).toHaveBeenCalledWith(expect.objectContaining({ email: 'new@company.com', fullName: 'New Person' }))
  })

  it('stays on the form and shows the error when sign up fails', async () => {
    register.mockRejectedValue(new Error('boom'))
    renderSignup()

    await userEvent.type(screen.getByLabelText(/^Full Name/), 'New Person')
    await userEvent.type(screen.getByLabelText(/^Email/), 'new@company.com')
    await userEvent.type(screen.getByLabelText(/^Password/), 'Password123!')
    await userEvent.type(screen.getByLabelText(/^Confirm Password/), 'Password123!')
    await userEvent.click(screen.getByRole('button', { name: /Sign Up/ }))

    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Awaiting approval' })).not.toBeInTheDocument()
  })
})
