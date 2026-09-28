"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ESI_REPORT_CSV_COLUMNS = void 0;
exports.generateEsiReport = generateEsiReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const statutory_query_util_1 = require("../util/statutory-query.util");
async function generateEsiReport(prisma, query, scopedEmployeeId) {
    const { items, total, page, limit } = await (0, statutory_query_util_1.queryStatutoryPayrollItems)(prisma, query, scopedEmployeeId, 'ESI');
    const rows = items.map((item) => {
        const contributions = item.statutoryContributions;
        const employeeEsi = contributions
            .filter((c) => c.side === 'EMPLOYEE')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        const employerEsi = contributions
            .filter((c) => c.side === 'EMPLOYER')
            .reduce((sum, c) => sum + (0, decimal_util_1.decimalToNumber)(c.amount), 0);
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            esiWage: (0, decimal_util_1.decimalToNumber)(contributions[0]?.wageBase),
            employeeEsi,
            employerEsi,
            totalEsi: employeeEsi + employerEsi,
            payrollRunId: item.payrollRun.id,
            payrollMonth: item.payrollRun.payrollMonth,
            payrollYear: item.payrollRun.payrollYear,
            ruleVersion: contributions[0]?.ruleVersion ?? null,
        };
    });
    return { items: rows, total, page, limit };
}
exports.ESI_REPORT_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'ESI Wage', value: (r) => r.esiWage },
    { header: 'Employee ESI', value: (r) => r.employeeEsi },
    { header: 'Employer ESI', value: (r) => r.employerEsi },
    { header: 'Total ESI', value: (r) => r.totalEsi },
    { header: 'Payroll Month', value: (r) => r.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payrollYear },
    { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
//# sourceMappingURL=esi.report.js.map