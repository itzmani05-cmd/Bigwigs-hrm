import Pagination from './Pagination'

interface TableFooterProps {
  total: number
  rangeStart: number
  rangeEnd: number
  noun: string
  page: number
  totalPages: number
  onPageChange: (page: number) => void
}

// Nothing to summarise or paginate when the table is empty — the empty state says it.
const TableFooter = ({ total, rangeStart, rangeEnd, noun, page, totalPages, onPageChange }: TableFooterProps) =>
  total === 0 ? null : (
    <div className="flex flex-col gap-3 border-t border-border-base px-5 py-3 text-caption text-on-surface-variant sm:flex-row sm:items-center sm:justify-between">
      <span>{`Showing ${rangeStart} to ${rangeEnd} of ${total} ${noun}`}</span>
      <Pagination page={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )

export default TableFooter
