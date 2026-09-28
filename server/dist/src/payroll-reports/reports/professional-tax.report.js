"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PROFESSIONAL_TAX_CSV_COLUMNS = void 0;
exports.generateProfessionalTaxReport = generateProfessionalTaxReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const statutory_query_util_1 = require("../util/statutory-query.util");
async function generateProfessionalTaxReport(prisma, query, scopedEmployeeId) {
    const { items, total, page, limit } = await (0, statutory_query_util_1.queryStatutoryPayrollItems)(prisma, query, scopedEmployeeId, 'PROFESSIONAL_TAX');
    const rows = items.map((item) => {
        const contribution = item.statutoryContributions[0];
        return {
            employeeId: item.employee.id,
            employeeCode: item.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(item.employee),
            state: item.employee.personalInfo?.state ?? null,
            wageBasis: (0, decimal_util_1.decimalToNumber)(contribution?.wageBase),
            professionalTax: (0, decimal_util_1.decimalToNumber)(contribution?.amount),
            payrollRunId: item.payrollRun.id,
            payrollMonth: item.payrollRun.payrollMonth,
            payrollYear: item.payrollRun.payrollYear,
            applicableRule: contribution?.calculationDescription ?? null,
            ruleVersion: contribution?.ruleVersion ?? null,
        };
    });
    return { items: rows, total, page, limit };
}
exports.PROFESSIONAL_TAX_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'State', value: (r) => r.state ?? '' },
    { header: 'Wage Basis', value: (r) => r.wageBasis },
    { header: 'Professional Tax', value: (r) => r.professionalTax },
    { header: 'Payroll Month', value: (r) => r.payrollMonth },
    { header: 'Payroll Year', value: (r) => r.payrollYear },
    { header: 'Applicable Rule', value: (r) => r.applicableRule ?? '' },
    { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
//# sourceMappingURL=professional-tax.report.js.map