"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PF_REPORT_CSV_COLUMNS = void 0;
exports.generatePfReport = generatePfReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const statutory_query_util_1 = require("../util/statutory-query.util");
async function generatePfReport(prisma, query, scopedEmployeeId) {
    const { items, total, page, limit } = await (0, statutory_query_util_1.queryStatutoryPayrollItems)(prisma, query, scopedEmployeeId, 'PF');
    const rows = items.map((item) => {
        const contributions = item.statutoryContributions;
        const employeePf = contributions
            .filter((c) => c.side === 'EMPLOYEE')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const employerPf = contributions
            .filter((c) => c.side === 'EMPLOYER')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const eps = contributions
            .filter((c) => c.subType?.toUpperCase() === 'EPS')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const edli = contributions
            .filter((c) => c.subType?.toUpperCase() === 'EDLI')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            pfWage: (0, decimal_util_1.decimalToNumber)(contributions[0]?.wageBase),
            employeePf,
            employerPf,
            eps,
            edli,
            totalPfContribution: employeePf + employerPf,
            payrollRunId: item.payrollRun.id,
            payrollMonth: item.payrollRun.payrollMonth,
            payrollYear: item.payrollRun.payrollYear,
            ruleVersion: contributions[0]?.ruleVersion ?? null,
        };
    });
    return { items: rows, total, page, limit };
}
exports.PF_REPORT_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'PF Wage', value: (r) => r.pfWage },
    { header: 'Employee PF', value: (r) => r.employeePf },
    { header: 'Employer PF', value: (r) => r.employerPf },
    { header: 'EPS', value: (r) => r.eps },
    { header: 'EDLI', value: (r) => r.edli },
    { header: 'Total PF Contribution', value: (r) => r.totalPfContribution },
    { header: 'Payroll Month', value: (r) => r.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payrollYear },
    { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
//# sourceMappingURL=pf.report.js.map