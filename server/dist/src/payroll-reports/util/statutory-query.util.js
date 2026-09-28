"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STATUTORY_REPORT_SORT_FIELDS = void 0;
exports.queryStatutoryPayrollItems = queryStatutoryPayrollItems;
const payroll_item_where_util_1 = require("./payroll-item-where.util");
const sort_util_1 = require("./sort.util");
exports.STATUTORY_REPORT_SORT_FIELDS = ['employeeCode'];
function statutoryPayrollItemInclude(type) {
    return {
        employee: {
            select: {
                ...payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT,
                personalInfo: { select: { state: true } },
            },
        },
        payrollRun: {
            select: { id: true, payrollMonth: true, payrollYear: true },
        },
        statutoryContributions: {
            where: { type },
            select: {
                side: true,
                subType: true,
                wageBase: true,
                rate: true,
                amount: true,
                ruleVersion: true,
                calculationDescription: true,
            },
        },
    };
}
async function queryStatutoryPayrollItems(prisma, query, scopedEmployeeId, type) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where = {
        ...(0, payroll_item_where_util_1.buildPayrollItemWhere)(query, scopedEmployeeId),
        statutoryContributions: { some: { type } },
    };
    (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.STATUTORY_REPORT_SORT_FIELDS, 'employeeCode');
    const orderBy = {
        employee: { employeeCode: query.sortOrder === 'desc' ? 'desc' : 'asc' },
    };
    const [items, total] = await prisma.$transaction([
        prisma.payrollItem.findMany({
            where,
            include: statutoryPayrollItemInclude(type),
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollItem.count({ where }),
    ]);
    return { items, total, page, limit };
}
//# sourceMappingURL=statutory-query.util.js.map