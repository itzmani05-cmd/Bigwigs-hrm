import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppFooter from './AppFooter'

const info = vi.fn()
vi.mock('sonner', () => ({ toast: { info: (message: string) => info(message) } }))

describe('AppFooter', () => {
  it('shows the version and this year’s copyright', () => {
    render(<AppFooter />)
    expect(screen.getByText('Bigwigs WorkOS v1.0')).toBeInTheDocument()
    expect(screen.getByText(`© ${new Date().getFullYear()} Bigwigs Technologies`)).toBeInTheDocument()
  })

  it('tells the person to reach their HR team', async () => {
    render(<AppFooter />)
    await userEvent.click(screen.getByRole('button', { name: 'Contact HR' }))
    expect(info).toHaveBeenCalledWith(expect.stringContaining('HR team'))
  })
})
