import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import Avatar from './Avatar'

describe('Avatar', () => {
  it('shows up to two initials when there is no photo', () => {
    const { container } = render(<Avatar name="priya devi raman" />)
    expect(screen.getByText('PD')).toBeInTheDocument()
    expect(container.querySelector('img')).toBeNull()
  })

  it('lays the photo over the initials', () => {
    const { container } = render(<Avatar name="Priya Raman" src="https://example.com/p.png" />)
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/p.png')
    // Initials stay underneath as the fallback.
    expect(screen.getByText('PR')).toBeInTheDocument()
  })

  it('falls back to the initials when the photo fails to load', () => {
    const { container } = render(<Avatar name="Priya Raman" src="https://example.com/broken.png" />)
    fireEvent.error(container.querySelector('img')!)
    expect(container.querySelector('img')).toBeNull()
    expect(screen.getByText('PR')).toBeInTheDocument()
  })

  it('tries again when given a different photo after a failure', () => {
    const { container, rerender } = render(<Avatar name="Priya Raman" src="https://example.com/broken.png" />)
    fireEvent.error(container.querySelector('img')!)
    rerender(<Avatar name="Priya Raman" src="https://example.com/new.png" />)
    expect(container.querySelector('img')).toHaveAttribute('src', 'https://example.com/new.png')
  })
})
