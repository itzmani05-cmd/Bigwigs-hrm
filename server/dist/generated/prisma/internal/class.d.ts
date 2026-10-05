import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "./prismaNamespace.js";
export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never;
export interface PrismaClientConstructor {
    new <Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions, LogOpts extends LogOptions<Options> = LogOptions<Options>, OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends {
        omit: infer U;
    } ? U : Prisma.PrismaClientOptions['omit'], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs>(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>;
}
export interface PrismaClient<in LogOpts extends Prisma.LogLevel = never, in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'], in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['other'];
    };
    $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;
    $connect(): runtime.Types.Utils.JsPromise<void>;
    $disconnect(): runtime.Types.Utils.JsPromise<void>;
    $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;
    $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;
    $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;
    $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;
    $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;
    $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: Prisma.TransactionIsolationLevel;
    }): runtime.Types.Utils.JsPromise<R>;
    $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
        extArgs: ExtArgs;
    }>>;
    get role(): Prisma.RoleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get permission(): Prisma.PermissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get user(): Prisma.UserDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get userRole(): Prisma.UserRoleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get rolePermission(): Prisma.RolePermissionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get authSession(): Prisma.AuthSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get passwordResetToken(): Prisma.PasswordResetTokenDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get department(): Prisma.DepartmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get designation(): Prisma.DesignationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get shift(): Prisma.ShiftDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employee(): Prisma.EmployeeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get team(): Prisma.TeamDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get teamMember(): Prisma.TeamMemberDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employeePersonalInfo(): Prisma.EmployeePersonalInfoDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employeeEmergencyContact(): Prisma.EmployeeEmergencyContactDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employeeDocument(): Prisma.EmployeeDocumentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get attendance(): Prisma.AttendanceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get workSession(): Prisma.WorkSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get break(): Prisma.BreakDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get userSession(): Prisma.UserSessionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get pageVisit(): Prisma.PageVisitDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveType(): Prisma.LeaveTypeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveBalance(): Prisma.LeaveBalanceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveWorkflow(): Prisma.LeaveWorkflowDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveWorkflowStep(): Prisma.LeaveWorkflowStepDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveRequest(): Prisma.LeaveRequestDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get leaveApproval(): Prisma.LeaveApprovalDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get holiday(): Prisma.HolidayDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get event(): Prisma.EventDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get eventAttendee(): Prisma.EventAttendeeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get auditLog(): Prisma.AuditLogDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get project(): Prisma.ProjectDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get projectMember(): Prisma.ProjectMemberDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get projectTarget(): Prisma.ProjectTargetDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get board(): Prisma.BoardDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get boardGroup(): Prisma.BoardGroupDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get task(): Prisma.TaskDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get taskAssignee(): Prisma.TaskAssigneeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get taskComment(): Prisma.TaskCommentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get taskAttachment(): Prisma.TaskAttachmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get salaryComponent(): Prisma.SalaryComponentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get salaryStructure(): Prisma.SalaryStructureDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get salaryStructureComponent(): Prisma.SalaryStructureComponentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employeeSalary(): Prisma.EmployeeSalaryDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get employeeSalaryComponent(): Prisma.EmployeeSalaryComponentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollRun(): Prisma.PayrollRunDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollItem(): Prisma.PayrollItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollLine(): Prisma.PayrollLineDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollLOP(): Prisma.PayrollLOPDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollAdjustment(): Prisma.PayrollAdjustmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get statutoryContribution(): Prisma.StatutoryContributionDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get taxDeclaration(): Prisma.TaxDeclarationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get taxComputation(): Prisma.TaxComputationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollTds(): Prisma.PayrollTdsDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get professionalTaxRule(): Prisma.ProfessionalTaxRuleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollStatutoryRule(): Prisma.PayrollStatutoryRuleDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payslip(): Prisma.PayslipDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollOvertime(): Prisma.PayrollOvertimeDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payrollPayment(): Prisma.PayrollPaymentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetCategory(): Prisma.AssetCategoryDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetLocation(): Prisma.AssetLocationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetVendor(): Prisma.AssetVendorDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get asset(): Prisma.AssetDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetAssignment(): Prisma.AssetAssignmentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetMaintenance(): Prisma.AssetMaintenanceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetRequest(): Prisma.AssetRequestDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get assetDocument(): Prisma.AssetDocumentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get clientIndustry(): Prisma.ClientIndustryDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get client(): Prisma.ClientDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get invoice(): Prisma.InvoiceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get invoiceItem(): Prisma.InvoiceItemDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get payment(): Prisma.PaymentDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get paymentAllocation(): Prisma.PaymentAllocationDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get billingSequence(): Prisma.BillingSequenceDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get chatChannel(): Prisma.ChatChannelDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get chatMessage(): Prisma.ChatMessageDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
    get chatReadState(): Prisma.ChatReadStateDelegate<ExtArgs, {
        omit: OmitOpts;
    }>;
}
export declare function getPrismaClientClass(): PrismaClientConstructor;
