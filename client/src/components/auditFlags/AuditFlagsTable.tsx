import { MoreVertical } from 'lucide-react'
import { FLAG_TYPE_LABELS, type AuditFlag } from '../../lib/auditFlagsMock'
import Badge from '../ui/Badge'
import PriorityIndicator from './PriorityIndicator'

const dateOnly = (value: string) => new Date(value).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })
const timeOnly = (value: string) => new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

const AuditFlagsTable = ({ flags, onSelect }: { flags: AuditFlag[]; onSelect: (flag: AuditFlag) => void }) => (
  <>
    {/* Desktop / tablet table */}
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border-base text-xs font-semibold uppercase text-on-surface-variant">
          <tr>
            <th className="px-5 py-3">Flag</th>
            <th className="px-5 py-3">Employee</th>
            <th className="px-5 py-3">Date</th>
            <th className="px-5 py-3">Type</th>
            <th className="px-5 py-3">Priority</th>
            <th className="px-5 py-3">Detected</th>
            <th className="px-5 py-3">Status</th>
            <th className="px-5 py-3">Assigned To</th>
            <th className="px-5 py-3" />
          </tr>
        </thead>
        <tbody className="divide-y divide-border-base">
          {flags.map((flag) => (
            <tr
              key={flag.id}
              onClick={() => onSelect(flag)}
              className="cursor-pointer hover:bg-surface-container-low"
            >
              <td className="whitespace-nowrap px-5 py-3 font-semibold text-on-surface">{flag.id}</td>
              <td className="px-5 py-3">
                <p className="font-semibold text-on-surface">{flag.employeeName}</p>
                <p className="text-xs text-on-surface-variant">{flag.employeeCode}</p>
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{dateOnly(flag.attendanceDate)}</td>
              <td className="px-5 py-3 text-on-surface-variant">{FLAG_TYPE_LABELS[flag.flagType]}</td>
              <td className="whitespace-nowrap px-5 py-3">
                <PriorityIndicator priority={flag.priority} />
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{timeOnly(flag.detectedAt)}</td>
              <td className="whitespace-nowrap px-5 py-3">
                <Badge status={flag.status} />
              </td>
              <td className="whitespace-nowrap px-5 py-3 text-on-surface-variant">{flag.assignedTo ?? '—'}</td>
              <td className="px-5 py-3 text-right">
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation()
                    onSelect(flag)
                  }}
                  aria-label={`Open ${flag.id}`}
                  className="rounded-lg p-1 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                >
                  <MoreVertical size={16} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile card list */}
    <ul className="flex flex-col divide-y divide-border-base md:hidden">
      {flags.map((flag) => (
        <li key={flag.id}>
          <button
            type="button"
            onClick={() => onSelect(flag)}
            className="flex w-full flex-col gap-1.5 px-4 py-3 text-left hover:bg-surface-container-low"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-on-surface">{flag.id}</span>
              <Badge status={flag.status} />
            </div>
            <p className="text-sm text-on-surface">{flag.employeeName}</p>
            <p className="text-xs text-on-surface-variant">
              {flag.employeeCode} · {FLAG_TYPE_LABELS[flag.flagType]}
            </p>
            <div className="flex items-center justify-between gap-2 pt-1">
              <PriorityIndicator priority={flag.priority} />
              <span className="text-xs text-on-surface-variant">{dateOnly(flag.attendanceDate)}</span>
            </div>
          </button>
        </li>
      ))}
    </ul>
  </>
)

export default AuditFlagsTable
