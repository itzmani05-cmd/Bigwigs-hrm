import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { api } from '../lib/api'
import { renderWithProviders } from '../test/utils'
import ForgotPasswordPage from './ForgotPasswordPage'

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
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
})
