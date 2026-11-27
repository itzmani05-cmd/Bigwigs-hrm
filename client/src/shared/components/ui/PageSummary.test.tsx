import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PageSummary from './PageSummary'

describe('PageSummary', () => {
  it('lists only the figures that are not zero', () => {
    render(
      <PageSummary
        items={[
          { label: 'awaiting review', value: 4 },
          { label: 'rejected', value: 0 },
        ]}
      />,
    )
    expect(screen.getByText(/awaiting review/)).toBeInTheDocument()
    expect(screen.queryByText(/rejected/)).not.toBeInTheDocument()
  })

  it('renders nothing when there is nothing to say', () => {
    const { container } = render(<PageSummary items={[{ label: 'rejected', value: 0 }]} />)
    expect(container).toBeEmptyDOMElement()
  })
})
