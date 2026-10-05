"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuditLogScalarFieldEnum = exports.EventAttendeeScalarFieldEnum = exports.EventScalarFieldEnum = exports.HolidayScalarFieldEnum = exports.LeaveApprovalScalarFieldEnum = exports.LeaveRequestScalarFieldEnum = exports.LeaveWorkflowStepScalarFieldEnum = exports.LeaveWorkflowScalarFieldEnum = exports.LeaveBalanceScalarFieldEnum = exports.LeaveTypeScalarFieldEnum = exports.PageVisitScalarFieldEnum = exports.UserSessionScalarFieldEnum = exports.BreakScalarFieldEnum = exports.WorkSessionScalarFieldEnum = exports.AttendanceScalarFieldEnum = exports.EmployeeDocumentScalarFieldEnum = exports.EmployeeEmergencyContactScalarFieldEnum = exports.EmployeePersonalInfoScalarFieldEnum = exports.TeamMemberScalarFieldEnum = exports.TeamScalarFieldEnum = exports.EmployeeScalarFieldEnum = exports.ShiftScalarFieldEnum = exports.DesignationScalarFieldEnum = exports.DepartmentScalarFieldEnum = exports.PasswordResetTokenScalarFieldEnum = exports.AuthSessionScalarFieldEnum = exports.RolePermissionScalarFieldEnum = exports.UserRoleScalarFieldEnum = exports.UserScalarFieldEnum = exports.PermissionScalarFieldEnum = exports.RoleScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
exports.NullsOrder = exports.QueryMode = exports.NullableJsonNullValueInput = exports.SortOrder = exports.ChatReadStateScalarFieldEnum = exports.ChatMessageScalarFieldEnum = exports.ChatChannelScalarFieldEnum = exports.BillingSequenceScalarFieldEnum = exports.PaymentAllocationScalarFieldEnum = exports.PaymentScalarFieldEnum = exports.InvoiceItemScalarFieldEnum = exports.InvoiceScalarFieldEnum = exports.ClientScalarFieldEnum = exports.ClientIndustryScalarFieldEnum = exports.AssetDocumentScalarFieldEnum = exports.AssetRequestScalarFieldEnum = exports.AssetMaintenanceScalarFieldEnum = exports.AssetAssignmentScalarFieldEnum = exports.AssetScalarFieldEnum = exports.AssetVendorScalarFieldEnum = exports.AssetLocationScalarFieldEnum = exports.AssetCategoryScalarFieldEnum = exports.PayrollPaymentScalarFieldEnum = exports.PayrollOvertimeScalarFieldEnum = exports.PayslipScalarFieldEnum = exports.PayrollStatutoryRuleScalarFieldEnum = exports.ProfessionalTaxRuleScalarFieldEnum = exports.PayrollTdsScalarFieldEnum = exports.TaxComputationScalarFieldEnum = exports.TaxDeclarationScalarFieldEnum = exports.StatutoryContributionScalarFieldEnum = exports.PayrollAdjustmentScalarFieldEnum = exports.PayrollLOPScalarFieldEnum = exports.PayrollLineScalarFieldEnum = exports.PayrollItemScalarFieldEnum = exports.PayrollRunScalarFieldEnum = exports.EmployeeSalaryComponentScalarFieldEnum = exports.EmployeeSalaryScalarFieldEnum = exports.SalaryStructureComponentScalarFieldEnum = exports.SalaryStructureScalarFieldEnum = exports.SalaryComponentScalarFieldEnum = exports.TaskAttachmentScalarFieldEnum = exports.TaskCommentScalarFieldEnum = exports.TaskAssigneeScalarFieldEnum = exports.TaskScalarFieldEnum = exports.BoardGroupScalarFieldEnum = exports.BoardScalarFieldEnum = exports.ProjectTargetScalarFieldEnum = exports.ProjectMemberScalarFieldEnum = exports.ProjectScalarFieldEnum = void 0;
exports.defineExtension = exports.JsonNullValueFilter = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.0",
    engine: "0edf323efd1d98336f3f0a68684b56f689b900d3"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    Role: 'Role',
    Permission: 'Permission',
    User: 'User',
    UserRole: 'UserRole',
    RolePermission: 'RolePermission',
    AuthSession: 'AuthSession',
    PasswordResetToken: 'PasswordResetToken',
    Department: 'Department',
    Designation: 'Designation',
    Shift: 'Shift',
    Employee: 'Employee',
    Team: 'Team',
    TeamMember: 'TeamMember',
    EmployeePersonalInfo: 'EmployeePersonalInfo',
    EmployeeEmergencyContact: 'EmployeeEmergencyContact',
    EmployeeDocument: 'EmployeeDocument',
    Attendance: 'Attendance',
    WorkSession: 'WorkSession',
    Break: 'Break',
    UserSession: 'UserSession',
    PageVisit: 'PageVisit',
    LeaveType: 'LeaveType',
    LeaveBalance: 'LeaveBalance',
    LeaveWorkflow: 'LeaveWorkflow',
    LeaveWorkflowStep: 'LeaveWorkflowStep',
    LeaveRequest: 'LeaveRequest',
    LeaveApproval: 'LeaveApproval',
    Holiday: 'Holiday',
    Event: 'Event',
    EventAttendee: 'EventAttendee',
    AuditLog: 'AuditLog',
    Project: 'Project',
    ProjectMember: 'ProjectMember',
    ProjectTarget: 'ProjectTarget',
    Board: 'Board',
    BoardGroup: 'BoardGroup',
    Task: 'Task',
    TaskAssignee: 'TaskAssignee',
    TaskComment: 'TaskComment',
    TaskAttachment: 'TaskAttachment',
    SalaryComponent: 'SalaryComponent',
    SalaryStructure: 'SalaryStructure',
    SalaryStructureComponent: 'SalaryStructureComponent',
    EmployeeSalary: 'EmployeeSalary',
    EmployeeSalaryComponent: 'EmployeeSalaryComponent',
    PayrollRun: 'PayrollRun',
    PayrollItem: 'PayrollItem',
    PayrollLine: 'PayrollLine',
    PayrollLOP: 'PayrollLOP',
    PayrollAdjustment: 'PayrollAdjustment',
    StatutoryContribution: 'StatutoryContribution',
    TaxDeclaration: 'TaxDeclaration',
    TaxComputation: 'TaxComputation',
    PayrollTds: 'PayrollTds',
    ProfessionalTaxRule: 'ProfessionalTaxRule',
    PayrollStatutoryRule: 'PayrollStatutoryRule',
    Payslip: 'Payslip',
    PayrollOvertime: 'PayrollOvertime',
    PayrollPayment: 'PayrollPayment',
    AssetCategory: 'AssetCategory',
    AssetLocation: 'AssetLocation',
    AssetVendor: 'AssetVendor',
    Asset: 'Asset',
    AssetAssignment: 'AssetAssignment',
    AssetMaintenance: 'AssetMaintenance',
    AssetRequest: 'AssetRequest',
    AssetDocument: 'AssetDocument',
    ClientIndustry: 'ClientIndustry',
    Client: 'Client',
    Invoice: 'Invoice',
    InvoiceItem: 'InvoiceItem',
    Payment: 'Payment',
    PaymentAllocation: 'PaymentAllocation',
    BillingSequence: 'BillingSequence',
    ChatChannel: 'ChatChannel',
    ChatMessage: 'ChatMessage',
    ChatReadState: 'ChatReadState'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.RoleScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PermissionScalarFieldEnum = {
    id: 'id',
    name: 'name',
    module: 'module',
    action: 'action',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    passwordHash: 'passwordHash',
    fullName: 'fullName',
    isActive: 'isActive',
    isVerified: 'isVerified',
    lastLoginAt: 'lastLoginAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.UserRoleScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    roleId: 'roleId',
    assignedBy: 'assignedBy',
    assignedAt: 'assignedAt',
    revokedAt: 'revokedAt'
};
exports.RolePermissionScalarFieldEnum = {
    id: 'id',
    roleId: 'roleId',
    permissionId: 'permissionId',
    createdAt: 'createdAt'
};
exports.AuthSessionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    expiresAt: 'expiresAt',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
};
exports.PasswordResetTokenScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    createdAt: 'createdAt'
};
exports.DepartmentScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.DesignationScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ShiftScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    startTime: 'startTime',
    endTime: 'endTime',
    breakDurationMinutes: 'breakDurationMinutes',
    lateGraceMinutes: 'lateGraceMinutes',
    isOvernight: 'isOvernight',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeeScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    employeeCode: 'employeeCode',
    firstName: 'firstName',
    lastName: 'lastName',
    displayName: 'displayName',
    profilePhotoUrl: 'profilePhotoUrl',
    departmentId: 'departmentId',
    designationId: 'designationId',
    shiftId: 'shiftId',
    employmentType: 'employmentType',
    employmentStatus: 'employmentStatus',
    joiningDate: 'joiningDate',
    exitDate: 'exitDate',
    reportingManagerId: 'reportingManagerId',
    workLocation: 'workLocation',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TeamScalarFieldEnum = {
    id: 'id',
    departmentId: 'departmentId',
    name: 'name',
    code: 'code',
    description: 'description',
    teamLeaderId: 'teamLeaderId',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TeamMemberScalarFieldEnum = {
    id: 'id',
    teamId: 'teamId',
    employeeId: 'employeeId',
    joinedAt: 'joinedAt',
    leftAt: 'leftAt',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeePersonalInfoScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    dateOfBirth: 'dateOfBirth',
    gender: 'gender',
    maritalStatus: 'maritalStatus',
    personalEmail: 'personalEmail',
    phone: 'phone',
    alternatePhone: 'alternatePhone',
    addressLine1: 'addressLine1',
    addressLine2: 'addressLine2',
    city: 'city',
    state: 'state',
    country: 'country',
    postalCode: 'postalCode',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeeEmergencyContactScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    name: 'name',
    relationship: 'relationship',
    phone: 'phone',
    alternatePhone: 'alternatePhone',
    address: 'address',
    isPrimary: 'isPrimary',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeeDocumentScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    documentType: 'documentType',
    documentName: 'documentName',
    storagePath: 'storagePath',
    fileSize: 'fileSize',
    mimeType: 'mimeType',
    uploadedBy: 'uploadedBy',
    uploadedAt: 'uploadedAt',
    expiresAt: 'expiresAt',
    isVerified: 'isVerified',
    verifiedBy: 'verifiedBy',
    verifiedAt: 'verifiedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AttendanceScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    attendanceDate: 'attendanceDate',
    checkInAt: 'checkInAt',
    checkOutAt: 'checkOutAt',
    status: 'status',
    lateMinutes: 'lateMinutes',
    totalWorkMinutes: 'totalWorkMinutes',
    totalBreakMinutes: 'totalBreakMinutes',
    source: 'source',
    correctionReason: 'correctionReason',
    correctedBy: 'correctedBy',
    correctedAt: 'correctedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.WorkSessionScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    attendanceId: 'attendanceId',
    startedAt: 'startedAt',
    endedAt: 'endedAt',
    durationMinutes: 'durationMinutes',
    source: 'source',
    activeEmployeeId: 'activeEmployeeId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.BreakScalarFieldEnum = {
    id: 'id',
    attendanceId: 'attendanceId',
    workSessionId: 'workSessionId',
    startedAt: 'startedAt',
    endedAt: 'endedAt',
    durationMinutes: 'durationMinutes',
    breakType: 'breakType',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.UserSessionScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    startedAt: 'startedAt',
    lastActiveAt: 'lastActiveAt',
    endedAt: 'endedAt',
    currentPath: 'currentPath',
    status: 'status',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PageVisitScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    sessionId: 'sessionId',
    url: 'url',
    pageName: 'pageName',
    visitedAt: 'visitedAt',
    leftAt: 'leftAt',
    durationSeconds: 'durationSeconds',
    createdAt: 'createdAt'
};
exports.LeaveTypeScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    description: 'description',
    defaultDaysPerYear: 'defaultDaysPerYear',
    isPaid: 'isPaid',
    allowHalfDay: 'allowHalfDay',
    requiresAttachment: 'requiresAttachment',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.LeaveBalanceScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    leaveTypeId: 'leaveTypeId',
    year: 'year',
    allocatedDays: 'allocatedDays',
    carriedForwardDays: 'carriedForwardDays',
    usedDays: 'usedDays',
    pendingDays: 'pendingDays',
    remainingDays: 'remainingDays',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.LeaveWorkflowScalarFieldEnum = {
    id: 'id',
    name: 'name',
    departmentId: 'departmentId',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.LeaveWorkflowStepScalarFieldEnum = {
    id: 'id',
    workflowId: 'workflowId',
    approverRoleId: 'approverRoleId',
    stepOrder: 'stepOrder',
    isRequired: 'isRequired',
    createdAt: 'createdAt'
};
exports.LeaveRequestScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    leaveTypeId: 'leaveTypeId',
    startDate: 'startDate',
    endDate: 'endDate',
    durationDays: 'durationDays',
    isHalfDay: 'isHalfDay',
    halfDayType: 'halfDayType',
    reason: 'reason',
    attachmentId: 'attachmentId',
    status: 'status',
    workflowId: 'workflowId',
    currentApprovalLevel: 'currentApprovalLevel',
    appliedAt: 'appliedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.LeaveApprovalScalarFieldEnum = {
    id: 'id',
    leaveRequestId: 'leaveRequestId',
    approverId: 'approverId',
    approvalLevel: 'approvalLevel',
    status: 'status',
    actionedAt: 'actionedAt',
    comments: 'comments',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.HolidayScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    holidayDate: 'holidayDate',
    holidayType: 'holidayType',
    isOptional: 'isOptional',
    isActive: 'isActive',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EventScalarFieldEnum = {
    id: 'id',
    title: 'title',
    description: 'description',
    startAt: 'startAt',
    endAt: 'endAt',
    location: 'location',
    isActive: 'isActive',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EventAttendeeScalarFieldEnum = {
    id: 'id',
    eventId: 'eventId',
    employeeId: 'employeeId',
    createdAt: 'createdAt'
};
exports.AuditLogScalarFieldEnum = {
    id: 'id',
    actorId: 'actorId',
    action: 'action',
    entityType: 'entityType',
    entityId: 'entityId',
    metadata: 'metadata',
    ipAddress: 'ipAddress',
    userAgent: 'userAgent',
    createdAt: 'createdAt'
};
exports.ProjectScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    projectCode: 'projectCode',
    status: 'status',
    priority: 'priority',
    startDate: 'startDate',
    endDate: 'endDate',
    ownerId: 'ownerId',
    clientId: 'clientId',
    isArchived: 'isArchived',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ProjectMemberScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    employeeId: 'employeeId',
    role: 'role',
    joinedAt: 'joinedAt',
    leftAt: 'leftAt',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ProjectTargetScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    title: 'title',
    description: 'description',
    targetValue: 'targetValue',
    currentValue: 'currentValue',
    unit: 'unit',
    startDate: 'startDate',
    dueDate: 'dueDate',
    status: 'status',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.BoardScalarFieldEnum = {
    id: 'id',
    projectId: 'projectId',
    name: 'name',
    description: 'description',
    boardType: 'boardType',
    position: 'position',
    isArchived: 'isArchived',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.BoardGroupScalarFieldEnum = {
    id: 'id',
    boardId: 'boardId',
    name: 'name',
    position: 'position',
    color: 'color',
    isDone: 'isDone',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TaskScalarFieldEnum = {
    id: 'id',
    groupId: 'groupId',
    title: 'title',
    description: 'description',
    priority: 'priority',
    startDate: 'startDate',
    dueDate: 'dueDate',
    position: 'position',
    isArchived: 'isArchived',
    completedAt: 'completedAt',
    createdBy: 'createdBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TaskAssigneeScalarFieldEnum = {
    id: 'id',
    taskId: 'taskId',
    employeeId: 'employeeId',
    assignedBy: 'assignedBy',
    assignedAt: 'assignedAt'
};
exports.TaskCommentScalarFieldEnum = {
    id: 'id',
    taskId: 'taskId',
    authorId: 'authorId',
    content: 'content',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TaskAttachmentScalarFieldEnum = {
    id: 'id',
    taskId: 'taskId',
    uploadedBy: 'uploadedBy',
    fileName: 'fileName',
    storageKey: 'storageKey',
    mimeType: 'mimeType',
    fileSize: 'fileSize',
    createdAt: 'createdAt'
};
exports.SalaryComponentScalarFieldEnum = {
    id: 'id',
    code: 'code',
    name: 'name',
    type: 'type',
    taxable: 'taxable',
    pfApplicable: 'pfApplicable',
    esiApplicable: 'esiApplicable',
    professionalTaxable: 'professionalTaxable',
    tdsApplicable: 'tdsApplicable',
    lopApplicable: 'lopApplicable',
    isRecurring: 'isRecurring',
    isActive: 'isActive',
    description: 'description',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.SalaryStructureScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    description: 'description',
    isActive: 'isActive',
    effectiveFrom: 'effectiveFrom',
    effectiveTo: 'effectiveTo',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.SalaryStructureComponentScalarFieldEnum = {
    id: 'id',
    salaryStructureId: 'salaryStructureId',
    componentId: 'componentId',
    calculation: 'calculation',
    baseComponentId: 'baseComponentId',
    fixedAmount: 'fixedAmount',
    percentage: 'percentage',
    displayOrder: 'displayOrder',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeeSalaryScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    salaryStructureId: 'salaryStructureId',
    monthlyGross: 'monthlyGross',
    annualGross: 'annualGross',
    monthlyCtc: 'monthlyCtc',
    annualCtc: 'annualCtc',
    effectiveFrom: 'effectiveFrom',
    effectiveTo: 'effectiveTo',
    reason: 'reason',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EmployeeSalaryComponentScalarFieldEnum = {
    id: 'id',
    employeeSalaryId: 'employeeSalaryId',
    componentId: 'componentId',
    calculation: 'calculation',
    baseComponentId: 'baseComponentId',
    fixedAmount: 'fixedAmount',
    percentage: 'percentage',
    displayOrder: 'displayOrder',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollRunScalarFieldEnum = {
    id: 'id',
    payrollMonth: 'payrollMonth',
    payrollYear: 'payrollYear',
    periodStart: 'periodStart',
    periodEnd: 'periodEnd',
    payDate: 'payDate',
    status: 'status',
    lopCalculationMethod: 'lopCalculationMethod',
    statutoryRuleVersion: 'statutoryRuleVersion',
    calculatedAt: 'calculatedAt',
    approvedAt: 'approvedAt',
    finalizedAt: 'finalizedAt',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollItemScalarFieldEnum = {
    id: 'id',
    payrollRunId: 'payrollRunId',
    employeeId: 'employeeId',
    status: 'status',
    monthlyGross: 'monthlyGross',
    monthlyCtc: 'monthlyCtc',
    calendarDays: 'calendarDays',
    workingDays: 'workingDays',
    paidDays: 'paidDays',
    presentDays: 'presentDays',
    absentDays: 'absentDays',
    paidLeaveDays: 'paidLeaveDays',
    unpaidLeaveDays: 'unpaidLeaveDays',
    halfDays: 'halfDays',
    lopDays: 'lopDays',
    lopBaseAmount: 'lopBaseAmount',
    lopDailyRate: 'lopDailyRate',
    lopAmount: 'lopAmount',
    grossEarnings: 'grossEarnings',
    totalEarnings: 'totalEarnings',
    totalDeductions: 'totalDeductions',
    totalEmployerContributions: 'totalEmployerContributions',
    netSalary: 'netSalary',
    employerCost: 'employerCost',
    pfWage: 'pfWage',
    esiWage: 'esiWage',
    taxableIncome: 'taxableIncome',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollLineScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    componentId: 'componentId',
    type: 'type',
    quantity: 'quantity',
    rate: 'rate',
    baseAmount: 'baseAmount',
    amount: 'amount',
    calculationDescription: 'calculationDescription',
    displayOrder: 'displayOrder',
    createdAt: 'createdAt'
};
exports.PayrollLOPScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    date: 'date',
    days: 'days',
    source: 'source',
    attendanceId: 'attendanceId',
    leaveRequestId: 'leaveRequestId',
    reason: 'reason',
    baseAmount: 'baseAmount',
    dailyRate: 'dailyRate',
    amount: 'amount',
    createdAt: 'createdAt'
};
exports.PayrollAdjustmentScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    type: 'type',
    name: 'name',
    amount: 'amount',
    isEarning: 'isEarning',
    taxable: 'taxable',
    status: 'status',
    reason: 'reason',
    approvedAt: 'approvedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.StatutoryContributionScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    type: 'type',
    side: 'side',
    wageBase: 'wageBase',
    rate: 'rate',
    amount: 'amount',
    subType: 'subType',
    ruleVersion: 'ruleVersion',
    calculationDescription: 'calculationDescription',
    createdAt: 'createdAt'
};
exports.TaxDeclarationScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    financialYear: 'financialYear',
    taxRegime: 'taxRegime',
    status: 'status',
    rentPaid: 'rentPaid',
    homeLoanInterest: 'homeLoanInterest',
    investments: 'investments',
    insurancePremium: 'insurancePremium',
    medicalInsurance: 'medicalInsurance',
    otherDeductions: 'otherDeductions',
    otherExemptions: 'otherExemptions',
    notes: 'notes',
    submittedAt: 'submittedAt',
    verifiedAt: 'verifiedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.TaxComputationScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    taxDeclarationId: 'taxDeclarationId',
    financialYear: 'financialYear',
    regime: 'regime',
    annualGross: 'annualGross',
    exemptions: 'exemptions',
    deductions: 'deductions',
    taxableIncome: 'taxableIncome',
    taxBeforeRebate: 'taxBeforeRebate',
    rebate: 'rebate',
    surcharge: 'surcharge',
    cess: 'cess',
    totalTax: 'totalTax',
    taxAlreadyDeducted: 'taxAlreadyDeducted',
    remainingTax: 'remainingTax',
    monthlyTds: 'monthlyTds',
    status: 'status',
    ruleVersion: 'ruleVersion',
    calculatedAt: 'calculatedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollTdsScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    taxComputationId: 'taxComputationId',
    financialYear: 'financialYear',
    taxableIncomeYtd: 'taxableIncomeYtd',
    taxDeductedYtd: 'taxDeductedYtd',
    amount: 'amount',
    calculationDescription: 'calculationDescription',
    createdAt: 'createdAt'
};
exports.ProfessionalTaxRuleScalarFieldEnum = {
    id: 'id',
    stateCode: 'stateCode',
    authorityName: 'authorityName',
    effectiveFrom: 'effectiveFrom',
    effectiveTo: 'effectiveTo',
    minimumSalary: 'minimumSalary',
    maximumSalary: 'maximumSalary',
    taxAmount: 'taxAmount',
    frequency: 'frequency',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollStatutoryRuleScalarFieldEnum = {
    id: 'id',
    type: 'type',
    name: 'name',
    ruleVersion: 'ruleVersion',
    effectiveFrom: 'effectiveFrom',
    effectiveTo: 'effectiveTo',
    employeeRate: 'employeeRate',
    employerRate: 'employerRate',
    wageCeiling: 'wageCeiling',
    isActive: 'isActive',
    notes: 'notes',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayslipScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    payslipNumber: 'payslipNumber',
    status: 'status',
    generatedAt: 'generatedAt',
    publishedAt: 'publishedAt',
    filePath: 'filePath',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollOvertimeScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    payrollItemId: 'payrollItemId',
    overtimeDate: 'overtimeDate',
    hours: 'hours',
    ratePerHour: 'ratePerHour',
    amount: 'amount',
    isApproved: 'isApproved',
    reason: 'reason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PayrollPaymentScalarFieldEnum = {
    id: 'id',
    payrollItemId: 'payrollItemId',
    amount: 'amount',
    method: 'method',
    status: 'status',
    bankAccountLast4: 'bankAccountLast4',
    transactionRef: 'transactionRef',
    paidAt: 'paidAt',
    failedAt: 'failedAt',
    failureReason: 'failureReason',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetCategoryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    code: 'code',
    description: 'description',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetLocationScalarFieldEnum = {
    id: 'id',
    name: 'name',
    address: 'address',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetVendorScalarFieldEnum = {
    id: 'id',
    name: 'name',
    contactEmail: 'contactEmail',
    contactPhone: 'contactPhone',
    address: 'address',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetScalarFieldEnum = {
    id: 'id',
    assetTag: 'assetTag',
    name: 'name',
    categoryId: 'categoryId',
    brand: 'brand',
    model: 'model',
    serialNumber: 'serialNumber',
    specification: 'specification',
    status: 'status',
    condition: 'condition',
    purchaseDate: 'purchaseDate',
    purchaseCost: 'purchaseCost',
    purchaseVendorId: 'purchaseVendorId',
    warrantyExpiresAt: 'warrantyExpiresAt',
    currentLocationId: 'currentLocationId',
    isArchived: 'isArchived',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetAssignmentScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    employeeId: 'employeeId',
    locationId: 'locationId',
    assignedDate: 'assignedDate',
    returnedDate: 'returnedDate',
    assignedBy: 'assignedBy',
    returnedBy: 'returnedBy',
    notes: 'notes',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetMaintenanceScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    originRequestId: 'originRequestId',
    reportedByEmployeeId: 'reportedByEmployeeId',
    issueDescription: 'issueDescription',
    status: 'status',
    vendorId: 'vendorId',
    serviceCost: 'serviceCost',
    reportedAt: 'reportedAt',
    resolvedAt: 'resolvedAt',
    resolutionNotes: 'resolutionNotes',
    loggedBy: 'loggedBy',
    resolvedBy: 'resolvedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetRequestScalarFieldEnum = {
    id: 'id',
    employeeId: 'employeeId',
    requestType: 'requestType',
    assetId: 'assetId',
    categoryId: 'categoryId',
    reason: 'reason',
    urgency: 'urgency',
    status: 'status',
    requestedAt: 'requestedAt',
    reviewedBy: 'reviewedBy',
    reviewedAt: 'reviewedAt',
    reviewComments: 'reviewComments',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.AssetDocumentScalarFieldEnum = {
    id: 'id',
    assetId: 'assetId',
    documentType: 'documentType',
    documentName: 'documentName',
    storagePath: 'storagePath',
    fileSize: 'fileSize',
    mimeType: 'mimeType',
    uploadedBy: 'uploadedBy',
    uploadedAt: 'uploadedAt',
    createdAt: 'createdAt'
};
exports.ClientIndustryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    label: 'label',
    isActive: 'isActive',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ClientScalarFieldEnum = {
    id: 'id',
    name: 'name',
    contactPerson: 'contactPerson',
    contactRole: 'contactRole',
    email: 'email',
    phone: 'phone',
    website: 'website',
    gstin: 'gstin',
    industryId: 'industryId',
    status: 'status',
    billingAddressLine1: 'billingAddressLine1',
    billingAddressLine2: 'billingAddressLine2',
    billingCity: 'billingCity',
    billingState: 'billingState',
    billingCountry: 'billingCountry',
    billingPostalCode: 'billingPostalCode',
    notes: 'notes',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.InvoiceScalarFieldEnum = {
    id: 'id',
    invoiceNo: 'invoiceNo',
    clientId: 'clientId',
    status: 'status',
    invoiceDate: 'invoiceDate',
    dueDate: 'dueDate',
    subtotal: 'subtotal',
    discountTotal: 'discountTotal',
    taxTotal: 'taxTotal',
    grandTotal: 'grandTotal',
    amountPaid: 'amountPaid',
    notes: 'notes',
    terms: 'terms',
    sentAt: 'sentAt',
    paidAt: 'paidAt',
    cancelledAt: 'cancelledAt',
    cancellationReason: 'cancellationReason',
    createdBy: 'createdBy',
    updatedBy: 'updatedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.InvoiceItemScalarFieldEnum = {
    id: 'id',
    invoiceId: 'invoiceId',
    projectId: 'projectId',
    description: 'description',
    quantity: 'quantity',
    unitRate: 'unitRate',
    discount: 'discount',
    taxRate: 'taxRate',
    lineSubtotal: 'lineSubtotal',
    lineTax: 'lineTax',
    lineTotal: 'lineTotal',
    displayOrder: 'displayOrder',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PaymentScalarFieldEnum = {
    id: 'id',
    paymentNo: 'paymentNo',
    clientId: 'clientId',
    paymentDate: 'paymentDate',
    amount: 'amount',
    method: 'method',
    status: 'status',
    referenceNo: 'referenceNo',
    notes: 'notes',
    receivedBy: 'receivedBy',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PaymentAllocationScalarFieldEnum = {
    id: 'id',
    paymentId: 'paymentId',
    invoiceId: 'invoiceId',
    amountApplied: 'amountApplied',
    createdAt: 'createdAt'
};
exports.BillingSequenceScalarFieldEnum = {
    key: 'key',
    lastValue: 'lastValue',
    updatedAt: 'updatedAt'
};
exports.ChatChannelScalarFieldEnum = {
    id: 'id',
    type: 'type',
    projectId: 'projectId',
    name: 'name',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.ChatMessageScalarFieldEnum = {
    id: 'id',
    channelId: 'channelId',
    authorId: 'authorId',
    body: 'body',
    editedAt: 'editedAt',
    deletedAt: 'deletedAt',
    deletedBy: 'deletedBy',
    createdAt: 'createdAt'
};
exports.ChatReadStateScalarFieldEnum = {
    channelId: 'channelId',
    userId: 'userId',
    lastReadAt: 'lastReadAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.NullableJsonNullValueInput = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map