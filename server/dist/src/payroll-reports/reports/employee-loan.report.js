"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EMPLOYEE_LOAN_CSV_COLUMNS = void 0;
exports.generateEmployeeLoanReport = generateEmployeeLoanReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
async function generateEmployeeLoanReport(prisma, query, scopedEmployeeId) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const payrollItemWhere = (0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId);
    const where = {
        type: { in: ['LOAN', 'ADVANCE'] },
        payrollItem: payrollItemWhere,
    };
    const [items, total] = await prisma.$transaction([
        prisma.payrollAdjustment.findMany({
            where,
            include: {
                payrollItem: {
                    select: {
                        employee: {
                            select: {
                                id: true,
                                employeeCode: true,
                                firstName: true,
                                lastName: true,
                                displayName: true,
                            },
                        },
                        payrollRun: { select: { payrollMonth: true, payrollYear: true } },
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollAdjustment.count({ where }),
    ]);
    const rows = items.map((adjustment) => ({
        employeeId: adjustment.payrollItem.employee.id,
        employeeCode: adjustment.payrollItem.employee.employeeCode,
        employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(adjustment.payrollItem.employee),
        loanType: adjustment.type,
        name: adjustment.name,
        currentDeduction: (0, decimal_util_1.decimalToNumber)(adjustment.amount),
        loanStatus: adjustment.status,
        reason: adjustment.reason,
        payrollMonth: adjustment.payrollItem.payrollRun.payrollMonth,
        payrollYear: adjustment.payrollItem.payrollRun.payrollYear,
        originalAmount: null,
        recoveredAmount: null,
        outstandingAmount: null,
    }));
    return {
        supported: false,
        message: 'Employee loan tracking is not implemented in the current schema. ' +
            'Only ad-hoc LOAN/ADVANCE payroll adjustments exist (no original ' +
            'amount, recovered total or outstanding balance is tracked). The ' +
            'rows below are the raw adjustments, not a computed loan ledger.',
        items: rows,
        total,
        page,
        limit,
    };
}
exports.EMPLOYEE_LOAN_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Loan Type', value: (r) => r.loanType },
    { header: 'Name', value: (r) => r.name },
    { header: 'Original Amount', value: () => '' },
    { header: 'Recovered Amount', value: () => '' },
    { header: 'Outstanding Amount', value: () => '' },
    { header: 'Current Deduction', value: (r) => r.currentDeduction },
    { header: 'Loan Status', value: (r) => r.loanStatus },
    { header: 'Payroll Month', value: (r) => r.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payrollYear },
];
//# sourceMappingURL=employee-loan.report.js.map