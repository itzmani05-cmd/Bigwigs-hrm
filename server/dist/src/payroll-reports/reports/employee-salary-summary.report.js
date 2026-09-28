"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS = exports.SALARY_SUMMARY_SORT_FIELDS = void 0;
exports.generateEmployeeSalarySummary = generateEmployeeSalarySummary;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.SALARY_SUMMARY_SORT_FIELDS = [
    'employeeCode',
    'effectiveFrom',
    'monthlyCtc',
];
const INCLUDE = {
    employee: { select: payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT },
    salaryStructure: { select: { id: true, name: true, code: true } },
};
async function generateEmployeeSalarySummary(prisma, query, scopedEmployeeId) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const employeeFilters = {};
    if (query.departmentId) {
        employeeFilters.departmentId = query.departmentId;
    }
    if (query.employmentType) {
        employeeFilters.employmentType = query.employmentType;
    }
    const where = {
        employeeId: scopedEmployeeId ?? query.employeeId,
        salaryStructureId: query.salaryStructureId,
        employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
    };
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.SALARY_SUMMARY_SORT_FIELDS, 'effectiveFrom');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { [sort.field]: sort.order };
    const [items, total] = await prisma.$transaction([
        prisma.employeeSalary.findMany({
            where,
            include: INCLUDE,
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.employeeSalary.count({ where }),
    ]);
    const rows = items.map((item) => ({
        employeeId: item.employee.id,
        employeeCode: item.employee.employeeCode,
        employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
        department: item.employee.department?.name ?? null,
        designation: item.employee.designation?.name ?? null,
        employmentType: item.employee.employmentType,
        salaryStructure: item.salaryStructure.name,
        salaryStructureCode: item.salaryStructure.code,
        monthlyGross: (0, decimal_util_1.nullableDecimalToNumber)(item.monthlyGross),
        annualGross: (0, decimal_util_1.nullableDecimalToNumber)(item.annualGross),
        monthlyCtc: (0, decimal_util_1.nullableDecimalToNumber)(item.monthlyCtc),
        annualCtc: (0, decimal_util_1.nullableDecimalToNumber)(item.annualCtc),
        effectiveFrom: item.effectiveFrom,
        effectiveTo: item.effectiveTo,
        status: item.isActive ? 'ACTIVE' : 'INACTIVE',
    }));
    return { items: rows, total, page, limit };
}
exports.EMPLOYEE_SALARY_SUMMARY_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Department', value: (r) => r.department ?? '' },
    { header: 'Designation', value: (r) => r.designation ?? '' },
    { header: 'Employment Type', value: (r) => r.employmentType ?? '' },
    { header: 'Salary Structure', value: (r) => r.salaryStructure },
    { header: 'Monthly Gross', value: (r) => r.monthlyGross ?? '' },
    { header: 'Annual Gross', value: (r) => r.annualGross ?? '' },
    { header: 'Monthly CTC', value: (r) => r.monthlyCtc ?? '' },
    { header: 'Annual CTC', value: (r) => r.annualCtc ?? '' },
    {
        header: 'Effective From',
        value: (r) => r.effectiveFrom.toISOString().slice(0, 10),
    },
    {
        header: 'Effective To',
        value: (r) => r.effectiveTo ? r.effectiveTo.toISOString().slice(0, 10) : '',
    },
    { header: 'Status', value: (r) => r.status },
];
//# sourceMappingURL=employee-salary-summary.report.js.map