import type { ReactNode } from 'react'
import { EmptyState } from './States'

export interface MiniRecordTableColumn<T> {
  header: string
  render: (row: T) => ReactNode
  className?: string
}

interface MiniRecordTableProps<T> {
  columns: MiniRecordTableColumn<T>[]
  rows: T[]
  rowKey: (row: T) => string
  emptyMessage?: string
}

const MiniRecordTable = <T,>({ columns, rows, rowKey, emptyMessage = 'No records yet.' }: MiniRecordTableProps<T>) => {
  if (rows.length === 0) return <EmptyState message={emptyMessage} />
  return (
    <table className="w-full text-left text-sm">
      <thead className="border-b border-border-base bg-surface-container-low text-xs font-semibold uppercase tracking-wide text-on-surface-variant">
        <tr>
          {columns.map((column) => (
            <th key={column.header} className="py-2 pr-3">
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-border-base">
        {rows.map((row) => (
          <tr key={rowKey(row)}>
            {columns.map((column) => (
              <td key={column.header} className={`py-2 pr-3 ${column.className ?? 'text-on-surface-variant'}`}>
                {column.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export default MiniRecordTable
