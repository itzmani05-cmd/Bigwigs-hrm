// "Is there anything to draw?" checks for the dashboard charts. Each chart
// shows a plain "no data yet" message instead of an empty grid, and decides
// before the charting library is even downloaded.

export const hasRevenue = (points: { invoiced: number; paid: number }[]) =>
  points.some((p) => p.invoiced > 0 || p.paid > 0)

export const hasAttendanceTrend = (weeks: { expectedDays: number; attendedDays: number }[]) =>
  weeks.some((week) => week.expectedDays > 0 || week.attendedDays > 0)

export const hasPayrollSummary = (months: { netSalary: number; deductions: number; employerContribution: number }[]) =>
  months.some((m) => m.netSalary > 0 || m.deductions > 0 || m.employerContribution > 0)
