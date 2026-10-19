import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import AttendanceTrendCard from './AttendanceTrendCard'

const chart = vi.fn()
vi.mock('./AttendanceTrendChart', () => ({
  default: (props: { trend: unknown[] }) => {
    chart(props)
    return <div data-testid="attendance-chart">{props.trend.length} weeks</div>
  },
}))

const week = (label: string, expectedDays: number, attendedDays: number, rate: number | null) => ({
  weekStart: '2026-10-05',
  label,
  expectedDays,
  attendedDays,
  rate,
})

describe('AttendanceTrendCard', () => {
  it('keeps its heading but says nothing is recorded, rather than plotting zeros', () => {
    chart.mockClear()
    render(<AttendanceTrendCard trend={[week('W1', 0, 0, null), week('W2', 0, 0, null)]} />)

    expect(screen.getByText('Team Attendance Trend')).toBeInTheDocument()
    expect(screen.getByText('No attendance recorded yet')).toBeInTheDocument()
    expect(screen.getByText('—')).toBeInTheDocument()
    expect(screen.queryByTestId('attendance-chart')).not.toBeInTheDocument()
    expect(chart).not.toHaveBeenCalled()
  })

  it('treats an empty trend the same way', () => {
    render(<AttendanceTrendCard trend={[]} />)
    expect(screen.getByText('No attendance recorded yet')).toBeInTheDocument()
  })

  it('plots the weeks and shows this week’s rate once there is data', async () => {
    render(<AttendanceTrendCard trend={[week('W1', 20, 18, 90), week('W2', 20, 19, 95)]} />)

    expect(await screen.findByTestId('attendance-chart')).toHaveTextContent('2 weeks')
    expect(screen.getByText('95%')).toBeInTheDocument()
    expect(screen.queryByText('No attendance recorded yet')).not.toBeInTheDocument()
  })
})
