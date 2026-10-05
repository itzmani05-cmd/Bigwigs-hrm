export declare const EmploymentStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
    readonly TERMINATED: "TERMINATED";
    readonly ON_LEAVE: "ON_LEAVE";
};
export type EmploymentStatus = (typeof EmploymentStatus)[keyof typeof EmploymentStatus];
export declare const EmploymentType: {
    readonly FULL_TIME: "FULL_TIME";
    readonly PART_TIME: "PART_TIME";
    readonly CONTRACT: "CONTRACT";
    readonly INTERN: "INTERN";
};
export type EmploymentType = (typeof EmploymentType)[keyof typeof EmploymentType];
export declare const AttendanceStatus: {
    readonly PRESENT: "PRESENT";
    readonly LATE: "LATE";
    readonly EARLY_CHECKOUT: "EARLY_CHECKOUT";
    readonly ABSENT: "ABSENT";
};
export type AttendanceStatus = (typeof AttendanceStatus)[keyof typeof AttendanceStatus];
export declare const AttendanceSource: {
    readonly WEB: "WEB";
    readonly MOBILE: "MOBILE";
    readonly BIOMETRIC: "BIOMETRIC";
};
export type AttendanceSource = (typeof AttendanceSource)[keyof typeof AttendanceSource];
export declare const HolidayType: {
    readonly NATIONAL: "NATIONAL";
    readonly PUBLIC: "PUBLIC";
    readonly RESTRICTED: "RESTRICTED";
    readonly COMPANY: "COMPANY";
};
export type HolidayType = (typeof HolidayType)[keyof typeof HolidayType];
export declare const HalfDayType: {
    readonly FIRST_HALF: "FIRST_HALF";
    readonly SECOND_HALF: "SECOND_HALF";
};
export type HalfDayType = (typeof HalfDayType)[keyof typeof HalfDayType];
export declare const LeaveStatus: {
    readonly PENDING: "PENDING";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
    readonly CANCELLED: "CANCELLED";
    readonly SENT_BACK: "SENT_BACK";
};
export type LeaveStatus = (typeof LeaveStatus)[keyof typeof LeaveStatus];
export declare const UserSessionStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly ENDED: "ENDED";
};
export type UserSessionStatus = (typeof UserSessionStatus)[keyof typeof UserSessionStatus];
export declare const ProjectStatus: {
    readonly PLANNING: "PLANNING";
    readonly ACTIVE: "ACTIVE";
    readonly ON_HOLD: "ON_HOLD";
    readonly COMPLETED: "COMPLETED";
    readonly CANCELLED: "CANCELLED";
};
export type ProjectStatus = (typeof ProjectStatus)[keyof typeof ProjectStatus];
export declare const Priority: {
    readonly LOW: "LOW";
    readonly MEDIUM: "MEDIUM";
    readonly HIGH: "HIGH";
    readonly URGENT: "URGENT";
};
export type Priority = (typeof Priority)[keyof typeof Priority];
export declare const ProjectMemberRole: {
    readonly OWNER: "OWNER";
    readonly MANAGER: "MANAGER";
    readonly MEMBER: "MEMBER";
    readonly VIEWER: "VIEWER";
};
export type ProjectMemberRole = (typeof ProjectMemberRole)[keyof typeof ProjectMemberRole];
export declare const ProjectTargetStatus: {
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly AT_RISK: "AT_RISK";
    readonly COMPLETED: "COMPLETED";
};
export type ProjectTargetStatus = (typeof ProjectTargetStatus)[keyof typeof ProjectTargetStatus];
export declare const PayrollRunStatus: {
    readonly DRAFT: "DRAFT";
    readonly CALCULATED: "CALCULATED";
    readonly APPROVED: "APPROVED";
    readonly FINALIZED: "FINALIZED";
    readonly CANCELLED: "CANCELLED";
};
export type PayrollRunStatus = (typeof PayrollRunStatus)[keyof typeof PayrollRunStatus];
export declare const PayrollItemStatus: {
    readonly DRAFT: "DRAFT";
    readonly CALCULATED: "CALCULATED";
    readonly HOLD: "HOLD";
    readonly PAID: "PAID";
    readonly CANCELLED: "CANCELLED";
};
export type PayrollItemStatus = (typeof PayrollItemStatus)[keyof typeof PayrollItemStatus];
export declare const SalaryComponentType: {
    readonly EARNING: "EARNING";
    readonly DEDUCTION: "DEDUCTION";
    readonly EMPLOYER_CONTRIBUTION: "EMPLOYER_CONTRIBUTION";
    readonly REIMBURSEMENT: "REIMBURSEMENT";
};
export type SalaryComponentType = (typeof SalaryComponentType)[keyof typeof SalaryComponentType];
export declare const SalaryCalculationType: {
    readonly FIXED: "FIXED";
    readonly PERCENTAGE_OF_BASIC: "PERCENTAGE_OF_BASIC";
    readonly PERCENTAGE_OF_GROSS: "PERCENTAGE_OF_GROSS";
    readonly PERCENTAGE_OF_COMPONENT: "PERCENTAGE_OF_COMPONENT";
    readonly BALANCE: "BALANCE";
    readonly MANUAL: "MANUAL";
};
export type SalaryCalculationType = (typeof SalaryCalculationType)[keyof typeof SalaryCalculationType];
export declare const PayrollLineType: {
    readonly EARNING: "EARNING";
    readonly DEDUCTION: "DEDUCTION";
    readonly EMPLOYER_CONTRIBUTION: "EMPLOYER_CONTRIBUTION";
    readonly REIMBURSEMENT: "REIMBURSEMENT";
    readonly STATUTORY: "STATUTORY";
    readonly ADJUSTMENT: "ADJUSTMENT";
};
export type PayrollLineType = (typeof PayrollLineType)[keyof typeof PayrollLineType];
export declare const LOPCalculationMethod: {
    readonly CALENDAR_DAYS: "CALENDAR_DAYS";
    readonly WORKING_DAYS: "WORKING_DAYS";
    readonly FIXED_30_DAYS: "FIXED_30_DAYS";
};
export type LOPCalculationMethod = (typeof LOPCalculationMethod)[keyof typeof LOPCalculationMethod];
export declare const LOPSource: {
    readonly ABSENCE: "ABSENCE";
    readonly UNPAID_LEAVE: "UNPAID_LEAVE";
    readonly HALF_DAY: "HALF_DAY";
    readonly ATTENDANCE: "ATTENDANCE";
    readonly MANUAL: "MANUAL";
};
export type LOPSource = (typeof LOPSource)[keyof typeof LOPSource];
export declare const StatutoryType: {
    readonly PF: "PF";
    readonly ESI: "ESI";
    readonly PROFESSIONAL_TAX: "PROFESSIONAL_TAX";
    readonly TDS: "TDS";
    readonly OTHER: "OTHER";
};
export type StatutoryType = (typeof StatutoryType)[keyof typeof StatutoryType];
export declare const ContributionSide: {
    readonly EMPLOYEE: "EMPLOYEE";
    readonly EMPLOYER: "EMPLOYER";
};
export type ContributionSide = (typeof ContributionSide)[keyof typeof ContributionSide];
export declare const TaxRegime: {
    readonly OLD: "OLD";
    readonly NEW: "NEW";
};
export type TaxRegime = (typeof TaxRegime)[keyof typeof TaxRegime];
export declare const TaxDeclarationStatus: {
    readonly DRAFT: "DRAFT";
    readonly SUBMITTED: "SUBMITTED";
    readonly VERIFIED: "VERIFIED";
    readonly REJECTED: "REJECTED";
};
export type TaxDeclarationStatus = (typeof TaxDeclarationStatus)[keyof typeof TaxDeclarationStatus];
export declare const TaxComputationStatus: {
    readonly DRAFT: "DRAFT";
    readonly CALCULATED: "CALCULATED";
    readonly FINALIZED: "FINALIZED";
};
export type TaxComputationStatus = (typeof TaxComputationStatus)[keyof typeof TaxComputationStatus];
export declare const PayrollAdjustmentType: {
    readonly ARREAR: "ARREAR";
    readonly RECOVERY: "RECOVERY";
    readonly BONUS: "BONUS";
    readonly INCENTIVE: "INCENTIVE";
    readonly OVERTIME: "OVERTIME";
    readonly REIMBURSEMENT: "REIMBURSEMENT";
    readonly ADVANCE: "ADVANCE";
    readonly LOAN: "LOAN";
    readonly OTHER: "OTHER";
};
export type PayrollAdjustmentType = (typeof PayrollAdjustmentType)[keyof typeof PayrollAdjustmentType];
export declare const PayrollAdjustmentStatus: {
    readonly DRAFT: "DRAFT";
    readonly APPROVED: "APPROVED";
    readonly APPLIED: "APPLIED";
    readonly CANCELLED: "CANCELLED";
};
export type PayrollAdjustmentStatus = (typeof PayrollAdjustmentStatus)[keyof typeof PayrollAdjustmentStatus];
export declare const PayslipStatus: {
    readonly GENERATED: "GENERATED";
    readonly PUBLISHED: "PUBLISHED";
    readonly REGENERATED: "REGENERATED";
    readonly CANCELLED: "CANCELLED";
};
export type PayslipStatus = (typeof PayslipStatus)[keyof typeof PayslipStatus];
export declare const PayrollPaymentMethod: {
    readonly BANK_TRANSFER: "BANK_TRANSFER";
    readonly CHEQUE: "CHEQUE";
    readonly CASH: "CASH";
    readonly UPI: "UPI";
    readonly OTHER: "OTHER";
};
export type PayrollPaymentMethod = (typeof PayrollPaymentMethod)[keyof typeof PayrollPaymentMethod];
export declare const PayrollPaymentStatus: {
    readonly PENDING: "PENDING";
    readonly PROCESSING: "PROCESSING";
    readonly PAID: "PAID";
    readonly FAILED: "FAILED";
    readonly REVERSED: "REVERSED";
};
export type PayrollPaymentStatus = (typeof PayrollPaymentStatus)[keyof typeof PayrollPaymentStatus];
export declare const AssetStatus: {
    readonly IN_STOCK: "IN_STOCK";
    readonly ASSIGNED: "ASSIGNED";
    readonly UNDER_MAINTENANCE: "UNDER_MAINTENANCE";
    readonly RETIRED: "RETIRED";
};
export type AssetStatus = (typeof AssetStatus)[keyof typeof AssetStatus];
export declare const AssetCondition: {
    readonly NEW: "NEW";
    readonly GOOD: "GOOD";
    readonly FAIR: "FAIR";
    readonly POOR: "POOR";
    readonly DAMAGED: "DAMAGED";
};
export type AssetCondition = (typeof AssetCondition)[keyof typeof AssetCondition];
export declare const AssetMaintenanceStatus: {
    readonly REPORTED: "REPORTED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly RESOLVED: "RESOLVED";
    readonly CANCELLED: "CANCELLED";
};
export type AssetMaintenanceStatus = (typeof AssetMaintenanceStatus)[keyof typeof AssetMaintenanceStatus];
export declare const AssetRequestType: {
    readonly NEW_ASSET: "NEW_ASSET";
    readonly REPORT_ISSUE: "REPORT_ISSUE";
    readonly REPLACEMENT: "REPLACEMENT";
    readonly RETURN: "RETURN";
};
export type AssetRequestType = (typeof AssetRequestType)[keyof typeof AssetRequestType];
export declare const AssetRequestStatus: {
    readonly PENDING: "PENDING";
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
    readonly CANCELLED: "CANCELLED";
};
export type AssetRequestStatus = (typeof AssetRequestStatus)[keyof typeof AssetRequestStatus];
export declare const ClientStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly INACTIVE: "INACTIVE";
};
export type ClientStatus = (typeof ClientStatus)[keyof typeof ClientStatus];
export declare const InvoiceStatus: {
    readonly DRAFT: "DRAFT";
    readonly SENT: "SENT";
    readonly PARTIALLY_PAID: "PARTIALLY_PAID";
    readonly PAID: "PAID";
    readonly OVERDUE: "OVERDUE";
    readonly CANCELLED: "CANCELLED";
};
export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus];
export declare const InvoicePaymentMethod: {
    readonly BANK_TRANSFER: "BANK_TRANSFER";
    readonly UPI: "UPI";
    readonly CHEQUE: "CHEQUE";
    readonly CASH: "CASH";
    readonly OTHER: "OTHER";
};
export type InvoicePaymentMethod = (typeof InvoicePaymentMethod)[keyof typeof InvoicePaymentMethod];
export declare const InvoicePaymentStatus: {
    readonly PENDING: "PENDING";
    readonly COMPLETED: "COMPLETED";
    readonly FAILED: "FAILED";
    readonly REVERSED: "REVERSED";
};
export type InvoicePaymentStatus = (typeof InvoicePaymentStatus)[keyof typeof InvoicePaymentStatus];
export declare const ChatChannelType: {
    readonly COMPANY: "COMPANY";
    readonly PROJECT: "PROJECT";
};
export type ChatChannelType = (typeof ChatChannelType)[keyof typeof ChatChannelType];
