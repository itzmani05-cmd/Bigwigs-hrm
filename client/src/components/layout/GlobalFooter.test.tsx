import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import GlobalFooter from './GlobalFooter'

describe('GlobalFooter', () => {
  it('is one quiet line: owner, version and a support number', () => {
    render(<GlobalFooter />)
    expect(screen.getByText(new RegExp(`© ${new Date().getFullYear()} Bigwigs Technologies Private Limited`))).toBeInTheDocument()
    expect(screen.getByText(/Version 1\.0\.0/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: '+91 6369925623' })).toHaveAttribute('href', 'tel:+916369925623')
  })

  it('has no marketing: no logo, tagline, call-to-action or social links', () => {
    const { container } = render(<GlobalFooter />)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.queryByText(/People\s*•\s*Projects/)).not.toBeInTheDocument()
    expect(screen.queryByText(/Need Help/)).not.toBeInTheDocument()
    expect(screen.queryByText(/All rights reserved/)).not.toBeInTheDocument()
    for (const name of ['LinkedIn', 'X', 'YouTube', 'Gmail']) {
      expect(screen.queryByLabelText(name)).not.toBeInTheDocument()
    }
    // Only the support number is a link.
    expect(screen.getAllByRole('link')).toHaveLength(1)
  })

  it('stays short, so it does not push the page down', () => {
    const { container } = render(<GlobalFooter />)
    expect(container.querySelectorAll('p')).toHaveLength(2)
  })
})
