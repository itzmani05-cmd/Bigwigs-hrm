"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LEAVE_LOP_CSV_COLUMNS = exports.LEAVE_LOP_SORT_FIELDS = void 0;
exports.generateLeaveLopReport = generateLeaveLopReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.LEAVE_LOP_SORT_FIELDS = ['employeeCode', 'lopAmount'];
async function generateLeaveLopReport(prisma, query, scopedEmployeeId) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = (0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId);
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.LEAVE_LOP_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { lopAmount: sort.order };
    const [items, total] = await prisma.$transaction([
        prisma.payrollItem.findMany({
            where,
            include: {
                employee: { select: payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT },
                payrollRun: {
                    select: { id: true, payrollMonth: true, payrollYear: true },
                },
                lopEntries: {
                    select: {
                        date: true,
                        days: true,
                        amount: true,
                        source: true,
                        reason: true,
                    },
                },
            },
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollItem.count({ where }),
    ]);
    const rows = items.map((item) => {
        const bySource = new Map();
        for (const entry of item.lopEntries) {
            const existing = bySource.get(entry.source) ?? { days: 0, amount: 0 };
            existing.days += (0, decimal_util_1.decimalToNumber)(entry.days);
            existing.amount += (0, decimal_util_1.decimalToNumber)(entry.amount);
            bySource.set(entry.source, existing);
        }
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            payrollRunId: item.payrollRun.id,
            payrollMonth: item.payrollRun.payrollMonth,
            payrollYear: item.payrollRun.payrollYear,
            lopDays: (0, decimal_util_1.decimalToNumber)(item.lopDays),
            lopDailyRate: (0, decimal_util_1.decimalToNumber)(item.lopDailyRate),
            lopAmount: (0, decimal_util_1.decimalToNumber)(item.lopAmount),
            absentDays: (0, decimal_util_1.decimalToNumber)(item.absentDays),
            unpaidLeaveDays: (0, decimal_util_1.decimalToNumber)(item.unpaidLeaveDays),
            halfDays: (0, decimal_util_1.decimalToNumber)(item.halfDays),
            leaveRelatedDeductions: (0, decimal_util_1.decimalToNumber)(item.lopAmount),
            lopSourceBreakdown: Array.from(bySource.entries()).map(([source, totals]) => ({ source, ...totals })),
        };
    });
    return { items: rows, total, page, limit };
}
exports.LEAVE_LOP_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Payroll Month', value: (r) => r.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payrollYear },
    { header: 'LOP Days', value: (r) => r.lopDays },
    { header: 'LOP Daily Rate', value: (r) => r.lopDailyRate },
    { header: 'LOP Amount', value: (r) => r.lopAmount },
    { header: 'Absent Days', value: (r) => r.absentDays },
    { header: 'Unpaid Leave Days', value: (r) => r.unpaidLeaveDays },
    { header: 'Half Days', value: (r) => r.halfDays },
    {
        header: 'Leave-related Deductions',
        value: (r) => r.leaveRelatedDeductions,
    },
];
//# sourceMappingURL=leave-lop.report.js.map