"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TDS_CSV_COLUMNS = exports.TDS_SORT_FIELDS = void 0;
exports.generateTdsReport = generateTdsReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.TDS_SORT_FIELDS = ['employeeCode', 'totalTax'];
async function generateTdsReport(prisma, query, scopedEmployeeId) {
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
        financialYear: query.financialYear,
        employee: Object.keys(employeeFilters).length ? employeeFilters : undefined,
    };
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.TDS_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { employee: { employeeCode: sort.order } }
        : { totalTax: sort.order };
    const [items, total] = await prisma.$transaction([
        prisma.taxComputation.findMany({
            where,
            include: {
                employee: { select: payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT },
                payrollTdsEntries: {
                    where: query.payrollRunId
                        ? { payrollItem: { payrollRunId: query.payrollRunId } }
                        : undefined,
                    orderBy: { createdAt: 'desc' },
                    take: 1,
                    select: {
                        amount: true,
                        taxDeductedYtd: true,
                        taxableIncomeYtd: true,
                    },
                },
            },
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.taxComputation.count({ where }),
    ]);
    const rows = items.map((computation) => {
        const currentPayrollTds = computation.payrollTdsEntries[0];
        return {
            employeeId: computation.employee.id,
            employeeCode: computation.employee.employeeCode,
            employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(computation.employee),
            financialYear: computation.financialYear,
            taxRegime: computation.regime,
            taxableIncome: (0, decimal_util_1.decimalToNumber)(computation.taxableIncome),
            taxBeforeRebate: (0, decimal_util_1.decimalToNumber)(computation.taxBeforeRebate),
            rebate: (0, decimal_util_1.decimalToNumber)(computation.rebate),
            surcharge: (0, decimal_util_1.decimalToNumber)(computation.surcharge),
            cess: (0, decimal_util_1.decimalToNumber)(computation.cess),
            totalTax: (0, decimal_util_1.decimalToNumber)(computation.totalTax),
            taxAlreadyDeducted: (0, decimal_util_1.decimalToNumber)(computation.taxAlreadyDeducted),
            remainingTax: (0, decimal_util_1.decimalToNumber)(computation.remainingTax),
            currentPayrollTds: (0, decimal_util_1.decimalToNumber)(currentPayrollTds?.amount),
            ytdTaxDeducted: currentPayrollTds
                ? (0, decimal_util_1.decimalToNumber)(currentPayrollTds.taxDeductedYtd)
                : (0, decimal_util_1.decimalToNumber)(computation.taxAlreadyDeducted),
            ruleVersion: computation.ruleVersion,
        };
    });
    return { items: rows, total, page, limit };
}
exports.TDS_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Financial Year', value: (r) => r.financialYear },
    { header: 'Tax Regime', value: (r) => r.taxRegime },
    { header: 'Taxable Income', value: (r) => r.taxableIncome },
    { header: 'Tax Before Rebate', value: (r) => r.taxBeforeRebate },
    { header: 'Rebate', value: (r) => r.rebate },
    { header: 'Surcharge', value: (r) => r.surcharge },
    { header: 'Cess', value: (r) => r.cess },
    { header: 'Total Tax', value: (r) => r.totalTax },
    { header: 'Tax Already Deducted', value: (r) => r.taxAlreadyDeducted },
    { header: 'Remaining Tax', value: (r) => r.remainingTax },
    { header: 'Current Payroll TDS', value: (r) => r.currentPayrollTds },
    { header: 'YTD Tax Deducted', value: (r) => r.ytdTaxDeducted },
    { header: 'Rule Version', value: (r) => r.ruleVersion ?? '' },
];
//# sourceMappingURL=tds.report.js.map