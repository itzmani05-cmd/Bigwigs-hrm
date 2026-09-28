"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EMPLOYEE_SUMMARY_SELECT = void 0;
exports.buildPayrollItemWhere = buildPayrollItemWhere;
exports.employeeDisplayName = employeeDisplayName;
function buildPayrollItemWhere(query, scopedEmployeeId) {
    const employeeFilters = {};
    if (query.departmentId) {
        employeeFilters.departmentId = query.departmentId;
    }
    if (query.employmentType) {
        employeeFilters.employmentType = query.employmentType;
    }
    if (query.location) {
        employeeFilters.workLocation = query.location;
    }
    if (query.salaryStructureId) {
        employeeFilters.salaries = {
            some: { salaryStructureId: query.salaryStructureId, isActive: true },
        };
    }
    const runFilters = {};
    if (query.payrollMonth) {
        runFilters.payrollMonth = query.payrollMonth;
    }
    if (query.payrollYear) {
        runFilters.payrollYear = query.payrollYear;
    }
    if (query.payrollRunStatus) {
        runFilters.status = query.payrollRunStatus;
    }
    if (query.periodStart || query.periodEnd) {
        runFilters.periodStart = query.periodStart
            ? { gte: new Date(query.periodStart) }
            : undefined;
        runFilters.periodEnd = query.periodEnd
            ? { lte: new Date(query.periodEnd) }
            : undefined;
    }
    return {
        payrollRunId: query.payrollRunId,
        status: query.payrollItemStatus,
        employeeId: scopedEmployeeId ?? query.employeeId,
        employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
        payrollRun: Object.keys(runFilters).length ? runFilters : undefined,
    };
}
exports.EMPLOYEE_SUMMARY_SELECT = {
    id: true,
    employeeCode: true,
    firstName: true,
    lastName: true,
    displayName: true,
    employmentType: true,
    employmentStatus: true,
    workLocation: true,
    department: { select: { id: true, name: true, code: true } },
    designation: { select: { id: true, name: true, code: true } },
};
function employeeDisplayName(employee) {
    return (employee.displayName ??
        [employee.firstName, employee.lastName].filter(Boolean).join(' '));
}
//# sourceMappingURL=payroll-item-where.util.js.map