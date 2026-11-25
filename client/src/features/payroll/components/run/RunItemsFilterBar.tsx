import PayrollFilterBar, { payrollSelectClass } from '@/features/payroll/components/PayrollFilterBar'
import type { PayrollRunItems } from '@/features/payroll/hooks/usePayrollRunItems'

export const RunItemsFilterBar = ({ list }: { list: PayrollRunItems }) => {
  const { search, setSearch, status, setStatus, setPage, filterChips } = list
  return (
    <PayrollFilterBar
      searchValue={search}
      onSearchChange={(v) => {
        setSearch(v)
        setPage(1)
      }}
      searchPlaceholder="Search employees in this run..."
      onReset={() => {
        setSearch('')
        setStatus('')
        setPage(1)
      }}
      hasFilters={Boolean(search || status)}
      chips={filterChips}
      compact
    >
      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value)
          setPage(1)
        }}
        aria-label="Status"
        className={`${payrollSelectClass} min-w-[9.5rem] flex-1 sm:flex-none`}
      >
        <option value="">All</option>
        <option value="CALCULATED">Calculated</option>
        <option value="HOLD">On hold</option>
      </select>
    </PayrollFilterBar>
  )
}
