import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import PageSummary from './PageSummary'
import StatTile from './StatTile'

describe('StatTile', () => {
  it('shows the label and figure in the neutral colour by default', () => {
    render(<StatTile label="Open tasks" value={12} />)
    expect(screen.getByText('Open tasks')).toBeInTheDocument()
    expect(screen.getByText('12')).not.toHaveClass('text-danger-text')
  })

  it('turns the figure red only when flagged', () => {
    render(<StatTile label="Overdue" value={3} alert />)
    expect(screen.getByText('3')).toHaveClass('text-danger-text')
  })
})

describe('PageSummary', () => {
  it('lists only the figures that are not zero', () => {
    render(<PageSummary items={[{ label: 'awaiting review', value: 4 }, { label: 'rejected', value: 0 }]} />)
    expect(screen.getByText(/awaiting review/)).toBeInTheDocument()
    expect(screen.queryByText(/rejected/)).not.toBeInTheDocument()
  })

  it('renders nothing when there is nothing to say', () => {
    const { container } = render(<PageSummary items={[{ label: 'rejected', value: 0 }]} />)
    expect(container).toBeEmptyDOMElement()
  })
})
