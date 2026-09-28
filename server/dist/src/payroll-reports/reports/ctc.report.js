"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CTC_CSV_COLUMNS = exports.CTC_SORT_FIELDS = void 0;
exports.generateCtcReport = generateCtcReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.CTC_SORT_FIELDS = ['employeeCode', 'employerCost'];
async function generateCtcReport(prisma, query, scopedEmployeeId) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = (0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId);
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.CTC_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { employerCost: sort.order };
    const [items, total] = await prisma.$transaction([
        prisma.payrollItem.findMany({
            where,
            include: {
                employee: {
                    select: {
                        ...payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT,
                        salaries: {
                            where: { isActive: true },
                            orderBy: { effectiveFrom: 'desc' },
                            take: 1,
                            select: { annualGross: true, annualCtc: true },
                        },
                    },
                },
                statutoryContributions: {
                    where: { side: 'EMPLOYER' },
                    select: { type: true, amount: true },
                },
            },
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollItem.count({ where }),
    ]);
    const rows = items.map((item) => {
        const employerPf = item.statutoryContributions
            .filter((c) => c.type === 'PF')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const employerEsi = item.statutoryContributions
            .filter((c) => c.type === 'ESI')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const totalEmployerContributions = (0, decimal_util_1.decimalToNumber)(item.totalEmployerContributions);
        const currentSalary = item.employee.salaries[0];
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            department: item.employee.department?.name ?? null,
            monthlyGross: (0, decimal_util_1.decimalToNumber)(item.monthlyGross),
            annualGross: (0, decimal_util_1.nullableDecimalToNumber)(currentSalary?.annualGross),
            monthlyCtc: (0, decimal_util_1.nullableDecimalToNumber)(item.monthlyCtc),
            annualCtc: (0, decimal_util_1.nullableDecimalToNumber)(currentSalary?.annualCtc),
            employerPf,
            employerEsi,
            otherEmployerContributions: totalEmployerContributions - employerPf - employerEsi,
            totalEmployerContributions,
            totalEmployerCost: (0, decimal_util_1.decimalToNumber)(item.employerCost),
        };
    });
    return { items: rows, total, page, limit };
}
exports.CTC_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Department', value: (r) => r.department ?? '' },
    { header: 'Monthly Gross', value: (r) => r.monthlyGross },
    { header: 'Annual Gross', value: (r) => r.annualGross ?? '' },
    { header: 'Monthly CTC', value: (r) => r.monthlyCtc ?? '' },
    { header: 'Annual CTC', value: (r) => r.annualCtc ?? '' },
    { header: 'Employer PF', value: (r) => r.employerPf },
    { header: 'Employer ESI', value: (r) => r.employerEsi },
    {
        header: 'Other Employer Contributions',
        value: (r) => r.otherEmployerContributions,
    },
    {
        header: 'Total Employer Contributions',
        value: (r) => r.totalEmployerContributions,
    },
    { header: 'Total Employer Cost', value: (r) => r.totalEmployerCost },
];
//# sourceMappingURL=ctc.report.js.map