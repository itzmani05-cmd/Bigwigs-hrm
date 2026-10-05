"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invalidTransition = exports.assertActiveRef = exports.ID_NAME = exports.toEmployeeSummary = exports.employeeName = exports.EMPLOYEE_SUMMARY_SELECT = exports.moneyOrNull = exports.dateOrNull = exports.optionalDbDate = exports.dbDateOrToday = exports.rethrowIfDuplicate = exports.notFound = void 0;
exports.nextAssetTag = nextAssetTag;
const common_1 = require("@nestjs/common");
const billing_util_1 = require("../billing/billing.util");
var billing_util_2 = require("../billing/billing.util");
Object.defineProperty(exports, "notFound", { enumerable: true, get: function () { return billing_util_2.notFound; } });
Object.defineProperty(exports, "rethrowIfDuplicate", { enumerable: true, get: function () { return billing_util_2.rethrowIfDuplicate; } });
const dbDateOrToday = (value) => (0, billing_util_1.toDbDate)(value ?? (0, billing_util_1.todayKey)());
exports.dbDateOrToday = dbDateOrToday;
const optionalDbDate = (value) => value ? (0, billing_util_1.toDbDate)(value) : value === null ? null : undefined;
exports.optionalDbDate = optionalDbDate;
const dateOrNull = (value) => value ? (0, billing_util_1.dateKey)(value) : null;
exports.dateOrNull = dateOrNull;
const moneyOrNull = (value) => value === null || value === undefined ? null : (0, billing_util_1.money)(value);
exports.moneyOrNull = moneyOrNull;
exports.EMPLOYEE_SUMMARY_SELECT = {
    id: true,
    employeeCode: true,
    firstName: true,
    lastName: true,
    displayName: true,
    profilePhotoUrl: true,
    workLocation: true,
    department: { select: { id: true, name: true } },
    designation: { select: { id: true, name: true } },
};
const employeeName = (employee) => employee.displayName ??
    [employee.firstName, employee.lastName].filter(Boolean).join(' ');
exports.employeeName = employeeName;
const toEmployeeSummary = (employee) => ({
    id: employee.id,
    employeeCode: employee.employeeCode,
    name: (0, exports.employeeName)(employee),
    profilePhotoUrl: employee.profilePhotoUrl,
    department: employee.department,
    designation: employee.designation,
    workLocation: employee.workLocation,
});
exports.toEmployeeSummary = toEmployeeSummary;
exports.ID_NAME = { select: { id: true, name: true } };
async function nextAssetTag(db, categoryCode) {
    const key = `AST-${categoryCode}`;
    const sequence = await db.billingSequence.upsert({
        where: { key },
        create: { key, lastValue: 1 },
        update: { lastValue: { increment: 1 } },
    });
    return `BW-${categoryCode}-${String(sequence.lastValue).padStart(3, '0')}`;
}
const assertActiveRef = (record, label) => {
    if (!record)
        throw new common_1.BadRequestException(`${label} not found`);
    if (!record.isActive)
        throw new common_1.BadRequestException(`${label} is inactive`);
};
exports.assertActiveRef = assertActiveRef;
const invalidTransition = (message) => new common_1.ConflictException(message);
exports.invalidTransition = invalidTransition;
//# sourceMappingURL=asset.util.js.map