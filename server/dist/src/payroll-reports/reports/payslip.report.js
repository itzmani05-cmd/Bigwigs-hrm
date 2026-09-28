"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PAYSLIP_CSV_COLUMNS = exports.PAYSLIP_SORT_FIELDS = void 0;
exports.generatePayslipReport = generatePayslipReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.PAYSLIP_SORT_FIELDS = ['employeeCode', 'netSalary'];
const INCLUDE = {
    employee: { select: payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT },
    payrollRun: {
        select: {
            id: true,
            payrollMonth: true,
            payrollYear: true,
            periodStart: true,
            periodEnd: true,
            payDate: true,
        },
    },
    lines: {
        select: {
            type: true,
            amount: true,
            calculationDescription: true,
            component: { select: { code: true, name: true } },
        },
        orderBy: { displayOrder: 'asc' },
    },
    adjustments: {
        select: {
            type: true,
            name: true,
            amount: true,
            isEarning: true,
            status: true,
        },
    },
    statutoryContributions: {
        select: {
            type: true,
            side: true,
            subType: true,
            wageBase: true,
            amount: true,
        },
    },
    lopEntries: {
        select: { date: true, days: true, amount: true, source: true },
    },
    payrollTds: { select: { amount: true, financialYear: true } },
    payslip: {
        select: {
            payslipNumber: true,
            status: true,
            generatedAt: true,
            publishedAt: true,
            filePath: true,
        },
    },
};
function linesByType(lines, type) {
    return lines
        .filter((line) => line.type === type)
        .map((line) => ({
        code: line.component.code,
        name: line.component.name,
        amount: (0, decimal_util_1.decimalToNumber)(line.amount),
        description: line.calculationDescription,
    }));
}
async function generatePayslipReport(prisma, query, scopedEmployeeId, isElevated) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = {
        ...(0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId),
        payslip: isElevated ? undefined : { status: 'PUBLISHED' },
    };
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.PAYSLIP_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { [sort.field]: sort.order };
    const [items, total] = await prisma.$transaction([
        prisma.payrollItem.findMany({
            where,
            include: INCLUDE,
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollItem.count({ where }),
    ]);
    const rows = items.map((item) => ({
        employeeId: item.employee.id,
        employeeCode: item.employee.employeeCode,
        employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
        department: item.employee.department?.name ?? null,
        designation: item.employee.designation?.name ?? null,
        payPeriod: {
            payrollRunId: item.payrollRun.id,
            payrollMonth: item.payrollRun.payrollMonth,
            payrollYear: item.payrollRun.payrollYear,
            periodStart: item.payrollRun.periodStart,
            periodEnd: item.payrollRun.periodEnd,
            payDate: item.payrollRun.payDate,
        },
        payslip: item.payslip
            ? {
                payslipNumber: item.payslip.payslipNumber,
                status: item.payslip.status,
                generatedAt: item.payslip.generatedAt,
                publishedAt: item.payslip.publishedAt,
                filePath: item.payslip.filePath,
            }
            : null,
        earnings: linesByType(item.lines, 'EARNING'),
        reimbursements: linesByType(item.lines, 'REIMBURSEMENT'),
        deductions: linesByType(item.lines, 'DEDUCTION'),
        employerContributions: linesByType(item.lines, 'EMPLOYER_CONTRIBUTION'),
        adjustments: item.adjustments.map((adjustment) => ({
            type: adjustment.type,
            name: adjustment.name,
            amount: (0, decimal_util_1.decimalToNumber)(adjustment.amount),
            isEarning: adjustment.isEarning,
            status: adjustment.status,
        })),
        statutoryContributions: item.statutoryContributions.map((entry) => ({
            type: entry.type,
            side: entry.side,
            subType: entry.subType,
            wageBase: (0, decimal_util_1.decimalToNumber)(entry.wageBase),
            amount: (0, decimal_util_1.decimalToNumber)(entry.amount),
        })),
        lop: {
            days: (0, decimal_util_1.decimalToNumber)(item.lopDays),
            amount: (0, decimal_util_1.decimalToNumber)(item.lopAmount),
            entries: item.lopEntries.map((entry) => ({
                date: entry.date,
                days: (0, decimal_util_1.decimalToNumber)(entry.days),
                amount: (0, decimal_util_1.decimalToNumber)(entry.amount),
                source: entry.source,
            })),
        },
        tds: item.payrollTds
            ? {
                amount: (0, decimal_util_1.decimalToNumber)(item.payrollTds.amount),
                financialYear: item.payrollTds.financialYear,
            }
            : null,
        grossEarnings: (0, decimal_util_1.decimalToNumber)(item.grossEarnings),
        totalEarnings: (0, decimal_util_1.decimalToNumber)(item.totalEarnings),
        totalDeductions: (0, decimal_util_1.decimalToNumber)(item.totalDeductions),
        totalEmployerContributions: (0, decimal_util_1.decimalToNumber)(item.totalEmployerContributions),
        netSalary: (0, decimal_util_1.decimalToNumber)(item.netSalary),
        monthlyCtc: (0, decimal_util_1.decimalToNumber)(item.monthlyCtc),
    }));
    return { items: rows, total, page, limit };
}
exports.PAYSLIP_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Department', value: (r) => r.department ?? '' },
    { header: 'Designation', value: (r) => r.designation ?? '' },
    { header: 'Payroll Month', value: (r) => r.payPeriod.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payPeriod.payrollYear },
    { header: 'Payslip Number', value: (r) => r.payslip?.payslipNumber ?? '' },
    { header: 'Payslip Status', value: (r) => r.payslip?.status ?? '' },
    { header: 'Gross Earnings', value: (r) => r.grossEarnings },
    { header: 'Total Deductions', value: (r) => r.totalDeductions },
    { header: 'Net Salary', value: (r) => r.netSalary },
    {
        header: 'Employer Contributions',
        value: (r) => r.totalEmployerContributions,
    },
    { header: 'Monthly CTC', value: (r) => r.monthlyCtc },
    { header: 'LOP Days', value: (r) => r.lop.days },
    { header: 'LOP Amount', value: (r) => r.lop.amount },
];
//# sourceMappingURL=payslip.report.js.map