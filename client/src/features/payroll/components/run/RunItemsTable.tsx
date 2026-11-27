import { RunItemCard } from './RunItemCard'
import { RunItemTableRow } from './RunItemRows'
import type { RunDetail } from '@/features/payroll/api/payroll'
import type { PayrollRunItems } from '@/features/payroll/hooks/usePayrollRunItems'
import { PAGE_SIZE, pageRange } from '@/features/payroll/utils/payrollHelpers'
import { getApiErrorMessage } from '@/shared/api/client'
import { TableSkeleton } from '@/shared/components/ui/Skeleton'
import { EmptyState, ErrorState } from '@/shared/components/ui/States'
import TableFooter from '@/shared/components/ui/TableFooter'
import {
  tableBusyClass,
  tableClass,
  tableFrameClass,
  tbodyClass,
  thClass,
  theadClass,
} from '@/shared/components/ui/tableStyles'

interface RunItemsTableProps {
  run: RunDetail
  list: PayrollRunItems
  onSelect: (itemId: string) => void
}

export const RunItemsTable = ({ run, list, onSelect }: RunItemsTableProps) => {
  const { itemsQuery, items, total, page, setPage } = list
  const { rangeStart, rangeEnd, totalPages } = pageRange(page, PAGE_SIZE, total)
  const isFinalized = run.status === 'FINALIZED'

  if (itemsQuery.error) {
    return <ErrorState message={getApiErrorMessage(itemsQuery.error, 'Could not load employees in this run.')} />
  }
  return (
    <div className={tableFrameClass}>
      {itemsQuery.isLoading ? (
        <TableSkeleton columns={9} />
      ) : items.length === 0 ? (
        <EmptyState
          message={
            run.status === 'DRAFT'
              ? 'Not calculated yet. Calculate payroll to see each employee’s pay.'
              : run.status === 'CANCELLED'
                ? 'This run was cancelled.'
                : 'No employees match your search.'
          }
        />
      ) : (
        <>
          <ul className="divide-y divide-border-base xl:hidden">
            {items.map((item, index) => (
              <RunItemCard key={item.id} item={item} index={index} isFinalized={isFinalized} onSelect={onSelect} />
            ))}
          </ul>
          <div
            className={`hidden overflow-x-auto table-scroll transition-opacity xl:block ${itemsQuery.isPlaceholderData ? tableBusyClass : ''}`}
            aria-busy={itemsQuery.isPlaceholderData}
          >
            <table className={tableClass}>
              <thead className={theadClass}>
                <tr>
                  <th className={thClass}>Employee</th>
                  <th className={thClass}>Department</th>
                  <th className={thClass}>Shift</th>
                  <th className={`${thClass} text-right`}>Paid Days</th>
                  <th className={`${thClass} text-right`}>Gross</th>
                  <th className={`${thClass} text-right`}>Deductions</th>
                  <th className={`${thClass} text-right`}>Net Salary</th>
                  <th className={thClass}>Status</th>
                  {run.status === 'FINALIZED' && <th className={thClass}>Payment</th>}
                </tr>
              </thead>
              <tbody className={tbodyClass}>
                {items.map((item, index) => (
                  <RunItemTableRow
                    key={item.id}
                    item={item}
                    index={index}
                    isFinalized={isFinalized}
                    onSelect={onSelect}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
      <TableFooter
        total={total}
        rangeStart={rangeStart}
        rangeEnd={rangeEnd}
        noun="employees"
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        compact
      />
    </div>
  )
}
