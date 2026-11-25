import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { api } from '@/shared/api/client'
import { renderWithProviders } from '@/test/utils'
import ResetPasswordPage from './ResetPasswordPage'

const renderAt = (route: string) =>
  renderWithProviders(
    <Routes>
      <Route path="/reset-password" element={<ResetPasswordPage />} />
      <Route path="/login" element={<p>Login screen</p>} />
    </Routes>,
    { route },
  )

describe('ResetPasswordPage', () => {
  it('asks for a new link when the token is missing', () => {
    renderAt('/reset-password')
    expect(screen.getByText('Reset link is incomplete')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Request a new link' })).toHaveAttribute('href', '/forgot-password')
  })

  it('validates the new password before calling the API', async () => {
    const post = vi.spyOn(api, 'post')
    renderAt('/reset-password?token=abc')

    await userEvent.type(screen.getByLabelText(/^New Password/), 'short')
    await userEvent.type(screen.getByLabelText(/Confirm New Password/), 'different')
    await userEvent.click(screen.getByRole('button', { name: 'Update Password' }))

    expect(await screen.findByText('Must be at least 8 characters.')).toBeInTheDocument()
    expect(screen.getByText('Passwords do not match')).toBeInTheDocument()
    expect(post).not.toHaveBeenCalled()
  })

  it('sends the token with the new password, then goes to login', async () => {
    const post = vi.spyOn(api, 'post').mockResolvedValue({ data: {} })
    renderAt('/reset-password?token=abc123')

    await userEvent.type(screen.getByLabelText(/^New Password/), 'NewPassword1!')
    await userEvent.type(screen.getByLabelText(/Confirm New Password/), 'NewPassword1!')
    await userEvent.click(screen.getByRole('button', { name: 'Update Password' }))

    await waitFor(() =>
      expect(post).toHaveBeenCalledWith('/auth/reset-password', { token: 'abc123', password: 'NewPassword1!' }),
    )
    expect(await screen.findByText('Login screen')).toBeInTheDocument()
  })

  it('stays on the page when the token is rejected', async () => {
    vi.spyOn(api, 'post').mockRejectedValue(new Error('Invalid or expired reset token'))
    renderAt('/reset-password?token=expired')

    await userEvent.type(screen.getByLabelText(/^New Password/), 'NewPassword1!')
    await userEvent.type(screen.getByLabelText(/Confirm New Password/), 'NewPassword1!')
    await userEvent.click(screen.getByRole('button', { name: 'Update Password' }))

    await waitFor(() => expect(screen.getByRole('button', { name: 'Update Password' })).toBeEnabled())
    expect(screen.queryByText('Login screen')).not.toBeInTheDocument()
  })
})
