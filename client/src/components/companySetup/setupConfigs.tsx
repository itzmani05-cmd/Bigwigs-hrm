import { Briefcase, Building2, CalendarRange, Clock } from 'lucide-react'
import type { Department, Designation, LeaveType, Shift } from '../../types/api'
import type { FormValues, SetupConfig } from './SetupSection'

const text = (values: FormValues, key: string) => String(values[key] ?? '').trim()
const optionalText = (values: FormValues, key: string) => text(values, key) || undefined

const NameCell = ({ name, code, description }: { name: string; code: string; description?: string | null }) => (
  <div className="min-w-0">
    <p className="font-semibold text-on-surface">{name}</p>
    <p className="truncate text-xs text-on-surface-variant">
      <span className="font-mono">{code}</span>
      {description ? ` · ${description}` : ''}
    </p>
  </div>
)

const YesNo = ({ value, yes, no }: { value: boolean; yes: string; no: string }) => (
  <span
    className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${
      value ? 'bg-primary/10 text-primary' : 'bg-on-surface-variant/10 text-on-surface-variant'
    }`}
  >
    {value ? yes : no}
  </span>
)

// ---------------------------------------------------------------------------
// Departments & designations
// ---------------------------------------------------------------------------

const nameCodeFields = (namePlaceholder: string) => [
  { key: 'name', label: 'Name', type: 'text' as const, required: true, placeholder: namePlaceholder, half: true },
  { key: 'code', label: 'Code', type: 'text' as const, required: true, placeholder: 'Auto from name', half: true, hint: 'Short unique code, e.g. ENG.' },
  { key: 'description', label: 'Description', type: 'textarea' as const, placeholder: 'What this covers (optional)' },
]

export const departmentsConfig: SetupConfig<Department> = {
  endpoint: '/departments',
  queryKey: 'departments',
  title: 'Departments',
  description: 'Teams people belong to.',
  noun: 'department',
  icon: Building2,
  permissions: { create: 'departments:create', update: 'departments:update', delete: 'departments:delete' },
  fields: nameCodeFields('e.g. Engineering'),
  columns: [{ label: 'Department', render: (row) => <NameCell name={row.name} code={row.code} description={row.description} /> }],
  emptyValues: { name: '', code: '', description: '' },
  toForm: (row) => ({ name: row.name, code: row.code, description: row.description ?? '' }),
  toPayload: (values) => ({ name: text(values, 'name'), code: text(values, 'code'), description: optionalText(values, 'description') }),
}

export const designationsConfig: SetupConfig<Designation> = {
  endpoint: '/designations',
  queryKey: 'designations',
  title: 'Designations',
  description: 'Job titles shown on profiles.',
  noun: 'designation',
  icon: Briefcase,
  permissions: { create: 'designations:create', update: 'designations:update', delete: 'designations:delete' },
  fields: nameCodeFields('e.g. Software Engineer'),
  columns: [{ label: 'Designation', render: (row) => <NameCell name={row.name} code={row.code} description={row.description} /> }],
  emptyValues: { name: '', code: '', description: '' },
  toForm: (row) => ({ name: row.name, code: row.code, description: row.description ?? '' }),
  toPayload: (values) => ({ name: text(values, 'name'), code: text(values, 'code'), description: optionalText(values, 'description') }),
}

// ---------------------------------------------------------------------------
// Shifts
// ---------------------------------------------------------------------------

/** Shift times come back as "1970-01-01T09:30:00.000Z" (a time-of-day column); take "09:30". */
export const timeOf = (value: string) => value.slice(11, 16)

const minutesOf = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

const shiftLengthMinutes = (shift: Shift) => {
  const start = minutesOf(timeOf(shift.startTime))
  let end = minutesOf(timeOf(shift.endTime))
  if (end <= start) end += 24 * 60 // overnight
  return end - start
}

const hours = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m ? `${h}h ${m}m` : `${h}h`
}

/** A 24-hour strip with the shift's span highlighted (wraps past midnight for night shifts). */
const ShiftBar = ({ shift }: { shift: Shift }) => {
  const start = minutesOf(timeOf(shift.startTime))
  const length = shiftLengthMinutes(shift)
  const day = 24 * 60
  const segments =
    start + length <= day
      ? [{ left: start, width: length }]
      : [
          { left: start, width: day - start },
          { left: 0, width: start + length - day },
        ]
  return (
    <div className="w-40">
      <div className="relative h-2 overflow-hidden rounded-full bg-surface-container-high" aria-hidden="true">
        {segments.map((segment) => (
          <span
            key={segment.left}
            className="absolute inset-y-0 rounded-full bg-primary"
            style={{ left: `${(segment.left / day) * 100}%`, width: `${(segment.width / day) * 100}%` }}
          />
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] text-outline">
        <span>00</span>
        <span>06</span>
        <span>12</span>
        <span>18</span>
        <span>24</span>
      </div>
    </div>
  )
}

export const shiftsConfig: SetupConfig<Shift> = {
  endpoint: '/shifts',
  queryKey: 'shifts',
  title: 'Shifts & timings',
  description: 'Working hours used for late / early check-out.',
  noun: 'shift',
  icon: Clock,
  permissions: { create: 'shifts:create', update: 'shifts:update', delete: 'shifts:delete' },
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. General shift', half: true },
    { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'Auto from name', half: true },
    { key: 'startTime', label: 'Starts at', type: 'time', required: true, half: true },
    { key: 'endTime', label: 'Ends at', type: 'time', required: true, half: true },
    { key: 'breakDurationMinutes', label: 'Break (minutes)', type: 'number', half: true, placeholder: '60' },
    {
      key: 'lateGraceMinutes',
      label: 'Late grace (minutes)',
      type: 'number',
      half: true,
      placeholder: '10',
      hint: 'Check-ins within this window still count as on time.',
    },
    { key: 'isOvernight', label: 'Overnight shift', type: 'checkbox', hint: 'Ends the next day (e.g. 22:00 – 06:00).' },
  ],
  columns: [
    { label: 'Shift', render: (row) => <NameCell name={row.name} code={row.code} /> },
    {
      label: 'Timing',
      render: (row) => (
        <div>
          <p className="whitespace-nowrap font-semibold text-on-surface">
            {timeOf(row.startTime)} – {timeOf(row.endTime)}
          </p>
          <p className="text-xs text-on-surface-variant">
            {hours(shiftLengthMinutes(row))}
            {row.isOvernight ? ' · overnight' : ''}
          </p>
        </div>
      ),
    },
    { label: 'Day', render: (row) => <ShiftBar shift={row} /> },
    {
      label: 'Break / grace',
      render: (row) => (
        <span className="whitespace-nowrap text-on-surface-variant">
          {row.breakDurationMinutes}m break · {row.lateGraceMinutes}m grace
        </span>
      ),
    },
  ],
  emptyValues: { name: '', code: '', startTime: '09:00', endTime: '18:00', breakDurationMinutes: '60', lateGraceMinutes: '10', isOvernight: false },
  toForm: (row) => ({
    name: row.name,
    code: row.code,
    startTime: timeOf(row.startTime),
    endTime: timeOf(row.endTime),
    breakDurationMinutes: String(row.breakDurationMinutes),
    lateGraceMinutes: String(row.lateGraceMinutes),
    isOvernight: row.isOvernight,
  }),
  toPayload: (values) => ({
    name: text(values, 'name'),
    code: text(values, 'code'),
    startTime: text(values, 'startTime'),
    endTime: text(values, 'endTime'),
    breakDurationMinutes: Number(values.breakDurationMinutes || 0),
    lateGraceMinutes: Number(values.lateGraceMinutes || 0),
    isOvernight: Boolean(values.isOvernight),
  }),
}

// ---------------------------------------------------------------------------
// Leave policy
// ---------------------------------------------------------------------------

export const leaveTypesConfig: SetupConfig<LeaveType> = {
  endpoint: '/leave-types',
  queryKey: 'leave-types',
  title: 'Leave policy',
  description: 'Leave types and yearly allowance.',
  noun: 'leave type',
  icon: CalendarRange,
  permissions: { create: 'leave-types:create', update: 'leave-types:update', delete: 'leave-types:delete' },
  fields: [
    { key: 'name', label: 'Name', type: 'text', required: true, placeholder: 'e.g. Casual Leave', half: true },
    { key: 'code', label: 'Code', type: 'text', required: true, placeholder: 'Auto from name', half: true },
    { key: 'defaultDaysPerYear', label: 'Days per year', type: 'number', required: true, placeholder: '12', half: true },
    { key: 'description', label: 'Description', type: 'textarea', placeholder: 'When this leave can be used (optional)' },
    { key: 'isPaid', label: 'Paid leave', type: 'checkbox', hint: 'Unpaid leave counts as loss of pay in payroll.' },
    { key: 'allowHalfDay', label: 'Allow half-day', type: 'checkbox' },
    { key: 'requiresAttachment', label: 'Requires attachment', type: 'checkbox', hint: 'e.g. a medical certificate.' },
  ],
  columns: [
    { label: 'Leave type', render: (row) => <NameCell name={row.name} code={row.code} description={row.description} /> },
    {
      label: 'Days / year',
      render: (row) => <span className="text-base font-bold text-on-surface">{Number(row.defaultDaysPerYear)}</span>,
    },
    {
      label: 'Rules',
      render: (row) => (
        <div className="flex flex-wrap gap-1.5">
          <YesNo value={row.isPaid} yes="Paid" no="Unpaid" />
          <YesNo value={row.allowHalfDay} yes="Half-day OK" no="Full days only" />
          {row.requiresAttachment && <YesNo value yes="Attachment needed" no="" />}
        </div>
      ),
    },
  ],
  emptyValues: { name: '', code: '', defaultDaysPerYear: '12', description: '', isPaid: true, allowHalfDay: true, requiresAttachment: false },
  toForm: (row) => ({
    name: row.name,
    code: row.code,
    defaultDaysPerYear: String(Number(row.defaultDaysPerYear)),
    description: row.description ?? '',
    isPaid: row.isPaid,
    allowHalfDay: row.allowHalfDay,
    requiresAttachment: row.requiresAttachment,
  }),
  toPayload: (values) => ({
    name: text(values, 'name'),
    code: text(values, 'code'),
    defaultDaysPerYear: Number(values.defaultDaysPerYear || 0),
    description: optionalText(values, 'description'),
    isPaid: Boolean(values.isPaid),
    allowHalfDay: Boolean(values.allowHalfDay),
    requiresAttachment: Boolean(values.requiresAttachment),
  }),
  summary: (rows) => {
    const active = rows.filter((row) => row.isActive)
    const paidDays = active.filter((row) => row.isPaid).reduce((sum, row) => sum + Number(row.defaultDaysPerYear), 0)
    return (
      <p className="text-sm text-on-surface-variant">
        Each employee gets <span className="font-bold text-on-surface">{paidDays} paid days</span> a year across{' '}
        <span className="font-bold text-on-surface">{active.length}</span> active leave type{active.length === 1 ? '' : 's'}.
      </p>
    )
  },
}
