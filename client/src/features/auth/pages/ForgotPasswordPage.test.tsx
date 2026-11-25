import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import ForgotPasswordPage from './ForgotPasswordPage'

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/login" element={<p>Login page</p>} />
    </Routes>,
    { route: '/forgot-password' },
  )

const submit = async (email: string) => {
  await userEvent.type(screen.getByLabelText(/^Email Address/), email)
  await userEvent.click(screen.getByRole('button', { name: 'Send Reset Link' }))
}

afterEach(() => vi.restoreAllMocks())

describe('ForgotPasswordPage', () => {
  it('validates the email before calling the API', async () => {
    const post = vi.spyOn(api, 'post')
    renderPage()
    await submit('not-an-email')

    expect(await screen.findByText('Enter a valid email address')).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()
  })

  it('confirms with the address and a resend cooldown after sending', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderPage()
    await submit('jane@company.com')

    expect(await screen.findByText('jane@company.com')).toBeInTheDocument()
    expect(post).toHaveBeenCalledWith('/auth/forgot-password', { email: 'jane@company.com' })
    expect(screen.getByRole('button', { name: /Resend link in \d+s/ })).toBeDisabled()
  })

  it('shows a busy button while the request is in flight', async () => {
    let finish!: () => void
    vi.spyOn(api, 'post').mockReturnValue(new Promise((resolve) => (finish = () => resolve({ data: {} }))))
    renderPage()
    await submit('jane@company.com')

    const button = await screen.findByRole('button', { name: /Sending/ })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
    finish()
    await screen.findByText('jane@company.com')
  })

  it('stays on the form when sending fails, so the user can retry', async () => {
    vi.spyOn(api, 'post').mockRejectedValue(new Error('network'))
    renderPage()
    await submit('jane@company.com')

    await waitFor(() => expect(screen.getByRole('button', { name: 'Send Reset Link' })).toBeEnabled())
    expect(screen.queryByText(/is on its way/)).not.toBeInTheDocument()
  })

  it('requires an email', async () => {
    const post = vi.spyOn(api, 'post')
    renderPage()
    await userEvent.click(screen.getByRole('button', { name: 'Send Reset Link' }))

    expect(await screen.findByText(/enter a valid email|email is required/i)).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()
  })

  it('gives the same confirmation whatever the account (no account enumeration)', async () => {
    // The API answers 200 for known and unknown addresses alike; the page must not hint at which.
    vi.spyOn(api, 'post').mockResolvedValue({
      data: { message: 'If an account exists for that email, a reset link has been sent.' },
    })
    renderPage()
    await submit('nobody@company.com')

    expect(await screen.findByText('nobody@company.com')).toBeInTheDocument()
    expect(screen.queryByText(/not found|no account|does not exist/i)).not.toBeInTheDocument()
  })

  it('goes back to the login page', async () => {
    renderPage()
    await userEvent.click(screen.getByRole('link', { name: /Back to Login/ }))

    expect(await screen.findByText('Login page')).toBeInTheDocument()
  })
})
