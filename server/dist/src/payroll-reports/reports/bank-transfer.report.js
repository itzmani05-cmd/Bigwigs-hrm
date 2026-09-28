"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BANK_TRANSFER_CSV_COLUMNS = exports.BANK_TRANSFER_SORT_FIELDS = void 0;
exports.generateBankTransferReport = generateBankTransferReport;
const decimal_util_1 = require("../util/decimal.util");
const payroll_item_where_util_1 = require("../util/payroll-item-where.util");
const sort_util_1 = require("../util/sort.util");
exports.BANK_TRANSFER_SORT_FIELDS = ['employeeCode', 'amount'];
const DEFAULT_PAYABLE_STATUSES = {
    in: ['PENDING', 'PROCESSING', 'PAID'],
};
const INCLUDE = {
    payrollItem: {
        select: {
            employee: { select: payroll_item_where_util_1.EMPLOYEE_SUMMARY_SELECT },
            payrollRun: {
                select: { id: true, payrollMonth: true, payrollYear: true },
            },
        },
    },
};
async function generateBankTransferReport(prisma, query) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 50;
    const employeeFilters = {};
    if (query.departmentId) {
        employeeFilters.departmentId = query.departmentId;
    }
    if (query.employmentType) {
        employeeFilters.employmentType = query.employmentType;
    }
    const where = {
        method: 'BANK_TRANSFER',
        status: query.paymentStatus ?? DEFAULT_PAYABLE_STATUSES,
        payrollItem: {
            payrollRunId: query.payrollRunId,
            employeeId: query.employeeId,
            employee: Object.keys(employeeFilters).length
                ? employeeFilters
                : undefined,
        },
    };
    const sort = (0, sort_util_1.resolveSort)(query.sortBy, query.sortOrder, exports.BANK_TRANSFER_SORT_FIELDS, 'employeeCode');
    const orderBy = sort.field === 'employeeCode'
        ? { payrollItem: { employee: { employeeCode: sort.order } } }
        : { amount: sort.order };
    const [items, total, aggregate] = await prisma.$transaction([
        prisma.payrollPayment.findMany({
            where,
            include: INCLUDE,
            orderBy,
            skip: (page - 1) * limit,
            take: limit,
        }),
        prisma.payrollPayment.count({ where }),
        prisma.payrollPayment.aggregate({ where, _sum: { amount: true } }),
    ]);
    const rows = items.map((payment) => ({
        employeeId: payment.payrollItem.employee.id,
        employeeCode: payment.payrollItem.employee.employeeCode,
        employeeName: (0, payroll_item_where_util_1.employeeDisplayName)(payment.payrollItem.employee),
        payrollRunId: payment.payrollItem.payrollRun.id,
        payrollMonth: payment.payrollItem.payrollRun.payrollMonth,
        payrollYear: payment.payrollItem.payrollRun.payrollYear,
        bankAccountLast4: payment.bankAccountLast4,
        amount: (0, decimal_util_1.decimalToNumber)(payment.amount),
        paymentMethod: payment.method,
        transactionReference: payment.transactionRef,
        paymentStatus: payment.status,
    }));
    return {
        items: rows,
        total,
        page,
        limit,
        summary: {
            totalAmount: (0, decimal_util_1.decimalToNumber)(aggregate._sum.amount),
            recordCount: total,
        },
    };
}
exports.BANK_TRANSFER_CSV_COLUMNS = [
    { header: 'Employee Code', value: (r) => r.employeeCode },
    { header: 'Employee Name', value: (r) => r.employeeName },
    { header: 'Bank Account (Last 4)', value: (r) => r.bankAccountLast4 ?? '' },
    { header: 'Amount', value: (r) => r.amount },
    { header: 'Payment Method', value: (r) => r.paymentMethod },
    {
        header: 'Transaction Reference',
        value: (r) => r.transactionReference ?? '',
    },
    { header: 'Payment Status', value: (r) => r.paymentStatus },
];
//# sourceMappingURL=bank-transfer.report.js.map