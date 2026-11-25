export const downloadCsv = (filename: string, header: string[], rows: Array<Array<string | number | null>>) => {
  const escape = (value: string | number | null) => {
    const text = value === null ? '' : String(value)
    return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
  }
  const csv = [header, ...rows].map((row) => row.map(escape).join(',')).join('\n')
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

export { formatInr, MONTHS, humanize } from '@/features/payroll/utils/payrollFormat'
export { type Paginated } from './common'
export { type ComponentType, type CalculationType, COMPONENT_TYPES, CALCULATION_TYPES, type SalaryComponent, type SalaryComponentInput, type ComponentList, fetchComponents, createComponent, updateComponent, deleteComponent } from './components'
export { type StructureDetail, type StructureInput, type SalaryBreakdown, type StructureList, fetchStructures, fetchStructure, previewStructure, createStructure, updateStructure, deleteStructure } from './structures'
export { type StatutoryType, type StatutoryRuleRow, type StatutoryRuleInput, type ProfessionalTaxInput, fetchStatutoryRules, createStatutoryRule, updateStatutoryRule, deleteStatutoryRule, createProfessionalTaxRule, updateProfessionalTaxRule, deleteProfessionalTaxRule } from './statutory'
export { type PayrollEmployeeList, type PayrollEmployeeDetail, type AssignSalaryInput, fetchPayrollEmployees, fetchPayrollEmployee, assignSalary, endSalary, removeSalary } from './employees'
export { type RunStatus, RUN_STATUSES, type LopMethod, LOP_METHOD_LABEL, TIMELINE_LABEL, type MissingSalary, type RunDetail, type RunItemRow, type ItemLine, type RunItemDetail, ADJUSTMENT_TYPES, type AdjustmentInput, type RunList, fetchRuns, fetchRun, fetchRunItems, exportRun, fetchRunItem, createRun, deleteRun, calculateRun, runAction, holdItem, releaseItem, addAdjustment, removeAdjustment, markPaymentsPaid, failPayment, publishPayslips } from './runs'
export { type PayrollOverview, type PayrollChartPoint, fetchOverview } from './overview'
