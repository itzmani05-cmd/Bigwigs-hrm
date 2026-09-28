"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PAYROLL_REGISTER_CSV_COLUMNS = exports.PAYROLL_REGISTER_SORT_FIELDS = void 0;
exports.generatePayrollRegister = generatePayrollRegister;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.PAYROLL_REGISTER_SORT_FIELDS = [
    'employeeCode',
    'netSalary',
    'grossEarnings',
    'employerCost',
];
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
            status: true,
        },
    },
    lines: {
        select: {
            amount: true,
            type: true,
            component: { select: { code: true, name: true } },
        },
    },
    statutoryContributions: {
        select: { type: true, side: true, amount: true },
    },
    payrollTds: { select: { amount: true } },
    payments: {
        select: { status: true, paidAt: true, createdAt: true },
        orderBy: { createdAt: 'desc' },
        take: 1,
    },
};
function findComponentAmount(lines, code) {
    const line = lines.find((item) => item.component.code.toUpperCase() === code);
    return line ? (0, decimal_util_1.decimalToNumber)(line.amount) : 0;
}
function sumStatutory(contributions, type, side) {
    return contributions
        .filter((entry) => entry.type === type && entry.side === side)
        .reduce((sum, entry) => sum + (0, decimal_util_1.decimalToNumber)(entry.amount), 0);
}
async function generatePayrollRegister(prisma, query, scopedEmployeeId) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = (0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId);
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.PAYROLL_REGISTER_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { [sort.field]: sort.order };
    const [items, total, aggregate] = await prisma.$transaction([
        prisma.payrollItem.findMany({
            where,
            include: INCLUDE,
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollItem.count({ where }),
        prisma.payrollItem.aggregate({
            where,
            _sum: {
                grossEarnings: true,
                totalEarnings: true,
                totalDeductions: true,
                totalEmployerContributions: true,
                netSalary: true,
                employerCost: true,
            },
        }),
    ]);
    const rows = items.map((item) => {
        const employeePf = sumStatutory(item.statutoryContributions, 'PF', 'EMPLOYEE');
        const employeeEsi = sumStatutory(item.statutoryContributions, 'ESI', 'EMPLOYEE');
        const professionalTax = sumStatutory(item.statutoryContributions, 'PROFESSIONAL_TAX', 'EMPLOYEE');
        const employerPf = sumStatutory(item.statutoryContributions, 'PF', 'EMPLOYER');
        const employerEsi = sumStatutory(item.statutoryContributions, 'ESI', 'EMPLOYER');
        const tds = (0, decimal_util_1.decimalToNumber)(item.payrollTds?.amount);
        const totalDeductions = (0, decimal_util_1.decimalToNumber)(item.totalDeductions);
        const otherDeductions = totalDeductions - employeePf - employeeEsi - professionalTax - tds;
        const payment = item.payments[0];
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            department: item.employee.department?.name ?? null,
            designation: item.employee.designation?.name ?? null,
            employmentType: item.employee.employmentType,
            payPeriod: {
                payrollRunId: item.payrollRun.id,
                payrollMonth: item.payrollRun.payrollMonth,
                payrollYear: item.payrollRun.payrollYear,
                periodStart: item.payrollRun.periodStart,
                periodEnd: item.payrollRun.periodEnd,
            },
            calendarDays: item.calendarDays,
            workingDays: (0, decimal_util_1.decimalToNumber)(item.workingDays),
            paidDays: (0, decimal_util_1.decimalToNumber)(item.paidDays),
            presentDays: (0, decimal_util_1.decimalToNumber)(item.presentDays),
            absentDays: (0, decimal_util_1.decimalToNumber)(item.absentDays),
            paidLeaveDays: (0, decimal_util_1.decimalToNumber)(item.paidLeaveDays),
            unpaidLeaveDays: (0, decimal_util_1.decimalToNumber)(item.unpaidLeaveDays),
            halfDays: (0, decimal_util_1.decimalToNumber)(item.halfDays),
            lopDays: (0, decimal_util_1.decimalToNumber)(item.lopDays),
            basicSalary: findComponentAmount(item.lines, 'BASIC'),
            grossEarnings: (0, decimal_util_1.decimalToNumber)(item.grossEarnings),
            totalEarnings: (0, decimal_util_1.decimalToNumber)(item.totalEarnings),
            totalDeductions,
            employeePf,
            employeeEsi,
            professionalTax,
            tds,
            otherDeductions,
            netSalary: (0, decimal_util_1.decimalToNumber)(item.netSalary),
            employerPf,
            employerEsi,
            totalEmployerContributions: (0, decimal_util_1.decimalToNumber)(item.totalEmployerContributions),
            employerCost: (0, decimal_util_1.decimalToNumber)(item.employerCost),
            paymentStatus: payment?.status ?? null,
            paymentDate: payment?.paidAt ?? null,
        };
    });
    return {
        items: rows,
        total,
        page,
        limit,
        summary: {
            grossEarnings: (0, decimal_util_1.decimalToNumber)(aggregate._sum.grossEarnings),
            totalEarnings: (0, decimal_util_1.decimalToNumber)(aggregate._sum.totalEarnings),
            totalDeductions: (0, decimal_util_1.decimalToNumber)(aggregate._sum.totalDeductions),
            totalEmployerContributions: (0, decimal_util_1.decimalToNumber)(aggregate._sum.totalEmployerContributions),
            netSalary: (0, decimal_util_1.decimalToNumber)(aggregate._sum.netSalary),
            employerCost: (0, decimal_util_1.decimalToNumber)(aggregate._sum.employerCost),
        },
    };
}
exports.PAYROLL_REGISTER_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Department', value: (r) => r.department ?? '' },
    { header: 'Designation', value: (r) => r.designation ?? '' },
    { header: 'Employment Type', value: (r) => r.employmentType ?? '' },
    { header: 'Payroll Month', value: (r) => r.payPeriod.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payPeriod.payrollYear },
    { header: 'Calendar Days', value: (r) => r.calendarDays },
    { header: 'Working Days', value: (r) => r.workingDays },
    { header: 'Paid Days', value: (r) => r.paidDays },
    { header: 'Present Days', value: (r) => r.presentDays },
    { header: 'Absent Days', value: (r) => r.absentDays },
    { header: 'Paid Leave Days', value: (r) => r.paidLeaveDays },
    { header: 'Unpaid Leave Days', value: (r) => r.unpaidLeaveDays },
    { header: 'Half Days', value: (r) => r.halfDays },
    { header: 'LOP Days', value: (r) => r.lopDays },
    { header: 'Basic Salary', value: (r) => r.basicSalary },
    { header: 'Gross Earnings', value: (r) => r.grossEarnings },
    { header: 'Total Earnings', value: (r) => r.totalEarnings },
    { header: 'Total Deductions', value: (r) => r.totalDeductions },
    { header: 'Employee PF', value: (r) => r.employeePf },
    { header: 'Employee ESI', value: (r) => r.employeeEsi },
    { header: 'Professional Tax', value: (r) => r.professionalTax },
    { header: 'TDS', value: (r) => r.tds },
    { header: 'Other Deductions', value: (r) => r.otherDeductions },
    { header: 'Net Salary', value: (r) => r.netSalary },
    { header: 'Employer PF', value: (r) => r.employerPf },
    { header: 'Employer ESI', value: (r) => r.employerEsi },
    {
        header: 'Total Employer Contributions',
        value: (r) => r.totalEmployerContributions,
    },
    { header: 'Employer Cost', value: (r) => r.employerCost },
    { header: 'Payment Status', value: (r) => r.paymentStatus ?? '' },
    {
        header: 'Payment Date',
        value: (r) => r.paymentDate ? r.paymentDate.toISOString().slice(0, 10) : '',
    },
];
//# sourceMappingURL=payroll-register.report.js.map