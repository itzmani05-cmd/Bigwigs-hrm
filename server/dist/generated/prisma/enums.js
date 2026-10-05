"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatChannelType = exports.InvoicePaymentStatus = exports.InvoicePaymentMethod = exports.InvoiceStatus = exports.ClientStatus = exports.AssetRequestStatus = exports.AssetRequestType = exports.AssetMaintenanceStatus = exports.AssetCondition = exports.AssetStatus = exports.PayrollPaymentStatus = exports.PayrollPaymentMethod = exports.PayslipStatus = exports.PayrollAdjustmentStatus = exports.PayrollAdjustmentType = exports.TaxComputationStatus = exports.TaxDeclarationStatus = exports.TaxRegime = exports.ContributionSide = exports.StatutoryType = exports.LOPSource = exports.LOPCalculationMethod = exports.PayrollLineType = exports.SalaryCalculationType = exports.SalaryComponentType = exports.PayrollItemStatus = exports.PayrollRunStatus = exports.ProjectTargetStatus = exports.ProjectMemberRole = exports.Priority = exports.ProjectStatus = exports.UserSessionStatus = exports.LeaveStatus = exports.HalfDayType = exports.HolidayType = exports.AttendanceSource = exports.AttendanceStatus = exports.EmploymentType = exports.EmploymentStatus = void 0;
exports.EmploymentStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE',
    TERMINATED: 'TERMINATED',
    ON_LEAVE: 'ON_LEAVE'
};
exports.EmploymentType = {
    FULL_TIME: 'FULL_TIME',
    PART_TIME: 'PART_TIME',
    CONTRACT: 'CONTRACT',
    INTERN: 'INTERN'
};
exports.AttendanceStatus = {
    PRESENT: 'PRESENT',
    LATE: 'LATE',
    EARLY_CHECKOUT: 'EARLY_CHECKOUT',
    ABSENT: 'ABSENT'
};
exports.AttendanceSource = {
    WEB: 'WEB',
    MOBILE: 'MOBILE',
    BIOMETRIC: 'BIOMETRIC'
};
exports.HolidayType = {
    NATIONAL: 'NATIONAL',
    PUBLIC: 'PUBLIC',
    RESTRICTED: 'RESTRICTED',
    COMPANY: 'COMPANY'
};
exports.HalfDayType = {
    FIRST_HALF: 'FIRST_HALF',
    SECOND_HALF: 'SECOND_HALF'
};
exports.LeaveStatus = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CANCELLED: 'CANCELLED',
    SENT_BACK: 'SENT_BACK'
};
exports.UserSessionStatus = {
    ACTIVE: 'ACTIVE',
    ENDED: 'ENDED'
};
exports.ProjectStatus = {
    PLANNING: 'PLANNING',
    ACTIVE: 'ACTIVE',
    ON_HOLD: 'ON_HOLD',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED'
};
exports.Priority = {
    LOW: 'LOW',
    MEDIUM: 'MEDIUM',
    HIGH: 'HIGH',
    URGENT: 'URGENT'
};
exports.ProjectMemberRole = {
    OWNER: 'OWNER',
    MANAGER: 'MANAGER',
    MEMBER: 'MEMBER',
    VIEWER: 'VIEWER'
};
exports.ProjectTargetStatus = {
    IN_PROGRESS: 'IN_PROGRESS',
    AT_RISK: 'AT_RISK',
    COMPLETED: 'COMPLETED'
};
exports.PayrollRunStatus = {
    DRAFT: 'DRAFT',
    CALCULATED: 'CALCULATED',
    APPROVED: 'APPROVED',
    FINALIZED: 'FINALIZED',
    CANCELLED: 'CANCELLED'
};
exports.PayrollItemStatus = {
    DRAFT: 'DRAFT',
    CALCULATED: 'CALCULATED',
    HOLD: 'HOLD',
    PAID: 'PAID',
    CANCELLED: 'CANCELLED'
};
exports.SalaryComponentType = {
    EARNING: 'EARNING',
    DEDUCTION: 'DEDUCTION',
    EMPLOYER_CONTRIBUTION: 'EMPLOYER_CONTRIBUTION',
    REIMBURSEMENT: 'REIMBURSEMENT'
};
exports.SalaryCalculationType = {
    FIXED: 'FIXED',
    PERCENTAGE_OF_BASIC: 'PERCENTAGE_OF_BASIC',
    PERCENTAGE_OF_GROSS: 'PERCENTAGE_OF_GROSS',
    PERCENTAGE_OF_COMPONENT: 'PERCENTAGE_OF_COMPONENT',
    BALANCE: 'BALANCE',
    MANUAL: 'MANUAL'
};
exports.PayrollLineType = {
    EARNING: 'EARNING',
    DEDUCTION: 'DEDUCTION',
    EMPLOYER_CONTRIBUTION: 'EMPLOYER_CONTRIBUTION',
    REIMBURSEMENT: 'REIMBURSEMENT',
    STATUTORY: 'STATUTORY',
    ADJUSTMENT: 'ADJUSTMENT'
};
exports.LOPCalculationMethod = {
    CALENDAR_DAYS: 'CALENDAR_DAYS',
    WORKING_DAYS: 'WORKING_DAYS',
    FIXED_30_DAYS: 'FIXED_30_DAYS'
};
exports.LOPSource = {
    ABSENCE: 'ABSENCE',
    UNPAID_LEAVE: 'UNPAID_LEAVE',
    HALF_DAY: 'HALF_DAY',
    ATTENDANCE: 'ATTENDANCE',
    MANUAL: 'MANUAL'
};
exports.StatutoryType = {
    PF: 'PF',
    ESI: 'ESI',
    PROFESSIONAL_TAX: 'PROFESSIONAL_TAX',
    TDS: 'TDS',
    OTHER: 'OTHER'
};
exports.ContributionSide = {
    EMPLOYEE: 'EMPLOYEE',
    EMPLOYER: 'EMPLOYER'
};
exports.TaxRegime = {
    OLD: 'OLD',
    NEW: 'NEW'
};
exports.TaxDeclarationStatus = {
    DRAFT: 'DRAFT',
    SUBMITTED: 'SUBMITTED',
    VERIFIED: 'VERIFIED',
    REJECTED: 'REJECTED'
};
exports.TaxComputationStatus = {
    DRAFT: 'DRAFT',
    CALCULATED: 'CALCULATED',
    FINALIZED: 'FINALIZED'
};
exports.PayrollAdjustmentType = {
    ARREAR: 'ARREAR',
    RECOVERY: 'RECOVERY',
    BONUS: 'BONUS',
    INCENTIVE: 'INCENTIVE',
    OVERTIME: 'OVERTIME',
    REIMBURSEMENT: 'REIMBURSEMENT',
    ADVANCE: 'ADVANCE',
    LOAN: 'LOAN',
    OTHER: 'OTHER'
};
exports.PayrollAdjustmentStatus = {
    DRAFT: 'DRAFT',
    APPROVED: 'APPROVED',
    APPLIED: 'APPLIED',
    CANCELLED: 'CANCELLED'
};
exports.PayslipStatus = {
    GENERATED: 'GENERATED',
    PUBLISHED: 'PUBLISHED',
    REGENERATED: 'REGENERATED',
    CANCELLED: 'CANCELLED'
};
exports.PayrollPaymentMethod = {
    BANK_TRANSFER: 'BANK_TRANSFER',
    CHEQUE: 'CHEQUE',
    CASH: 'CASH',
    UPI: 'UPI',
    OTHER: 'OTHER'
};
exports.PayrollPaymentStatus = {
    PENDING: 'PENDING',
    PROCESSING: 'PROCESSING',
    PAID: 'PAID',
    FAILED: 'FAILED',
    REVERSED: 'REVERSED'
};
exports.AssetStatus = {
    IN_STOCK: 'IN_STOCK',
    ASSIGNED: 'ASSIGNED',
    UNDER_MAINTENANCE: 'UNDER_MAINTENANCE',
    RETIRED: 'RETIRED'
};
exports.AssetCondition = {
    NEW: 'NEW',
    GOOD: 'GOOD',
    FAIR: 'FAIR',
    POOR: 'POOR',
    DAMAGED: 'DAMAGED'
};
exports.AssetMaintenanceStatus = {
    REPORTED: 'REPORTED',
    IN_PROGRESS: 'IN_PROGRESS',
    RESOLVED: 'RESOLVED',
    CANCELLED: 'CANCELLED'
};
exports.AssetRequestType = {
    NEW_ASSET: 'NEW_ASSET',
    REPORT_ISSUE: 'REPORT_ISSUE',
    REPLACEMENT: 'REPLACEMENT',
    RETURN: 'RETURN'
};
exports.AssetRequestStatus = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CANCELLED: 'CANCELLED'
};
exports.ClientStatus = {
    ACTIVE: 'ACTIVE',
    INACTIVE: 'INACTIVE'
};
exports.InvoiceStatus = {
    DRAFT: 'DRAFT',
    SENT: 'SENT',
    PARTIALLY_PAID: 'PARTIALLY_PAID',
    PAID: 'PAID',
    OVERDUE: 'OVERDUE',
    CANCELLED: 'CANCELLED'
};
exports.InvoicePaymentMethod = {
    BANK_TRANSFER: 'BANK_TRANSFER',
    UPI: 'UPI',
    CHEQUE: 'CHEQUE',
    CASH: 'CASH',
    OTHER: 'OTHER'
};
exports.InvoicePaymentStatus = {
    PENDING: 'PENDING',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
    REVERSED: 'REVERSED'
};
exports.ChatChannelType = {
    COMPANY: 'COMPANY',
    PROJECT: 'PROJECT'
};
//# sourceMappingURL=enums.js.map