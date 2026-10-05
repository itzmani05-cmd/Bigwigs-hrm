import * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../models.js";
import { type PrismaClient } from "./class.js";
export type * from '../models.js';
export type DMMF = typeof runtime.DMMF;
export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>;
export declare const PrismaClientKnownRequestError: typeof runtime.PrismaClientKnownRequestError;
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
export declare const PrismaClientUnknownRequestError: typeof runtime.PrismaClientUnknownRequestError;
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
export declare const PrismaClientRustPanicError: typeof runtime.PrismaClientRustPanicError;
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
export declare const PrismaClientInitializationError: typeof runtime.PrismaClientInitializationError;
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError;
export declare const PrismaClientValidationError: typeof runtime.PrismaClientValidationError;
export type PrismaClientValidationError = runtime.PrismaClientValidationError;
export declare const sql: typeof runtime.sqltag;
export declare const empty: runtime.Sql;
export declare const join: typeof runtime.join;
export declare const raw: typeof runtime.raw;
export declare const Sql: typeof runtime.Sql;
export type Sql = runtime.Sql;
export declare const Decimal: typeof runtime.Decimal;
export type Decimal = runtime.Decimal;
export type DecimalJsLike = runtime.DecimalJsLike;
export type Extension = runtime.Types.Extensions.UserArgs;
export declare const getExtensionContext: typeof runtime.Extensions.getExtensionContext;
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>;
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>;
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>;
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>;
export type PrismaVersion = {
    client: string;
    engine: string;
};
export declare const prismaVersion: PrismaVersion;
export type Bytes = runtime.Bytes;
export type JsonObject = runtime.JsonObject;
export type JsonArray = runtime.JsonArray;
export type JsonValue = runtime.JsonValue;
export type InputJsonObject = runtime.InputJsonObject;
export type InputJsonArray = runtime.InputJsonArray;
export type InputJsonValue = runtime.InputJsonValue;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.AnyNull);
};
export declare const DbNull: runtime.DbNullClass;
export declare const JsonNull: runtime.JsonNullClass;
export declare const AnyNull: runtime.AnyNullClass;
type SelectAndInclude = {
    select: any;
    include: any;
};
type SelectAndOmit = {
    select: any;
    omit: any;
};
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};
export type Enumerable<T> = T | Array<T>;
export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
};
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> = [
    PrismaClientOptions
] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;
export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & (T extends SelectAndInclude ? 'Please either choose `select` or `include`.' : T extends SelectAndOmit ? 'Please either choose `select` or `omit`.' : {});
export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
} & K;
type Without<T, U> = {
    [P in Exclude<keyof T, keyof U>]?: never;
};
export type XOR<T, U> = T extends object ? U extends object ? ((Without<T, U> & U) | (Without<U, T> & T)) & object : U : T;
type IsObject<T extends any> = T extends Array<any> ? False : T extends Date ? False : T extends Uint8Array ? False : T extends BigInt ? False : T extends object ? True : False;
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;
type __Either<O extends object, K extends Key> = Omit<O, K> & {
    [P in K]: Prisma__Pick<O, P & keyof O>;
}[K];
type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;
type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>;
type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
}[strict];
export type Either<O extends object, K extends Key, strict extends Boolean = 1> = O extends unknown ? _Either<O, K, strict> : never;
export type Union = any;
export type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
} & {};
export type IntersectOf<U extends Union> = (U extends unknown ? (k: U) => void : never) extends (k: infer I) => void ? I : never;
export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};
type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;
type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];
export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
} & {};
export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
} & {};
type _Record<K extends keyof any, T> = {
    [P in K]: T;
};
type NoExpand<T> = T extends unknown ? T : never;
export type AtLeast<O extends object, K extends string> = NoExpand<O extends unknown ? (K extends keyof O ? {
    [P in K]: O[P];
} & O : O) | {
    [P in keyof O as P extends K ? P : never]-?: O[P];
} & O : never>;
type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;
export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;
export type Boolean = True | False;
export type True = 1;
export type False = 0;
export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
}[B];
export type Extends<A1 extends any, A2 extends any> = [A1] extends [never] ? 0 : A1 extends A2 ? 1 : 0;
export type Has<U extends Union, U1 extends Union> = Not<Extends<Exclude<U1, U>, U1>>;
export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
        0: 0;
        1: 1;
    };
    1: {
        0: 1;
        1: 1;
    };
}[B1][B2];
export type Keys<U extends Union> = U extends unknown ? keyof U : never;
export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O ? O[P] : never;
} : never;
type FieldPaths<T, U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>> = IsObject<T> extends True ? U : T;
export type GetHavingFields<T> = {
    [K in keyof T]: Or<Or<Extends<'OR', K>, Extends<'AND', K>>, Extends<'NOT', K>> extends True ? T[K] extends infer TK ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never> : never : {} extends FieldPaths<T[K]> ? never : K;
}[keyof T];
type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>;
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T;
export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;
type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>;
export declare const ModelName: {
    readonly Role: "Role";
    readonly Permission: "Permission";
    readonly User: "User";
    readonly UserRole: "UserRole";
    readonly RolePermission: "RolePermission";
    readonly AuthSession: "AuthSession";
    readonly PasswordResetToken: "PasswordResetToken";
    readonly Department: "Department";
    readonly Designation: "Designation";
    readonly Shift: "Shift";
    readonly Employee: "Employee";
    readonly Team: "Team";
    readonly TeamMember: "TeamMember";
    readonly EmployeePersonalInfo: "EmployeePersonalInfo";
    readonly EmployeeEmergencyContact: "EmployeeEmergencyContact";
    readonly EmployeeDocument: "EmployeeDocument";
    readonly Attendance: "Attendance";
    readonly WorkSession: "WorkSession";
    readonly Break: "Break";
    readonly UserSession: "UserSession";
    readonly PageVisit: "PageVisit";
    readonly LeaveType: "LeaveType";
    readonly LeaveBalance: "LeaveBalance";
    readonly LeaveWorkflow: "LeaveWorkflow";
    readonly LeaveWorkflowStep: "LeaveWorkflowStep";
    readonly LeaveRequest: "LeaveRequest";
    readonly LeaveApproval: "LeaveApproval";
    readonly Holiday: "Holiday";
    readonly Event: "Event";
    readonly EventAttendee: "EventAttendee";
    readonly AuditLog: "AuditLog";
    readonly Project: "Project";
    readonly ProjectMember: "ProjectMember";
    readonly ProjectTarget: "ProjectTarget";
    readonly Board: "Board";
    readonly BoardGroup: "BoardGroup";
    readonly Task: "Task";
    readonly TaskAssignee: "TaskAssignee";
    readonly TaskComment: "TaskComment";
    readonly TaskAttachment: "TaskAttachment";
    readonly SalaryComponent: "SalaryComponent";
    readonly SalaryStructure: "SalaryStructure";
    readonly SalaryStructureComponent: "SalaryStructureComponent";
    readonly EmployeeSalary: "EmployeeSalary";
    readonly EmployeeSalaryComponent: "EmployeeSalaryComponent";
    readonly PayrollRun: "PayrollRun";
    readonly PayrollItem: "PayrollItem";
    readonly PayrollLine: "PayrollLine";
    readonly PayrollLOP: "PayrollLOP";
    readonly PayrollAdjustment: "PayrollAdjustment";
    readonly StatutoryContribution: "StatutoryContribution";
    readonly TaxDeclaration: "TaxDeclaration";
    readonly TaxComputation: "TaxComputation";
    readonly PayrollTds: "PayrollTds";
    readonly ProfessionalTaxRule: "ProfessionalTaxRule";
    readonly PayrollStatutoryRule: "PayrollStatutoryRule";
    readonly Payslip: "Payslip";
    readonly PayrollOvertime: "PayrollOvertime";
    readonly PayrollPayment: "PayrollPayment";
    readonly AssetCategory: "AssetCategory";
    readonly AssetLocation: "AssetLocation";
    readonly AssetVendor: "AssetVendor";
    readonly Asset: "Asset";
    readonly AssetAssignment: "AssetAssignment";
    readonly AssetMaintenance: "AssetMaintenance";
    readonly AssetRequest: "AssetRequest";
    readonly AssetDocument: "AssetDocument";
    readonly ClientIndustry: "ClientIndustry";
    readonly Client: "Client";
    readonly Invoice: "Invoice";
    readonly InvoiceItem: "InvoiceItem";
    readonly Payment: "Payment";
    readonly PaymentAllocation: "PaymentAllocation";
    readonly BillingSequence: "BillingSequence";
    readonly ChatChannel: "ChatChannel";
    readonly ChatMessage: "ChatMessage";
    readonly ChatReadState: "ChatReadState";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{
    extArgs: runtime.Types.Extensions.InternalArgs;
}, runtime.Types.Utils.Record<string, any>> {
    returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>;
}
export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
        omit: GlobalOmitOptions;
    };
    meta: {
        modelProps: "role" | "permission" | "user" | "userRole" | "rolePermission" | "authSession" | "passwordResetToken" | "department" | "designation" | "shift" | "employee" | "team" | "teamMember" | "employeePersonalInfo" | "employeeEmergencyContact" | "employeeDocument" | "attendance" | "workSession" | "break" | "userSession" | "pageVisit" | "leaveType" | "leaveBalance" | "leaveWorkflow" | "leaveWorkflowStep" | "leaveRequest" | "leaveApproval" | "holiday" | "event" | "eventAttendee" | "auditLog" | "project" | "projectMember" | "projectTarget" | "board" | "boardGroup" | "task" | "taskAssignee" | "taskComment" | "taskAttachment" | "salaryComponent" | "salaryStructure" | "salaryStructureComponent" | "employeeSalary" | "employeeSalaryComponent" | "payrollRun" | "payrollItem" | "payrollLine" | "payrollLOP" | "payrollAdjustment" | "statutoryContribution" | "taxDeclaration" | "taxComputation" | "payrollTds" | "professionalTaxRule" | "payrollStatutoryRule" | "payslip" | "payrollOvertime" | "payrollPayment" | "assetCategory" | "assetLocation" | "assetVendor" | "asset" | "assetAssignment" | "assetMaintenance" | "assetRequest" | "assetDocument" | "clientIndustry" | "client" | "invoice" | "invoiceItem" | "payment" | "paymentAllocation" | "billingSequence" | "chatChannel" | "chatMessage" | "chatReadState";
        txIsolationLevel: TransactionIsolationLevel;
    };
    model: {
        Role: {
            payload: Prisma.$RolePayload<ExtArgs>;
            fields: Prisma.RoleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RoleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                findFirst: {
                    args: Prisma.RoleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                findMany: {
                    args: Prisma.RoleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>[];
                };
                create: {
                    args: Prisma.RoleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                createMany: {
                    args: Prisma.RoleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>[];
                };
                delete: {
                    args: Prisma.RoleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                update: {
                    args: Prisma.RoleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                deleteMany: {
                    args: Prisma.RoleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RoleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>[];
                };
                upsert: {
                    args: Prisma.RoleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePayload>;
                };
                aggregate: {
                    args: Prisma.RoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRole>;
                };
                groupBy: {
                    args: Prisma.RoleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RoleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RoleCountAggregateOutputType> | number;
                };
            };
        };
        Permission: {
            payload: Prisma.$PermissionPayload<ExtArgs>;
            fields: Prisma.PermissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PermissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PermissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                findFirst: {
                    args: Prisma.PermissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PermissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                findMany: {
                    args: Prisma.PermissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>[];
                };
                create: {
                    args: Prisma.PermissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                createMany: {
                    args: Prisma.PermissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PermissionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>[];
                };
                delete: {
                    args: Prisma.PermissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                update: {
                    args: Prisma.PermissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                deleteMany: {
                    args: Prisma.PermissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PermissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PermissionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>[];
                };
                upsert: {
                    args: Prisma.PermissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PermissionPayload>;
                };
                aggregate: {
                    args: Prisma.PermissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePermission>;
                };
                groupBy: {
                    args: Prisma.PermissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PermissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PermissionCountAggregateOutputType> | number;
                };
            };
        };
        User: {
            payload: Prisma.$UserPayload<ExtArgs>;
            fields: Prisma.UserFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findFirst: {
                    args: Prisma.UserFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                findMany: {
                    args: Prisma.UserFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                create: {
                    args: Prisma.UserCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                createMany: {
                    args: Prisma.UserCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                delete: {
                    args: Prisma.UserDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                update: {
                    args: Prisma.UserUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                deleteMany: {
                    args: Prisma.UserDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>[];
                };
                upsert: {
                    args: Prisma.UserUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserPayload>;
                };
                aggregate: {
                    args: Prisma.UserAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUser>;
                };
                groupBy: {
                    args: Prisma.UserGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserCountAggregateOutputType> | number;
                };
            };
        };
        UserRole: {
            payload: Prisma.$UserRolePayload<ExtArgs>;
            fields: Prisma.UserRoleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserRoleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserRoleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                findFirst: {
                    args: Prisma.UserRoleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserRoleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                findMany: {
                    args: Prisma.UserRoleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>[];
                };
                create: {
                    args: Prisma.UserRoleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                createMany: {
                    args: Prisma.UserRoleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserRoleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>[];
                };
                delete: {
                    args: Prisma.UserRoleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                update: {
                    args: Prisma.UserRoleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                deleteMany: {
                    args: Prisma.UserRoleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserRoleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserRoleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>[];
                };
                upsert: {
                    args: Prisma.UserRoleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserRolePayload>;
                };
                aggregate: {
                    args: Prisma.UserRoleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUserRole>;
                };
                groupBy: {
                    args: Prisma.UserRoleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserRoleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserRoleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserRoleCountAggregateOutputType> | number;
                };
            };
        };
        RolePermission: {
            payload: Prisma.$RolePermissionPayload<ExtArgs>;
            fields: Prisma.RolePermissionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.RolePermissionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.RolePermissionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                findFirst: {
                    args: Prisma.RolePermissionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.RolePermissionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                findMany: {
                    args: Prisma.RolePermissionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>[];
                };
                create: {
                    args: Prisma.RolePermissionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                createMany: {
                    args: Prisma.RolePermissionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.RolePermissionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>[];
                };
                delete: {
                    args: Prisma.RolePermissionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                update: {
                    args: Prisma.RolePermissionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                deleteMany: {
                    args: Prisma.RolePermissionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.RolePermissionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.RolePermissionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>[];
                };
                upsert: {
                    args: Prisma.RolePermissionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$RolePermissionPayload>;
                };
                aggregate: {
                    args: Prisma.RolePermissionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateRolePermission>;
                };
                groupBy: {
                    args: Prisma.RolePermissionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolePermissionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.RolePermissionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.RolePermissionCountAggregateOutputType> | number;
                };
            };
        };
        AuthSession: {
            payload: Prisma.$AuthSessionPayload<ExtArgs>;
            fields: Prisma.AuthSessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuthSessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuthSessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                findFirst: {
                    args: Prisma.AuthSessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuthSessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                findMany: {
                    args: Prisma.AuthSessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>[];
                };
                create: {
                    args: Prisma.AuthSessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                createMany: {
                    args: Prisma.AuthSessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AuthSessionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>[];
                };
                delete: {
                    args: Prisma.AuthSessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                update: {
                    args: Prisma.AuthSessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                deleteMany: {
                    args: Prisma.AuthSessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuthSessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AuthSessionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>[];
                };
                upsert: {
                    args: Prisma.AuthSessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuthSessionPayload>;
                };
                aggregate: {
                    args: Prisma.AuthSessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuthSession>;
                };
                groupBy: {
                    args: Prisma.AuthSessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuthSessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuthSessionCountAggregateOutputType> | number;
                };
            };
        };
        PasswordResetToken: {
            payload: Prisma.$PasswordResetTokenPayload<ExtArgs>;
            fields: Prisma.PasswordResetTokenFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PasswordResetTokenFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                findFirst: {
                    args: Prisma.PasswordResetTokenFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                findMany: {
                    args: Prisma.PasswordResetTokenFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[];
                };
                create: {
                    args: Prisma.PasswordResetTokenCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                createMany: {
                    args: Prisma.PasswordResetTokenCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[];
                };
                delete: {
                    args: Prisma.PasswordResetTokenDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                update: {
                    args: Prisma.PasswordResetTokenUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                deleteMany: {
                    args: Prisma.PasswordResetTokenDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PasswordResetTokenUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PasswordResetTokenUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[];
                };
                upsert: {
                    args: Prisma.PasswordResetTokenUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>;
                };
                aggregate: {
                    args: Prisma.PasswordResetTokenAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePasswordResetToken>;
                };
                groupBy: {
                    args: Prisma.PasswordResetTokenGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PasswordResetTokenGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PasswordResetTokenCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PasswordResetTokenCountAggregateOutputType> | number;
                };
            };
        };
        Department: {
            payload: Prisma.$DepartmentPayload<ExtArgs>;
            fields: Prisma.DepartmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DepartmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DepartmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                findFirst: {
                    args: Prisma.DepartmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DepartmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                findMany: {
                    args: Prisma.DepartmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>[];
                };
                create: {
                    args: Prisma.DepartmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                createMany: {
                    args: Prisma.DepartmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DepartmentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>[];
                };
                delete: {
                    args: Prisma.DepartmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                update: {
                    args: Prisma.DepartmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                deleteMany: {
                    args: Prisma.DepartmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DepartmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DepartmentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>[];
                };
                upsert: {
                    args: Prisma.DepartmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DepartmentPayload>;
                };
                aggregate: {
                    args: Prisma.DepartmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDepartment>;
                };
                groupBy: {
                    args: Prisma.DepartmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepartmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DepartmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DepartmentCountAggregateOutputType> | number;
                };
            };
        };
        Designation: {
            payload: Prisma.$DesignationPayload<ExtArgs>;
            fields: Prisma.DesignationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.DesignationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.DesignationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                findFirst: {
                    args: Prisma.DesignationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.DesignationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                findMany: {
                    args: Prisma.DesignationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>[];
                };
                create: {
                    args: Prisma.DesignationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                createMany: {
                    args: Prisma.DesignationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.DesignationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>[];
                };
                delete: {
                    args: Prisma.DesignationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                update: {
                    args: Prisma.DesignationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                deleteMany: {
                    args: Prisma.DesignationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.DesignationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.DesignationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>[];
                };
                upsert: {
                    args: Prisma.DesignationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$DesignationPayload>;
                };
                aggregate: {
                    args: Prisma.DesignationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateDesignation>;
                };
                groupBy: {
                    args: Prisma.DesignationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DesignationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.DesignationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.DesignationCountAggregateOutputType> | number;
                };
            };
        };
        Shift: {
            payload: Prisma.$ShiftPayload<ExtArgs>;
            fields: Prisma.ShiftFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ShiftFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ShiftFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                findFirst: {
                    args: Prisma.ShiftFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ShiftFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                findMany: {
                    args: Prisma.ShiftFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>[];
                };
                create: {
                    args: Prisma.ShiftCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                createMany: {
                    args: Prisma.ShiftCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ShiftCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>[];
                };
                delete: {
                    args: Prisma.ShiftDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                update: {
                    args: Prisma.ShiftUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                deleteMany: {
                    args: Prisma.ShiftDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ShiftUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ShiftUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>[];
                };
                upsert: {
                    args: Prisma.ShiftUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ShiftPayload>;
                };
                aggregate: {
                    args: Prisma.ShiftAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateShift>;
                };
                groupBy: {
                    args: Prisma.ShiftGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ShiftGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ShiftCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ShiftCountAggregateOutputType> | number;
                };
            };
        };
        Employee: {
            payload: Prisma.$EmployeePayload<ExtArgs>;
            fields: Prisma.EmployeeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                findFirst: {
                    args: Prisma.EmployeeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                findMany: {
                    args: Prisma.EmployeeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>[];
                };
                create: {
                    args: Prisma.EmployeeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                createMany: {
                    args: Prisma.EmployeeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>[];
                };
                delete: {
                    args: Prisma.EmployeeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                update: {
                    args: Prisma.EmployeeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>[];
                };
                upsert: {
                    args: Prisma.EmployeeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePayload>;
                };
                aggregate: {
                    args: Prisma.EmployeeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployee>;
                };
                groupBy: {
                    args: Prisma.EmployeeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeCountAggregateOutputType> | number;
                };
            };
        };
        Team: {
            payload: Prisma.$TeamPayload<ExtArgs>;
            fields: Prisma.TeamFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TeamFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TeamFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                findFirst: {
                    args: Prisma.TeamFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TeamFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                findMany: {
                    args: Prisma.TeamFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>[];
                };
                create: {
                    args: Prisma.TeamCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                createMany: {
                    args: Prisma.TeamCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TeamCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>[];
                };
                delete: {
                    args: Prisma.TeamDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                update: {
                    args: Prisma.TeamUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                deleteMany: {
                    args: Prisma.TeamDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TeamUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TeamUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>[];
                };
                upsert: {
                    args: Prisma.TeamUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamPayload>;
                };
                aggregate: {
                    args: Prisma.TeamAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTeam>;
                };
                groupBy: {
                    args: Prisma.TeamGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeamGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TeamCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeamCountAggregateOutputType> | number;
                };
            };
        };
        TeamMember: {
            payload: Prisma.$TeamMemberPayload<ExtArgs>;
            fields: Prisma.TeamMemberFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TeamMemberFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TeamMemberFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                findFirst: {
                    args: Prisma.TeamMemberFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TeamMemberFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                findMany: {
                    args: Prisma.TeamMemberFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>[];
                };
                create: {
                    args: Prisma.TeamMemberCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                createMany: {
                    args: Prisma.TeamMemberCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TeamMemberCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>[];
                };
                delete: {
                    args: Prisma.TeamMemberDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                update: {
                    args: Prisma.TeamMemberUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                deleteMany: {
                    args: Prisma.TeamMemberDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TeamMemberUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TeamMemberUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>[];
                };
                upsert: {
                    args: Prisma.TeamMemberUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TeamMemberPayload>;
                };
                aggregate: {
                    args: Prisma.TeamMemberAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTeamMember>;
                };
                groupBy: {
                    args: Prisma.TeamMemberGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeamMemberGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TeamMemberCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TeamMemberCountAggregateOutputType> | number;
                };
            };
        };
        EmployeePersonalInfo: {
            payload: Prisma.$EmployeePersonalInfoPayload<ExtArgs>;
            fields: Prisma.EmployeePersonalInfoFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeePersonalInfoFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeePersonalInfoFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                findFirst: {
                    args: Prisma.EmployeePersonalInfoFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeePersonalInfoFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                findMany: {
                    args: Prisma.EmployeePersonalInfoFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>[];
                };
                create: {
                    args: Prisma.EmployeePersonalInfoCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                createMany: {
                    args: Prisma.EmployeePersonalInfoCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeePersonalInfoCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>[];
                };
                delete: {
                    args: Prisma.EmployeePersonalInfoDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                update: {
                    args: Prisma.EmployeePersonalInfoUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeePersonalInfoDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeePersonalInfoUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeePersonalInfoUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>[];
                };
                upsert: {
                    args: Prisma.EmployeePersonalInfoUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeePersonalInfoPayload>;
                };
                aggregate: {
                    args: Prisma.EmployeePersonalInfoAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployeePersonalInfo>;
                };
                groupBy: {
                    args: Prisma.EmployeePersonalInfoGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeePersonalInfoGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeePersonalInfoCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeePersonalInfoCountAggregateOutputType> | number;
                };
            };
        };
        EmployeeEmergencyContact: {
            payload: Prisma.$EmployeeEmergencyContactPayload<ExtArgs>;
            fields: Prisma.EmployeeEmergencyContactFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeeEmergencyContactFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeeEmergencyContactFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                findFirst: {
                    args: Prisma.EmployeeEmergencyContactFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeeEmergencyContactFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                findMany: {
                    args: Prisma.EmployeeEmergencyContactFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>[];
                };
                create: {
                    args: Prisma.EmployeeEmergencyContactCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                createMany: {
                    args: Prisma.EmployeeEmergencyContactCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeeEmergencyContactCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>[];
                };
                delete: {
                    args: Prisma.EmployeeEmergencyContactDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                update: {
                    args: Prisma.EmployeeEmergencyContactUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeeEmergencyContactDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeeEmergencyContactUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeeEmergencyContactUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>[];
                };
                upsert: {
                    args: Prisma.EmployeeEmergencyContactUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeEmergencyContactPayload>;
                };
                aggregate: {
                    args: Prisma.EmployeeEmergencyContactAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployeeEmergencyContact>;
                };
                groupBy: {
                    args: Prisma.EmployeeEmergencyContactGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeEmergencyContactGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeeEmergencyContactCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeEmergencyContactCountAggregateOutputType> | number;
                };
            };
        };
        EmployeeDocument: {
            payload: Prisma.$EmployeeDocumentPayload<ExtArgs>;
            fields: Prisma.EmployeeDocumentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeeDocumentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeeDocumentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                findFirst: {
                    args: Prisma.EmployeeDocumentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeeDocumentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                findMany: {
                    args: Prisma.EmployeeDocumentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>[];
                };
                create: {
                    args: Prisma.EmployeeDocumentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                createMany: {
                    args: Prisma.EmployeeDocumentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeeDocumentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>[];
                };
                delete: {
                    args: Prisma.EmployeeDocumentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                update: {
                    args: Prisma.EmployeeDocumentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeeDocumentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeeDocumentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeeDocumentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>[];
                };
                upsert: {
                    args: Prisma.EmployeeDocumentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeDocumentPayload>;
                };
                aggregate: {
                    args: Prisma.EmployeeDocumentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployeeDocument>;
                };
                groupBy: {
                    args: Prisma.EmployeeDocumentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeDocumentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeeDocumentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeDocumentCountAggregateOutputType> | number;
                };
            };
        };
        Attendance: {
            payload: Prisma.$AttendancePayload<ExtArgs>;
            fields: Prisma.AttendanceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AttendanceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AttendanceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                findFirst: {
                    args: Prisma.AttendanceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AttendanceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                findMany: {
                    args: Prisma.AttendanceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>[];
                };
                create: {
                    args: Prisma.AttendanceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                createMany: {
                    args: Prisma.AttendanceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AttendanceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>[];
                };
                delete: {
                    args: Prisma.AttendanceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                update: {
                    args: Prisma.AttendanceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                deleteMany: {
                    args: Prisma.AttendanceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AttendanceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AttendanceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>[];
                };
                upsert: {
                    args: Prisma.AttendanceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AttendancePayload>;
                };
                aggregate: {
                    args: Prisma.AttendanceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAttendance>;
                };
                groupBy: {
                    args: Prisma.AttendanceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttendanceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AttendanceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AttendanceCountAggregateOutputType> | number;
                };
            };
        };
        WorkSession: {
            payload: Prisma.$WorkSessionPayload<ExtArgs>;
            fields: Prisma.WorkSessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.WorkSessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.WorkSessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                findFirst: {
                    args: Prisma.WorkSessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.WorkSessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                findMany: {
                    args: Prisma.WorkSessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>[];
                };
                create: {
                    args: Prisma.WorkSessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                createMany: {
                    args: Prisma.WorkSessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.WorkSessionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>[];
                };
                delete: {
                    args: Prisma.WorkSessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                update: {
                    args: Prisma.WorkSessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                deleteMany: {
                    args: Prisma.WorkSessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.WorkSessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.WorkSessionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>[];
                };
                upsert: {
                    args: Prisma.WorkSessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$WorkSessionPayload>;
                };
                aggregate: {
                    args: Prisma.WorkSessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateWorkSession>;
                };
                groupBy: {
                    args: Prisma.WorkSessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WorkSessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.WorkSessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.WorkSessionCountAggregateOutputType> | number;
                };
            };
        };
        Break: {
            payload: Prisma.$BreakPayload<ExtArgs>;
            fields: Prisma.BreakFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BreakFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BreakFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                findFirst: {
                    args: Prisma.BreakFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BreakFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                findMany: {
                    args: Prisma.BreakFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>[];
                };
                create: {
                    args: Prisma.BreakCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                createMany: {
                    args: Prisma.BreakCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BreakCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>[];
                };
                delete: {
                    args: Prisma.BreakDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                update: {
                    args: Prisma.BreakUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                deleteMany: {
                    args: Prisma.BreakDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BreakUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BreakUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>[];
                };
                upsert: {
                    args: Prisma.BreakUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BreakPayload>;
                };
                aggregate: {
                    args: Prisma.BreakAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBreak>;
                };
                groupBy: {
                    args: Prisma.BreakGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BreakGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BreakCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BreakCountAggregateOutputType> | number;
                };
            };
        };
        UserSession: {
            payload: Prisma.$UserSessionPayload<ExtArgs>;
            fields: Prisma.UserSessionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.UserSessionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.UserSessionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                findFirst: {
                    args: Prisma.UserSessionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.UserSessionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                findMany: {
                    args: Prisma.UserSessionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>[];
                };
                create: {
                    args: Prisma.UserSessionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                createMany: {
                    args: Prisma.UserSessionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.UserSessionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>[];
                };
                delete: {
                    args: Prisma.UserSessionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                update: {
                    args: Prisma.UserSessionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                deleteMany: {
                    args: Prisma.UserSessionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.UserSessionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.UserSessionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>[];
                };
                upsert: {
                    args: Prisma.UserSessionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$UserSessionPayload>;
                };
                aggregate: {
                    args: Prisma.UserSessionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateUserSession>;
                };
                groupBy: {
                    args: Prisma.UserSessionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserSessionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.UserSessionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.UserSessionCountAggregateOutputType> | number;
                };
            };
        };
        PageVisit: {
            payload: Prisma.$PageVisitPayload<ExtArgs>;
            fields: Prisma.PageVisitFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PageVisitFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PageVisitFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                findFirst: {
                    args: Prisma.PageVisitFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PageVisitFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                findMany: {
                    args: Prisma.PageVisitFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>[];
                };
                create: {
                    args: Prisma.PageVisitCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                createMany: {
                    args: Prisma.PageVisitCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PageVisitCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>[];
                };
                delete: {
                    args: Prisma.PageVisitDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                update: {
                    args: Prisma.PageVisitUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                deleteMany: {
                    args: Prisma.PageVisitDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PageVisitUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PageVisitUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>[];
                };
                upsert: {
                    args: Prisma.PageVisitUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PageVisitPayload>;
                };
                aggregate: {
                    args: Prisma.PageVisitAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePageVisit>;
                };
                groupBy: {
                    args: Prisma.PageVisitGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PageVisitGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PageVisitCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PageVisitCountAggregateOutputType> | number;
                };
            };
        };
        LeaveType: {
            payload: Prisma.$LeaveTypePayload<ExtArgs>;
            fields: Prisma.LeaveTypeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveTypeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveTypeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                findFirst: {
                    args: Prisma.LeaveTypeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveTypeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                findMany: {
                    args: Prisma.LeaveTypeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>[];
                };
                create: {
                    args: Prisma.LeaveTypeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                createMany: {
                    args: Prisma.LeaveTypeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveTypeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>[];
                };
                delete: {
                    args: Prisma.LeaveTypeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                update: {
                    args: Prisma.LeaveTypeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveTypeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveTypeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveTypeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>[];
                };
                upsert: {
                    args: Prisma.LeaveTypeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveTypePayload>;
                };
                aggregate: {
                    args: Prisma.LeaveTypeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveType>;
                };
                groupBy: {
                    args: Prisma.LeaveTypeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveTypeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveTypeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveTypeCountAggregateOutputType> | number;
                };
            };
        };
        LeaveBalance: {
            payload: Prisma.$LeaveBalancePayload<ExtArgs>;
            fields: Prisma.LeaveBalanceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveBalanceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveBalanceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                findFirst: {
                    args: Prisma.LeaveBalanceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveBalanceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                findMany: {
                    args: Prisma.LeaveBalanceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>[];
                };
                create: {
                    args: Prisma.LeaveBalanceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                createMany: {
                    args: Prisma.LeaveBalanceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveBalanceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>[];
                };
                delete: {
                    args: Prisma.LeaveBalanceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                update: {
                    args: Prisma.LeaveBalanceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveBalanceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveBalanceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveBalanceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>[];
                };
                upsert: {
                    args: Prisma.LeaveBalanceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveBalancePayload>;
                };
                aggregate: {
                    args: Prisma.LeaveBalanceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveBalance>;
                };
                groupBy: {
                    args: Prisma.LeaveBalanceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveBalanceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveBalanceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveBalanceCountAggregateOutputType> | number;
                };
            };
        };
        LeaveWorkflow: {
            payload: Prisma.$LeaveWorkflowPayload<ExtArgs>;
            fields: Prisma.LeaveWorkflowFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveWorkflowFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveWorkflowFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                findFirst: {
                    args: Prisma.LeaveWorkflowFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveWorkflowFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                findMany: {
                    args: Prisma.LeaveWorkflowFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>[];
                };
                create: {
                    args: Prisma.LeaveWorkflowCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                createMany: {
                    args: Prisma.LeaveWorkflowCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveWorkflowCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>[];
                };
                delete: {
                    args: Prisma.LeaveWorkflowDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                update: {
                    args: Prisma.LeaveWorkflowUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveWorkflowDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveWorkflowUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveWorkflowUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>[];
                };
                upsert: {
                    args: Prisma.LeaveWorkflowUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowPayload>;
                };
                aggregate: {
                    args: Prisma.LeaveWorkflowAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveWorkflow>;
                };
                groupBy: {
                    args: Prisma.LeaveWorkflowGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveWorkflowGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveWorkflowCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveWorkflowCountAggregateOutputType> | number;
                };
            };
        };
        LeaveWorkflowStep: {
            payload: Prisma.$LeaveWorkflowStepPayload<ExtArgs>;
            fields: Prisma.LeaveWorkflowStepFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveWorkflowStepFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveWorkflowStepFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                findFirst: {
                    args: Prisma.LeaveWorkflowStepFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveWorkflowStepFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                findMany: {
                    args: Prisma.LeaveWorkflowStepFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>[];
                };
                create: {
                    args: Prisma.LeaveWorkflowStepCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                createMany: {
                    args: Prisma.LeaveWorkflowStepCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveWorkflowStepCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>[];
                };
                delete: {
                    args: Prisma.LeaveWorkflowStepDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                update: {
                    args: Prisma.LeaveWorkflowStepUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveWorkflowStepDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveWorkflowStepUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveWorkflowStepUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>[];
                };
                upsert: {
                    args: Prisma.LeaveWorkflowStepUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveWorkflowStepPayload>;
                };
                aggregate: {
                    args: Prisma.LeaveWorkflowStepAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveWorkflowStep>;
                };
                groupBy: {
                    args: Prisma.LeaveWorkflowStepGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveWorkflowStepGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveWorkflowStepCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveWorkflowStepCountAggregateOutputType> | number;
                };
            };
        };
        LeaveRequest: {
            payload: Prisma.$LeaveRequestPayload<ExtArgs>;
            fields: Prisma.LeaveRequestFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveRequestFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveRequestFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                findFirst: {
                    args: Prisma.LeaveRequestFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveRequestFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                findMany: {
                    args: Prisma.LeaveRequestFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>[];
                };
                create: {
                    args: Prisma.LeaveRequestCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                createMany: {
                    args: Prisma.LeaveRequestCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveRequestCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>[];
                };
                delete: {
                    args: Prisma.LeaveRequestDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                update: {
                    args: Prisma.LeaveRequestUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveRequestDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveRequestUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveRequestUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>[];
                };
                upsert: {
                    args: Prisma.LeaveRequestUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveRequestPayload>;
                };
                aggregate: {
                    args: Prisma.LeaveRequestAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveRequest>;
                };
                groupBy: {
                    args: Prisma.LeaveRequestGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveRequestGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveRequestCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveRequestCountAggregateOutputType> | number;
                };
            };
        };
        LeaveApproval: {
            payload: Prisma.$LeaveApprovalPayload<ExtArgs>;
            fields: Prisma.LeaveApprovalFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.LeaveApprovalFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.LeaveApprovalFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                findFirst: {
                    args: Prisma.LeaveApprovalFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.LeaveApprovalFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                findMany: {
                    args: Prisma.LeaveApprovalFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>[];
                };
                create: {
                    args: Prisma.LeaveApprovalCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                createMany: {
                    args: Prisma.LeaveApprovalCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.LeaveApprovalCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>[];
                };
                delete: {
                    args: Prisma.LeaveApprovalDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                update: {
                    args: Prisma.LeaveApprovalUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                deleteMany: {
                    args: Prisma.LeaveApprovalDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.LeaveApprovalUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.LeaveApprovalUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>[];
                };
                upsert: {
                    args: Prisma.LeaveApprovalUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$LeaveApprovalPayload>;
                };
                aggregate: {
                    args: Prisma.LeaveApprovalAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateLeaveApproval>;
                };
                groupBy: {
                    args: Prisma.LeaveApprovalGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveApprovalGroupByOutputType>[];
                };
                count: {
                    args: Prisma.LeaveApprovalCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.LeaveApprovalCountAggregateOutputType> | number;
                };
            };
        };
        Holiday: {
            payload: Prisma.$HolidayPayload<ExtArgs>;
            fields: Prisma.HolidayFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.HolidayFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.HolidayFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                findFirst: {
                    args: Prisma.HolidayFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.HolidayFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                findMany: {
                    args: Prisma.HolidayFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>[];
                };
                create: {
                    args: Prisma.HolidayCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                createMany: {
                    args: Prisma.HolidayCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.HolidayCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>[];
                };
                delete: {
                    args: Prisma.HolidayDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                update: {
                    args: Prisma.HolidayUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                deleteMany: {
                    args: Prisma.HolidayDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.HolidayUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.HolidayUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>[];
                };
                upsert: {
                    args: Prisma.HolidayUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$HolidayPayload>;
                };
                aggregate: {
                    args: Prisma.HolidayAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateHoliday>;
                };
                groupBy: {
                    args: Prisma.HolidayGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.HolidayGroupByOutputType>[];
                };
                count: {
                    args: Prisma.HolidayCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.HolidayCountAggregateOutputType> | number;
                };
            };
        };
        Event: {
            payload: Prisma.$EventPayload<ExtArgs>;
            fields: Prisma.EventFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EventFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EventFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                findFirst: {
                    args: Prisma.EventFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EventFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                findMany: {
                    args: Prisma.EventFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>[];
                };
                create: {
                    args: Prisma.EventCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                createMany: {
                    args: Prisma.EventCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EventCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>[];
                };
                delete: {
                    args: Prisma.EventDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                update: {
                    args: Prisma.EventUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                deleteMany: {
                    args: Prisma.EventDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EventUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EventUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>[];
                };
                upsert: {
                    args: Prisma.EventUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventPayload>;
                };
                aggregate: {
                    args: Prisma.EventAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEvent>;
                };
                groupBy: {
                    args: Prisma.EventGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EventCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventCountAggregateOutputType> | number;
                };
            };
        };
        EventAttendee: {
            payload: Prisma.$EventAttendeePayload<ExtArgs>;
            fields: Prisma.EventAttendeeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EventAttendeeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EventAttendeeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                findFirst: {
                    args: Prisma.EventAttendeeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EventAttendeeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                findMany: {
                    args: Prisma.EventAttendeeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>[];
                };
                create: {
                    args: Prisma.EventAttendeeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                createMany: {
                    args: Prisma.EventAttendeeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EventAttendeeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>[];
                };
                delete: {
                    args: Prisma.EventAttendeeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                update: {
                    args: Prisma.EventAttendeeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                deleteMany: {
                    args: Prisma.EventAttendeeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EventAttendeeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EventAttendeeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>[];
                };
                upsert: {
                    args: Prisma.EventAttendeeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EventAttendeePayload>;
                };
                aggregate: {
                    args: Prisma.EventAttendeeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEventAttendee>;
                };
                groupBy: {
                    args: Prisma.EventAttendeeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventAttendeeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EventAttendeeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EventAttendeeCountAggregateOutputType> | number;
                };
            };
        };
        AuditLog: {
            payload: Prisma.$AuditLogPayload<ExtArgs>;
            fields: Prisma.AuditLogFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AuditLogFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AuditLogFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findFirst: {
                    args: Prisma.AuditLogFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AuditLogFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                findMany: {
                    args: Prisma.AuditLogFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>[];
                };
                create: {
                    args: Prisma.AuditLogCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                createMany: {
                    args: Prisma.AuditLogCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AuditLogCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>[];
                };
                delete: {
                    args: Prisma.AuditLogDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                update: {
                    args: Prisma.AuditLogUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                deleteMany: {
                    args: Prisma.AuditLogDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AuditLogUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AuditLogUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>[];
                };
                upsert: {
                    args: Prisma.AuditLogUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AuditLogPayload>;
                };
                aggregate: {
                    args: Prisma.AuditLogAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAuditLog>;
                };
                groupBy: {
                    args: Prisma.AuditLogGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AuditLogCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AuditLogCountAggregateOutputType> | number;
                };
            };
        };
        Project: {
            payload: Prisma.$ProjectPayload<ExtArgs>;
            fields: Prisma.ProjectFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProjectFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProjectFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                findFirst: {
                    args: Prisma.ProjectFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProjectFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                findMany: {
                    args: Prisma.ProjectFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                create: {
                    args: Prisma.ProjectCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                createMany: {
                    args: Prisma.ProjectCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProjectCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                delete: {
                    args: Prisma.ProjectDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                update: {
                    args: Prisma.ProjectUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                deleteMany: {
                    args: Prisma.ProjectDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProjectUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProjectUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>[];
                };
                upsert: {
                    args: Prisma.ProjectUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectPayload>;
                };
                aggregate: {
                    args: Prisma.ProjectAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProject>;
                };
                groupBy: {
                    args: Prisma.ProjectGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProjectCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectCountAggregateOutputType> | number;
                };
            };
        };
        ProjectMember: {
            payload: Prisma.$ProjectMemberPayload<ExtArgs>;
            fields: Prisma.ProjectMemberFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProjectMemberFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProjectMemberFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                findFirst: {
                    args: Prisma.ProjectMemberFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProjectMemberFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                findMany: {
                    args: Prisma.ProjectMemberFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>[];
                };
                create: {
                    args: Prisma.ProjectMemberCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                createMany: {
                    args: Prisma.ProjectMemberCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProjectMemberCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>[];
                };
                delete: {
                    args: Prisma.ProjectMemberDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                update: {
                    args: Prisma.ProjectMemberUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                deleteMany: {
                    args: Prisma.ProjectMemberDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProjectMemberUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProjectMemberUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>[];
                };
                upsert: {
                    args: Prisma.ProjectMemberUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectMemberPayload>;
                };
                aggregate: {
                    args: Prisma.ProjectMemberAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProjectMember>;
                };
                groupBy: {
                    args: Prisma.ProjectMemberGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectMemberGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProjectMemberCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectMemberCountAggregateOutputType> | number;
                };
            };
        };
        ProjectTarget: {
            payload: Prisma.$ProjectTargetPayload<ExtArgs>;
            fields: Prisma.ProjectTargetFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProjectTargetFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProjectTargetFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                findFirst: {
                    args: Prisma.ProjectTargetFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProjectTargetFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                findMany: {
                    args: Prisma.ProjectTargetFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>[];
                };
                create: {
                    args: Prisma.ProjectTargetCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                createMany: {
                    args: Prisma.ProjectTargetCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProjectTargetCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>[];
                };
                delete: {
                    args: Prisma.ProjectTargetDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                update: {
                    args: Prisma.ProjectTargetUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                deleteMany: {
                    args: Prisma.ProjectTargetDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProjectTargetUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProjectTargetUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>[];
                };
                upsert: {
                    args: Prisma.ProjectTargetUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProjectTargetPayload>;
                };
                aggregate: {
                    args: Prisma.ProjectTargetAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProjectTarget>;
                };
                groupBy: {
                    args: Prisma.ProjectTargetGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectTargetGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProjectTargetCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProjectTargetCountAggregateOutputType> | number;
                };
            };
        };
        Board: {
            payload: Prisma.$BoardPayload<ExtArgs>;
            fields: Prisma.BoardFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BoardFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BoardFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                findFirst: {
                    args: Prisma.BoardFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BoardFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                findMany: {
                    args: Prisma.BoardFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>[];
                };
                create: {
                    args: Prisma.BoardCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                createMany: {
                    args: Prisma.BoardCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BoardCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>[];
                };
                delete: {
                    args: Prisma.BoardDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                update: {
                    args: Prisma.BoardUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                deleteMany: {
                    args: Prisma.BoardDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BoardUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BoardUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>[];
                };
                upsert: {
                    args: Prisma.BoardUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardPayload>;
                };
                aggregate: {
                    args: Prisma.BoardAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBoard>;
                };
                groupBy: {
                    args: Prisma.BoardGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BoardGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BoardCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BoardCountAggregateOutputType> | number;
                };
            };
        };
        BoardGroup: {
            payload: Prisma.$BoardGroupPayload<ExtArgs>;
            fields: Prisma.BoardGroupFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BoardGroupFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BoardGroupFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                findFirst: {
                    args: Prisma.BoardGroupFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BoardGroupFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                findMany: {
                    args: Prisma.BoardGroupFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>[];
                };
                create: {
                    args: Prisma.BoardGroupCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                createMany: {
                    args: Prisma.BoardGroupCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BoardGroupCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>[];
                };
                delete: {
                    args: Prisma.BoardGroupDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                update: {
                    args: Prisma.BoardGroupUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                deleteMany: {
                    args: Prisma.BoardGroupDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BoardGroupUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BoardGroupUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>[];
                };
                upsert: {
                    args: Prisma.BoardGroupUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BoardGroupPayload>;
                };
                aggregate: {
                    args: Prisma.BoardGroupAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBoardGroup>;
                };
                groupBy: {
                    args: Prisma.BoardGroupGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BoardGroupGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BoardGroupCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BoardGroupCountAggregateOutputType> | number;
                };
            };
        };
        Task: {
            payload: Prisma.$TaskPayload<ExtArgs>;
            fields: Prisma.TaskFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaskFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaskFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                findFirst: {
                    args: Prisma.TaskFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaskFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                findMany: {
                    args: Prisma.TaskFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>[];
                };
                create: {
                    args: Prisma.TaskCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                createMany: {
                    args: Prisma.TaskCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaskCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>[];
                };
                delete: {
                    args: Prisma.TaskDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                update: {
                    args: Prisma.TaskUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                deleteMany: {
                    args: Prisma.TaskDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaskUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaskUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>[];
                };
                upsert: {
                    args: Prisma.TaskUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskPayload>;
                };
                aggregate: {
                    args: Prisma.TaskAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTask>;
                };
                groupBy: {
                    args: Prisma.TaskGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaskCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskCountAggregateOutputType> | number;
                };
            };
        };
        TaskAssignee: {
            payload: Prisma.$TaskAssigneePayload<ExtArgs>;
            fields: Prisma.TaskAssigneeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaskAssigneeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaskAssigneeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                findFirst: {
                    args: Prisma.TaskAssigneeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaskAssigneeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                findMany: {
                    args: Prisma.TaskAssigneeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>[];
                };
                create: {
                    args: Prisma.TaskAssigneeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                createMany: {
                    args: Prisma.TaskAssigneeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaskAssigneeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>[];
                };
                delete: {
                    args: Prisma.TaskAssigneeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                update: {
                    args: Prisma.TaskAssigneeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                deleteMany: {
                    args: Prisma.TaskAssigneeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaskAssigneeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaskAssigneeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>[];
                };
                upsert: {
                    args: Prisma.TaskAssigneeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAssigneePayload>;
                };
                aggregate: {
                    args: Prisma.TaskAssigneeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTaskAssignee>;
                };
                groupBy: {
                    args: Prisma.TaskAssigneeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskAssigneeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaskAssigneeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskAssigneeCountAggregateOutputType> | number;
                };
            };
        };
        TaskComment: {
            payload: Prisma.$TaskCommentPayload<ExtArgs>;
            fields: Prisma.TaskCommentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaskCommentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaskCommentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                findFirst: {
                    args: Prisma.TaskCommentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaskCommentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                findMany: {
                    args: Prisma.TaskCommentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>[];
                };
                create: {
                    args: Prisma.TaskCommentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                createMany: {
                    args: Prisma.TaskCommentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaskCommentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>[];
                };
                delete: {
                    args: Prisma.TaskCommentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                update: {
                    args: Prisma.TaskCommentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                deleteMany: {
                    args: Prisma.TaskCommentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaskCommentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaskCommentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>[];
                };
                upsert: {
                    args: Prisma.TaskCommentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskCommentPayload>;
                };
                aggregate: {
                    args: Prisma.TaskCommentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTaskComment>;
                };
                groupBy: {
                    args: Prisma.TaskCommentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskCommentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaskCommentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskCommentCountAggregateOutputType> | number;
                };
            };
        };
        TaskAttachment: {
            payload: Prisma.$TaskAttachmentPayload<ExtArgs>;
            fields: Prisma.TaskAttachmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaskAttachmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaskAttachmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                findFirst: {
                    args: Prisma.TaskAttachmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaskAttachmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                findMany: {
                    args: Prisma.TaskAttachmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>[];
                };
                create: {
                    args: Prisma.TaskAttachmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                createMany: {
                    args: Prisma.TaskAttachmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaskAttachmentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>[];
                };
                delete: {
                    args: Prisma.TaskAttachmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                update: {
                    args: Prisma.TaskAttachmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                deleteMany: {
                    args: Prisma.TaskAttachmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaskAttachmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaskAttachmentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>[];
                };
                upsert: {
                    args: Prisma.TaskAttachmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaskAttachmentPayload>;
                };
                aggregate: {
                    args: Prisma.TaskAttachmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTaskAttachment>;
                };
                groupBy: {
                    args: Prisma.TaskAttachmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskAttachmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaskAttachmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaskAttachmentCountAggregateOutputType> | number;
                };
            };
        };
        SalaryComponent: {
            payload: Prisma.$SalaryComponentPayload<ExtArgs>;
            fields: Prisma.SalaryComponentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SalaryComponentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SalaryComponentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                findFirst: {
                    args: Prisma.SalaryComponentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SalaryComponentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                findMany: {
                    args: Prisma.SalaryComponentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>[];
                };
                create: {
                    args: Prisma.SalaryComponentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                createMany: {
                    args: Prisma.SalaryComponentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SalaryComponentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>[];
                };
                delete: {
                    args: Prisma.SalaryComponentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                update: {
                    args: Prisma.SalaryComponentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                deleteMany: {
                    args: Prisma.SalaryComponentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SalaryComponentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SalaryComponentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>[];
                };
                upsert: {
                    args: Prisma.SalaryComponentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryComponentPayload>;
                };
                aggregate: {
                    args: Prisma.SalaryComponentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSalaryComponent>;
                };
                groupBy: {
                    args: Prisma.SalaryComponentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryComponentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SalaryComponentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryComponentCountAggregateOutputType> | number;
                };
            };
        };
        SalaryStructure: {
            payload: Prisma.$SalaryStructurePayload<ExtArgs>;
            fields: Prisma.SalaryStructureFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SalaryStructureFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SalaryStructureFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                findFirst: {
                    args: Prisma.SalaryStructureFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SalaryStructureFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                findMany: {
                    args: Prisma.SalaryStructureFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>[];
                };
                create: {
                    args: Prisma.SalaryStructureCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                createMany: {
                    args: Prisma.SalaryStructureCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SalaryStructureCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>[];
                };
                delete: {
                    args: Prisma.SalaryStructureDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                update: {
                    args: Prisma.SalaryStructureUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                deleteMany: {
                    args: Prisma.SalaryStructureDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SalaryStructureUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SalaryStructureUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>[];
                };
                upsert: {
                    args: Prisma.SalaryStructureUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructurePayload>;
                };
                aggregate: {
                    args: Prisma.SalaryStructureAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSalaryStructure>;
                };
                groupBy: {
                    args: Prisma.SalaryStructureGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryStructureGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SalaryStructureCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryStructureCountAggregateOutputType> | number;
                };
            };
        };
        SalaryStructureComponent: {
            payload: Prisma.$SalaryStructureComponentPayload<ExtArgs>;
            fields: Prisma.SalaryStructureComponentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.SalaryStructureComponentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.SalaryStructureComponentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                findFirst: {
                    args: Prisma.SalaryStructureComponentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.SalaryStructureComponentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                findMany: {
                    args: Prisma.SalaryStructureComponentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>[];
                };
                create: {
                    args: Prisma.SalaryStructureComponentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                createMany: {
                    args: Prisma.SalaryStructureComponentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.SalaryStructureComponentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>[];
                };
                delete: {
                    args: Prisma.SalaryStructureComponentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                update: {
                    args: Prisma.SalaryStructureComponentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                deleteMany: {
                    args: Prisma.SalaryStructureComponentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.SalaryStructureComponentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.SalaryStructureComponentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>[];
                };
                upsert: {
                    args: Prisma.SalaryStructureComponentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$SalaryStructureComponentPayload>;
                };
                aggregate: {
                    args: Prisma.SalaryStructureComponentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateSalaryStructureComponent>;
                };
                groupBy: {
                    args: Prisma.SalaryStructureComponentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryStructureComponentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.SalaryStructureComponentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.SalaryStructureComponentCountAggregateOutputType> | number;
                };
            };
        };
        EmployeeSalary: {
            payload: Prisma.$EmployeeSalaryPayload<ExtArgs>;
            fields: Prisma.EmployeeSalaryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeeSalaryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeeSalaryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                findFirst: {
                    args: Prisma.EmployeeSalaryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeeSalaryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                findMany: {
                    args: Prisma.EmployeeSalaryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>[];
                };
                create: {
                    args: Prisma.EmployeeSalaryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                createMany: {
                    args: Prisma.EmployeeSalaryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeeSalaryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>[];
                };
                delete: {
                    args: Prisma.EmployeeSalaryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                update: {
                    args: Prisma.EmployeeSalaryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeeSalaryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeeSalaryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeeSalaryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>[];
                };
                upsert: {
                    args: Prisma.EmployeeSalaryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryPayload>;
                };
                aggregate: {
                    args: Prisma.EmployeeSalaryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployeeSalary>;
                };
                groupBy: {
                    args: Prisma.EmployeeSalaryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeSalaryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeeSalaryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeSalaryCountAggregateOutputType> | number;
                };
            };
        };
        EmployeeSalaryComponent: {
            payload: Prisma.$EmployeeSalaryComponentPayload<ExtArgs>;
            fields: Prisma.EmployeeSalaryComponentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.EmployeeSalaryComponentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.EmployeeSalaryComponentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                findFirst: {
                    args: Prisma.EmployeeSalaryComponentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.EmployeeSalaryComponentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                findMany: {
                    args: Prisma.EmployeeSalaryComponentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>[];
                };
                create: {
                    args: Prisma.EmployeeSalaryComponentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                createMany: {
                    args: Prisma.EmployeeSalaryComponentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.EmployeeSalaryComponentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>[];
                };
                delete: {
                    args: Prisma.EmployeeSalaryComponentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                update: {
                    args: Prisma.EmployeeSalaryComponentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                deleteMany: {
                    args: Prisma.EmployeeSalaryComponentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.EmployeeSalaryComponentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.EmployeeSalaryComponentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>[];
                };
                upsert: {
                    args: Prisma.EmployeeSalaryComponentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$EmployeeSalaryComponentPayload>;
                };
                aggregate: {
                    args: Prisma.EmployeeSalaryComponentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateEmployeeSalaryComponent>;
                };
                groupBy: {
                    args: Prisma.EmployeeSalaryComponentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeSalaryComponentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.EmployeeSalaryComponentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.EmployeeSalaryComponentCountAggregateOutputType> | number;
                };
            };
        };
        PayrollRun: {
            payload: Prisma.$PayrollRunPayload<ExtArgs>;
            fields: Prisma.PayrollRunFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollRunFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollRunFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollRunFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollRunFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                findMany: {
                    args: Prisma.PayrollRunFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>[];
                };
                create: {
                    args: Prisma.PayrollRunCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                createMany: {
                    args: Prisma.PayrollRunCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollRunCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>[];
                };
                delete: {
                    args: Prisma.PayrollRunDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                update: {
                    args: Prisma.PayrollRunUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollRunDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollRunUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollRunUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollRunUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollRunPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollRunAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollRun>;
                };
                groupBy: {
                    args: Prisma.PayrollRunGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollRunGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollRunCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollRunCountAggregateOutputType> | number;
                };
            };
        };
        PayrollItem: {
            payload: Prisma.$PayrollItemPayload<ExtArgs>;
            fields: Prisma.PayrollItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                findMany: {
                    args: Prisma.PayrollItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>[];
                };
                create: {
                    args: Prisma.PayrollItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                createMany: {
                    args: Prisma.PayrollItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollItemCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>[];
                };
                delete: {
                    args: Prisma.PayrollItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                update: {
                    args: Prisma.PayrollItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollItemUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollItemPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollItem>;
                };
                groupBy: {
                    args: Prisma.PayrollItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollItemCountAggregateOutputType> | number;
                };
            };
        };
        PayrollLine: {
            payload: Prisma.$PayrollLinePayload<ExtArgs>;
            fields: Prisma.PayrollLineFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollLineFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollLineFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                findFirst: {
                    args: Prisma.PayrollLineFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollLineFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                findMany: {
                    args: Prisma.PayrollLineFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>[];
                };
                create: {
                    args: Prisma.PayrollLineCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                createMany: {
                    args: Prisma.PayrollLineCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollLineCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>[];
                };
                delete: {
                    args: Prisma.PayrollLineDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                update: {
                    args: Prisma.PayrollLineUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollLineDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollLineUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollLineUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>[];
                };
                upsert: {
                    args: Prisma.PayrollLineUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLinePayload>;
                };
                aggregate: {
                    args: Prisma.PayrollLineAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollLine>;
                };
                groupBy: {
                    args: Prisma.PayrollLineGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollLineGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollLineCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollLineCountAggregateOutputType> | number;
                };
            };
        };
        PayrollLOP: {
            payload: Prisma.$PayrollLOPPayload<ExtArgs>;
            fields: Prisma.PayrollLOPFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollLOPFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollLOPFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollLOPFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollLOPFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                findMany: {
                    args: Prisma.PayrollLOPFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>[];
                };
                create: {
                    args: Prisma.PayrollLOPCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                createMany: {
                    args: Prisma.PayrollLOPCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollLOPCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>[];
                };
                delete: {
                    args: Prisma.PayrollLOPDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                update: {
                    args: Prisma.PayrollLOPUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollLOPDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollLOPUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollLOPUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollLOPUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollLOPPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollLOPAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollLOP>;
                };
                groupBy: {
                    args: Prisma.PayrollLOPGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollLOPGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollLOPCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollLOPCountAggregateOutputType> | number;
                };
            };
        };
        PayrollAdjustment: {
            payload: Prisma.$PayrollAdjustmentPayload<ExtArgs>;
            fields: Prisma.PayrollAdjustmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollAdjustmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollAdjustmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollAdjustmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollAdjustmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                findMany: {
                    args: Prisma.PayrollAdjustmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>[];
                };
                create: {
                    args: Prisma.PayrollAdjustmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                createMany: {
                    args: Prisma.PayrollAdjustmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollAdjustmentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>[];
                };
                delete: {
                    args: Prisma.PayrollAdjustmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                update: {
                    args: Prisma.PayrollAdjustmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollAdjustmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollAdjustmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollAdjustmentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollAdjustmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollAdjustmentPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollAdjustmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollAdjustment>;
                };
                groupBy: {
                    args: Prisma.PayrollAdjustmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollAdjustmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollAdjustmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollAdjustmentCountAggregateOutputType> | number;
                };
            };
        };
        StatutoryContribution: {
            payload: Prisma.$StatutoryContributionPayload<ExtArgs>;
            fields: Prisma.StatutoryContributionFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.StatutoryContributionFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.StatutoryContributionFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                findFirst: {
                    args: Prisma.StatutoryContributionFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.StatutoryContributionFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                findMany: {
                    args: Prisma.StatutoryContributionFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>[];
                };
                create: {
                    args: Prisma.StatutoryContributionCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                createMany: {
                    args: Prisma.StatutoryContributionCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.StatutoryContributionCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>[];
                };
                delete: {
                    args: Prisma.StatutoryContributionDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                update: {
                    args: Prisma.StatutoryContributionUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                deleteMany: {
                    args: Prisma.StatutoryContributionDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.StatutoryContributionUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.StatutoryContributionUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>[];
                };
                upsert: {
                    args: Prisma.StatutoryContributionUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$StatutoryContributionPayload>;
                };
                aggregate: {
                    args: Prisma.StatutoryContributionAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateStatutoryContribution>;
                };
                groupBy: {
                    args: Prisma.StatutoryContributionGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StatutoryContributionGroupByOutputType>[];
                };
                count: {
                    args: Prisma.StatutoryContributionCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.StatutoryContributionCountAggregateOutputType> | number;
                };
            };
        };
        TaxDeclaration: {
            payload: Prisma.$TaxDeclarationPayload<ExtArgs>;
            fields: Prisma.TaxDeclarationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaxDeclarationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaxDeclarationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                findFirst: {
                    args: Prisma.TaxDeclarationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaxDeclarationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                findMany: {
                    args: Prisma.TaxDeclarationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>[];
                };
                create: {
                    args: Prisma.TaxDeclarationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                createMany: {
                    args: Prisma.TaxDeclarationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaxDeclarationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>[];
                };
                delete: {
                    args: Prisma.TaxDeclarationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                update: {
                    args: Prisma.TaxDeclarationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                deleteMany: {
                    args: Prisma.TaxDeclarationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaxDeclarationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaxDeclarationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>[];
                };
                upsert: {
                    args: Prisma.TaxDeclarationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxDeclarationPayload>;
                };
                aggregate: {
                    args: Prisma.TaxDeclarationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTaxDeclaration>;
                };
                groupBy: {
                    args: Prisma.TaxDeclarationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaxDeclarationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaxDeclarationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaxDeclarationCountAggregateOutputType> | number;
                };
            };
        };
        TaxComputation: {
            payload: Prisma.$TaxComputationPayload<ExtArgs>;
            fields: Prisma.TaxComputationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.TaxComputationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.TaxComputationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                findFirst: {
                    args: Prisma.TaxComputationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.TaxComputationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                findMany: {
                    args: Prisma.TaxComputationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>[];
                };
                create: {
                    args: Prisma.TaxComputationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                createMany: {
                    args: Prisma.TaxComputationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.TaxComputationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>[];
                };
                delete: {
                    args: Prisma.TaxComputationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                update: {
                    args: Prisma.TaxComputationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                deleteMany: {
                    args: Prisma.TaxComputationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.TaxComputationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.TaxComputationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>[];
                };
                upsert: {
                    args: Prisma.TaxComputationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$TaxComputationPayload>;
                };
                aggregate: {
                    args: Prisma.TaxComputationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateTaxComputation>;
                };
                groupBy: {
                    args: Prisma.TaxComputationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaxComputationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.TaxComputationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.TaxComputationCountAggregateOutputType> | number;
                };
            };
        };
        PayrollTds: {
            payload: Prisma.$PayrollTdsPayload<ExtArgs>;
            fields: Prisma.PayrollTdsFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollTdsFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollTdsFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollTdsFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollTdsFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                findMany: {
                    args: Prisma.PayrollTdsFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>[];
                };
                create: {
                    args: Prisma.PayrollTdsCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                createMany: {
                    args: Prisma.PayrollTdsCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollTdsCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>[];
                };
                delete: {
                    args: Prisma.PayrollTdsDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                update: {
                    args: Prisma.PayrollTdsUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollTdsDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollTdsUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollTdsUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollTdsUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollTdsPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollTdsAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollTds>;
                };
                groupBy: {
                    args: Prisma.PayrollTdsGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollTdsGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollTdsCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollTdsCountAggregateOutputType> | number;
                };
            };
        };
        ProfessionalTaxRule: {
            payload: Prisma.$ProfessionalTaxRulePayload<ExtArgs>;
            fields: Prisma.ProfessionalTaxRuleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ProfessionalTaxRuleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ProfessionalTaxRuleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                findFirst: {
                    args: Prisma.ProfessionalTaxRuleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ProfessionalTaxRuleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                findMany: {
                    args: Prisma.ProfessionalTaxRuleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>[];
                };
                create: {
                    args: Prisma.ProfessionalTaxRuleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                createMany: {
                    args: Prisma.ProfessionalTaxRuleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ProfessionalTaxRuleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>[];
                };
                delete: {
                    args: Prisma.ProfessionalTaxRuleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                update: {
                    args: Prisma.ProfessionalTaxRuleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                deleteMany: {
                    args: Prisma.ProfessionalTaxRuleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ProfessionalTaxRuleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ProfessionalTaxRuleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>[];
                };
                upsert: {
                    args: Prisma.ProfessionalTaxRuleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ProfessionalTaxRulePayload>;
                };
                aggregate: {
                    args: Prisma.ProfessionalTaxRuleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateProfessionalTaxRule>;
                };
                groupBy: {
                    args: Prisma.ProfessionalTaxRuleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfessionalTaxRuleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ProfessionalTaxRuleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ProfessionalTaxRuleCountAggregateOutputType> | number;
                };
            };
        };
        PayrollStatutoryRule: {
            payload: Prisma.$PayrollStatutoryRulePayload<ExtArgs>;
            fields: Prisma.PayrollStatutoryRuleFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollStatutoryRuleFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollStatutoryRuleFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                findFirst: {
                    args: Prisma.PayrollStatutoryRuleFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollStatutoryRuleFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                findMany: {
                    args: Prisma.PayrollStatutoryRuleFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>[];
                };
                create: {
                    args: Prisma.PayrollStatutoryRuleCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                createMany: {
                    args: Prisma.PayrollStatutoryRuleCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollStatutoryRuleCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>[];
                };
                delete: {
                    args: Prisma.PayrollStatutoryRuleDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                update: {
                    args: Prisma.PayrollStatutoryRuleUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollStatutoryRuleDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollStatutoryRuleUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollStatutoryRuleUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>[];
                };
                upsert: {
                    args: Prisma.PayrollStatutoryRuleUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollStatutoryRulePayload>;
                };
                aggregate: {
                    args: Prisma.PayrollStatutoryRuleAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollStatutoryRule>;
                };
                groupBy: {
                    args: Prisma.PayrollStatutoryRuleGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollStatutoryRuleGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollStatutoryRuleCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollStatutoryRuleCountAggregateOutputType> | number;
                };
            };
        };
        Payslip: {
            payload: Prisma.$PayslipPayload<ExtArgs>;
            fields: Prisma.PayslipFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayslipFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayslipFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                findFirst: {
                    args: Prisma.PayslipFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayslipFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                findMany: {
                    args: Prisma.PayslipFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>[];
                };
                create: {
                    args: Prisma.PayslipCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                createMany: {
                    args: Prisma.PayslipCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayslipCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>[];
                };
                delete: {
                    args: Prisma.PayslipDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                update: {
                    args: Prisma.PayslipUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                deleteMany: {
                    args: Prisma.PayslipDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayslipUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayslipUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>[];
                };
                upsert: {
                    args: Prisma.PayslipUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayslipPayload>;
                };
                aggregate: {
                    args: Prisma.PayslipAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayslip>;
                };
                groupBy: {
                    args: Prisma.PayslipGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayslipGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayslipCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayslipCountAggregateOutputType> | number;
                };
            };
        };
        PayrollOvertime: {
            payload: Prisma.$PayrollOvertimePayload<ExtArgs>;
            fields: Prisma.PayrollOvertimeFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollOvertimeFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollOvertimeFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                findFirst: {
                    args: Prisma.PayrollOvertimeFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollOvertimeFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                findMany: {
                    args: Prisma.PayrollOvertimeFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>[];
                };
                create: {
                    args: Prisma.PayrollOvertimeCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                createMany: {
                    args: Prisma.PayrollOvertimeCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollOvertimeCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>[];
                };
                delete: {
                    args: Prisma.PayrollOvertimeDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                update: {
                    args: Prisma.PayrollOvertimeUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollOvertimeDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollOvertimeUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollOvertimeUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>[];
                };
                upsert: {
                    args: Prisma.PayrollOvertimeUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollOvertimePayload>;
                };
                aggregate: {
                    args: Prisma.PayrollOvertimeAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollOvertime>;
                };
                groupBy: {
                    args: Prisma.PayrollOvertimeGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollOvertimeGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollOvertimeCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollOvertimeCountAggregateOutputType> | number;
                };
            };
        };
        PayrollPayment: {
            payload: Prisma.$PayrollPaymentPayload<ExtArgs>;
            fields: Prisma.PayrollPaymentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PayrollPaymentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PayrollPaymentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                findFirst: {
                    args: Prisma.PayrollPaymentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PayrollPaymentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                findMany: {
                    args: Prisma.PayrollPaymentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>[];
                };
                create: {
                    args: Prisma.PayrollPaymentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                createMany: {
                    args: Prisma.PayrollPaymentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PayrollPaymentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>[];
                };
                delete: {
                    args: Prisma.PayrollPaymentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                update: {
                    args: Prisma.PayrollPaymentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                deleteMany: {
                    args: Prisma.PayrollPaymentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PayrollPaymentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PayrollPaymentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>[];
                };
                upsert: {
                    args: Prisma.PayrollPaymentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PayrollPaymentPayload>;
                };
                aggregate: {
                    args: Prisma.PayrollPaymentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayrollPayment>;
                };
                groupBy: {
                    args: Prisma.PayrollPaymentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollPaymentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PayrollPaymentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PayrollPaymentCountAggregateOutputType> | number;
                };
            };
        };
        AssetCategory: {
            payload: Prisma.$AssetCategoryPayload<ExtArgs>;
            fields: Prisma.AssetCategoryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetCategoryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetCategoryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                findFirst: {
                    args: Prisma.AssetCategoryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetCategoryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                findMany: {
                    args: Prisma.AssetCategoryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>[];
                };
                create: {
                    args: Prisma.AssetCategoryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                createMany: {
                    args: Prisma.AssetCategoryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetCategoryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>[];
                };
                delete: {
                    args: Prisma.AssetCategoryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                update: {
                    args: Prisma.AssetCategoryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetCategoryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetCategoryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetCategoryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>[];
                };
                upsert: {
                    args: Prisma.AssetCategoryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetCategoryPayload>;
                };
                aggregate: {
                    args: Prisma.AssetCategoryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetCategory>;
                };
                groupBy: {
                    args: Prisma.AssetCategoryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetCategoryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetCategoryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetCategoryCountAggregateOutputType> | number;
                };
            };
        };
        AssetLocation: {
            payload: Prisma.$AssetLocationPayload<ExtArgs>;
            fields: Prisma.AssetLocationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetLocationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetLocationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                findFirst: {
                    args: Prisma.AssetLocationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetLocationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                findMany: {
                    args: Prisma.AssetLocationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>[];
                };
                create: {
                    args: Prisma.AssetLocationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                createMany: {
                    args: Prisma.AssetLocationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetLocationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>[];
                };
                delete: {
                    args: Prisma.AssetLocationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                update: {
                    args: Prisma.AssetLocationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetLocationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetLocationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetLocationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>[];
                };
                upsert: {
                    args: Prisma.AssetLocationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetLocationPayload>;
                };
                aggregate: {
                    args: Prisma.AssetLocationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetLocation>;
                };
                groupBy: {
                    args: Prisma.AssetLocationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetLocationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetLocationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetLocationCountAggregateOutputType> | number;
                };
            };
        };
        AssetVendor: {
            payload: Prisma.$AssetVendorPayload<ExtArgs>;
            fields: Prisma.AssetVendorFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetVendorFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetVendorFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                findFirst: {
                    args: Prisma.AssetVendorFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetVendorFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                findMany: {
                    args: Prisma.AssetVendorFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>[];
                };
                create: {
                    args: Prisma.AssetVendorCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                createMany: {
                    args: Prisma.AssetVendorCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetVendorCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>[];
                };
                delete: {
                    args: Prisma.AssetVendorDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                update: {
                    args: Prisma.AssetVendorUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetVendorDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetVendorUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetVendorUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>[];
                };
                upsert: {
                    args: Prisma.AssetVendorUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetVendorPayload>;
                };
                aggregate: {
                    args: Prisma.AssetVendorAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetVendor>;
                };
                groupBy: {
                    args: Prisma.AssetVendorGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetVendorGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetVendorCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetVendorCountAggregateOutputType> | number;
                };
            };
        };
        Asset: {
            payload: Prisma.$AssetPayload<ExtArgs>;
            fields: Prisma.AssetFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                findFirst: {
                    args: Prisma.AssetFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                findMany: {
                    args: Prisma.AssetFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>[];
                };
                create: {
                    args: Prisma.AssetCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                createMany: {
                    args: Prisma.AssetCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>[];
                };
                delete: {
                    args: Prisma.AssetDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                update: {
                    args: Prisma.AssetUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>[];
                };
                upsert: {
                    args: Prisma.AssetUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetPayload>;
                };
                aggregate: {
                    args: Prisma.AssetAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAsset>;
                };
                groupBy: {
                    args: Prisma.AssetGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetCountAggregateOutputType> | number;
                };
            };
        };
        AssetAssignment: {
            payload: Prisma.$AssetAssignmentPayload<ExtArgs>;
            fields: Prisma.AssetAssignmentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetAssignmentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetAssignmentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                findFirst: {
                    args: Prisma.AssetAssignmentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetAssignmentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                findMany: {
                    args: Prisma.AssetAssignmentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>[];
                };
                create: {
                    args: Prisma.AssetAssignmentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                createMany: {
                    args: Prisma.AssetAssignmentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetAssignmentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>[];
                };
                delete: {
                    args: Prisma.AssetAssignmentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                update: {
                    args: Prisma.AssetAssignmentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetAssignmentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetAssignmentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetAssignmentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>[];
                };
                upsert: {
                    args: Prisma.AssetAssignmentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetAssignmentPayload>;
                };
                aggregate: {
                    args: Prisma.AssetAssignmentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetAssignment>;
                };
                groupBy: {
                    args: Prisma.AssetAssignmentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetAssignmentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetAssignmentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetAssignmentCountAggregateOutputType> | number;
                };
            };
        };
        AssetMaintenance: {
            payload: Prisma.$AssetMaintenancePayload<ExtArgs>;
            fields: Prisma.AssetMaintenanceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetMaintenanceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetMaintenanceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                findFirst: {
                    args: Prisma.AssetMaintenanceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetMaintenanceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                findMany: {
                    args: Prisma.AssetMaintenanceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>[];
                };
                create: {
                    args: Prisma.AssetMaintenanceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                createMany: {
                    args: Prisma.AssetMaintenanceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetMaintenanceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>[];
                };
                delete: {
                    args: Prisma.AssetMaintenanceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                update: {
                    args: Prisma.AssetMaintenanceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                deleteMany: {
                    args: Prisma.AssetMaintenanceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetMaintenanceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetMaintenanceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>[];
                };
                upsert: {
                    args: Prisma.AssetMaintenanceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetMaintenancePayload>;
                };
                aggregate: {
                    args: Prisma.AssetMaintenanceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetMaintenance>;
                };
                groupBy: {
                    args: Prisma.AssetMaintenanceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetMaintenanceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetMaintenanceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetMaintenanceCountAggregateOutputType> | number;
                };
            };
        };
        AssetRequest: {
            payload: Prisma.$AssetRequestPayload<ExtArgs>;
            fields: Prisma.AssetRequestFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetRequestFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetRequestFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                findFirst: {
                    args: Prisma.AssetRequestFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetRequestFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                findMany: {
                    args: Prisma.AssetRequestFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>[];
                };
                create: {
                    args: Prisma.AssetRequestCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                createMany: {
                    args: Prisma.AssetRequestCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetRequestCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>[];
                };
                delete: {
                    args: Prisma.AssetRequestDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                update: {
                    args: Prisma.AssetRequestUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetRequestDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetRequestUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetRequestUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>[];
                };
                upsert: {
                    args: Prisma.AssetRequestUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetRequestPayload>;
                };
                aggregate: {
                    args: Prisma.AssetRequestAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetRequest>;
                };
                groupBy: {
                    args: Prisma.AssetRequestGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetRequestGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetRequestCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetRequestCountAggregateOutputType> | number;
                };
            };
        };
        AssetDocument: {
            payload: Prisma.$AssetDocumentPayload<ExtArgs>;
            fields: Prisma.AssetDocumentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.AssetDocumentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.AssetDocumentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                findFirst: {
                    args: Prisma.AssetDocumentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.AssetDocumentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                findMany: {
                    args: Prisma.AssetDocumentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>[];
                };
                create: {
                    args: Prisma.AssetDocumentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                createMany: {
                    args: Prisma.AssetDocumentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.AssetDocumentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>[];
                };
                delete: {
                    args: Prisma.AssetDocumentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                update: {
                    args: Prisma.AssetDocumentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                deleteMany: {
                    args: Prisma.AssetDocumentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.AssetDocumentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.AssetDocumentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>[];
                };
                upsert: {
                    args: Prisma.AssetDocumentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$AssetDocumentPayload>;
                };
                aggregate: {
                    args: Prisma.AssetDocumentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateAssetDocument>;
                };
                groupBy: {
                    args: Prisma.AssetDocumentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetDocumentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.AssetDocumentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AssetDocumentCountAggregateOutputType> | number;
                };
            };
        };
        ClientIndustry: {
            payload: Prisma.$ClientIndustryPayload<ExtArgs>;
            fields: Prisma.ClientIndustryFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ClientIndustryFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ClientIndustryFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                findFirst: {
                    args: Prisma.ClientIndustryFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ClientIndustryFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                findMany: {
                    args: Prisma.ClientIndustryFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>[];
                };
                create: {
                    args: Prisma.ClientIndustryCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                createMany: {
                    args: Prisma.ClientIndustryCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ClientIndustryCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>[];
                };
                delete: {
                    args: Prisma.ClientIndustryDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                update: {
                    args: Prisma.ClientIndustryUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                deleteMany: {
                    args: Prisma.ClientIndustryDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ClientIndustryUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ClientIndustryUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>[];
                };
                upsert: {
                    args: Prisma.ClientIndustryUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientIndustryPayload>;
                };
                aggregate: {
                    args: Prisma.ClientIndustryAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClientIndustry>;
                };
                groupBy: {
                    args: Prisma.ClientIndustryGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClientIndustryGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ClientIndustryCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClientIndustryCountAggregateOutputType> | number;
                };
            };
        };
        Client: {
            payload: Prisma.$ClientPayload<ExtArgs>;
            fields: Prisma.ClientFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ClientFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ClientFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                findFirst: {
                    args: Prisma.ClientFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ClientFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                findMany: {
                    args: Prisma.ClientFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>[];
                };
                create: {
                    args: Prisma.ClientCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                createMany: {
                    args: Prisma.ClientCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ClientCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>[];
                };
                delete: {
                    args: Prisma.ClientDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                update: {
                    args: Prisma.ClientUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                deleteMany: {
                    args: Prisma.ClientDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ClientUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ClientUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>[];
                };
                upsert: {
                    args: Prisma.ClientUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ClientPayload>;
                };
                aggregate: {
                    args: Prisma.ClientAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateClient>;
                };
                groupBy: {
                    args: Prisma.ClientGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClientGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ClientCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ClientCountAggregateOutputType> | number;
                };
            };
        };
        Invoice: {
            payload: Prisma.$InvoicePayload<ExtArgs>;
            fields: Prisma.InvoiceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InvoiceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InvoiceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                findFirst: {
                    args: Prisma.InvoiceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InvoiceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                findMany: {
                    args: Prisma.InvoiceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>[];
                };
                create: {
                    args: Prisma.InvoiceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                createMany: {
                    args: Prisma.InvoiceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.InvoiceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>[];
                };
                delete: {
                    args: Prisma.InvoiceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                update: {
                    args: Prisma.InvoiceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                deleteMany: {
                    args: Prisma.InvoiceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InvoiceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.InvoiceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>[];
                };
                upsert: {
                    args: Prisma.InvoiceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoicePayload>;
                };
                aggregate: {
                    args: Prisma.InvoiceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInvoice>;
                };
                groupBy: {
                    args: Prisma.InvoiceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InvoiceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceCountAggregateOutputType> | number;
                };
            };
        };
        InvoiceItem: {
            payload: Prisma.$InvoiceItemPayload<ExtArgs>;
            fields: Prisma.InvoiceItemFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.InvoiceItemFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.InvoiceItemFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                findFirst: {
                    args: Prisma.InvoiceItemFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.InvoiceItemFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                findMany: {
                    args: Prisma.InvoiceItemFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[];
                };
                create: {
                    args: Prisma.InvoiceItemCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                createMany: {
                    args: Prisma.InvoiceItemCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.InvoiceItemCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[];
                };
                delete: {
                    args: Prisma.InvoiceItemDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                update: {
                    args: Prisma.InvoiceItemUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                deleteMany: {
                    args: Prisma.InvoiceItemDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.InvoiceItemUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.InvoiceItemUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>[];
                };
                upsert: {
                    args: Prisma.InvoiceItemUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$InvoiceItemPayload>;
                };
                aggregate: {
                    args: Prisma.InvoiceItemAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateInvoiceItem>;
                };
                groupBy: {
                    args: Prisma.InvoiceItemGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceItemGroupByOutputType>[];
                };
                count: {
                    args: Prisma.InvoiceItemCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.InvoiceItemCountAggregateOutputType> | number;
                };
            };
        };
        Payment: {
            payload: Prisma.$PaymentPayload<ExtArgs>;
            fields: Prisma.PaymentFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                findMany: {
                    args: Prisma.PaymentFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>[];
                };
                create: {
                    args: Prisma.PaymentCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                createMany: {
                    args: Prisma.PaymentCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PaymentCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>[];
                };
                delete: {
                    args: Prisma.PaymentDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                update: {
                    args: Prisma.PaymentUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PaymentUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>[];
                };
                upsert: {
                    args: Prisma.PaymentUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePayment>;
                };
                groupBy: {
                    args: Prisma.PaymentGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentCountAggregateOutputType> | number;
                };
            };
        };
        PaymentAllocation: {
            payload: Prisma.$PaymentAllocationPayload<ExtArgs>;
            fields: Prisma.PaymentAllocationFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.PaymentAllocationFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.PaymentAllocationFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                findFirst: {
                    args: Prisma.PaymentAllocationFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.PaymentAllocationFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                findMany: {
                    args: Prisma.PaymentAllocationFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[];
                };
                create: {
                    args: Prisma.PaymentAllocationCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                createMany: {
                    args: Prisma.PaymentAllocationCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.PaymentAllocationCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[];
                };
                delete: {
                    args: Prisma.PaymentAllocationDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                update: {
                    args: Prisma.PaymentAllocationUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                deleteMany: {
                    args: Prisma.PaymentAllocationDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.PaymentAllocationUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.PaymentAllocationUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>[];
                };
                upsert: {
                    args: Prisma.PaymentAllocationUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$PaymentAllocationPayload>;
                };
                aggregate: {
                    args: Prisma.PaymentAllocationAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregatePaymentAllocation>;
                };
                groupBy: {
                    args: Prisma.PaymentAllocationGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentAllocationGroupByOutputType>[];
                };
                count: {
                    args: Prisma.PaymentAllocationCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.PaymentAllocationCountAggregateOutputType> | number;
                };
            };
        };
        BillingSequence: {
            payload: Prisma.$BillingSequencePayload<ExtArgs>;
            fields: Prisma.BillingSequenceFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.BillingSequenceFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.BillingSequenceFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                findFirst: {
                    args: Prisma.BillingSequenceFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.BillingSequenceFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                findMany: {
                    args: Prisma.BillingSequenceFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>[];
                };
                create: {
                    args: Prisma.BillingSequenceCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                createMany: {
                    args: Prisma.BillingSequenceCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.BillingSequenceCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>[];
                };
                delete: {
                    args: Prisma.BillingSequenceDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                update: {
                    args: Prisma.BillingSequenceUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                deleteMany: {
                    args: Prisma.BillingSequenceDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.BillingSequenceUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.BillingSequenceUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>[];
                };
                upsert: {
                    args: Prisma.BillingSequenceUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$BillingSequencePayload>;
                };
                aggregate: {
                    args: Prisma.BillingSequenceAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateBillingSequence>;
                };
                groupBy: {
                    args: Prisma.BillingSequenceGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BillingSequenceGroupByOutputType>[];
                };
                count: {
                    args: Prisma.BillingSequenceCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.BillingSequenceCountAggregateOutputType> | number;
                };
            };
        };
        ChatChannel: {
            payload: Prisma.$ChatChannelPayload<ExtArgs>;
            fields: Prisma.ChatChannelFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ChatChannelFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ChatChannelFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                findFirst: {
                    args: Prisma.ChatChannelFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ChatChannelFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                findMany: {
                    args: Prisma.ChatChannelFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>[];
                };
                create: {
                    args: Prisma.ChatChannelCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                createMany: {
                    args: Prisma.ChatChannelCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ChatChannelCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>[];
                };
                delete: {
                    args: Prisma.ChatChannelDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                update: {
                    args: Prisma.ChatChannelUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                deleteMany: {
                    args: Prisma.ChatChannelDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ChatChannelUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ChatChannelUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>[];
                };
                upsert: {
                    args: Prisma.ChatChannelUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatChannelPayload>;
                };
                aggregate: {
                    args: Prisma.ChatChannelAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChatChannel>;
                };
                groupBy: {
                    args: Prisma.ChatChannelGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatChannelGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ChatChannelCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatChannelCountAggregateOutputType> | number;
                };
            };
        };
        ChatMessage: {
            payload: Prisma.$ChatMessagePayload<ExtArgs>;
            fields: Prisma.ChatMessageFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ChatMessageFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ChatMessageFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                findFirst: {
                    args: Prisma.ChatMessageFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ChatMessageFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                findMany: {
                    args: Prisma.ChatMessageFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>[];
                };
                create: {
                    args: Prisma.ChatMessageCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                createMany: {
                    args: Prisma.ChatMessageCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ChatMessageCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>[];
                };
                delete: {
                    args: Prisma.ChatMessageDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                update: {
                    args: Prisma.ChatMessageUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                deleteMany: {
                    args: Prisma.ChatMessageDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ChatMessageUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ChatMessageUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>[];
                };
                upsert: {
                    args: Prisma.ChatMessageUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatMessagePayload>;
                };
                aggregate: {
                    args: Prisma.ChatMessageAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChatMessage>;
                };
                groupBy: {
                    args: Prisma.ChatMessageGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatMessageGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ChatMessageCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatMessageCountAggregateOutputType> | number;
                };
            };
        };
        ChatReadState: {
            payload: Prisma.$ChatReadStatePayload<ExtArgs>;
            fields: Prisma.ChatReadStateFieldRefs;
            operations: {
                findUnique: {
                    args: Prisma.ChatReadStateFindUniqueArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload> | null;
                };
                findUniqueOrThrow: {
                    args: Prisma.ChatReadStateFindUniqueOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                findFirst: {
                    args: Prisma.ChatReadStateFindFirstArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload> | null;
                };
                findFirstOrThrow: {
                    args: Prisma.ChatReadStateFindFirstOrThrowArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                findMany: {
                    args: Prisma.ChatReadStateFindManyArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>[];
                };
                create: {
                    args: Prisma.ChatReadStateCreateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                createMany: {
                    args: Prisma.ChatReadStateCreateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                createManyAndReturn: {
                    args: Prisma.ChatReadStateCreateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>[];
                };
                delete: {
                    args: Prisma.ChatReadStateDeleteArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                update: {
                    args: Prisma.ChatReadStateUpdateArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                deleteMany: {
                    args: Prisma.ChatReadStateDeleteManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateMany: {
                    args: Prisma.ChatReadStateUpdateManyArgs<ExtArgs>;
                    result: BatchPayload;
                };
                updateManyAndReturn: {
                    args: Prisma.ChatReadStateUpdateManyAndReturnArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>[];
                };
                upsert: {
                    args: Prisma.ChatReadStateUpsertArgs<ExtArgs>;
                    result: runtime.Types.Utils.PayloadToResult<Prisma.$ChatReadStatePayload>;
                };
                aggregate: {
                    args: Prisma.ChatReadStateAggregateArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.AggregateChatReadState>;
                };
                groupBy: {
                    args: Prisma.ChatReadStateGroupByArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatReadStateGroupByOutputType>[];
                };
                count: {
                    args: Prisma.ChatReadStateCountArgs<ExtArgs>;
                    result: runtime.Types.Utils.Optional<Prisma.ChatReadStateCountAggregateOutputType> | number;
                };
            };
        };
    };
} & {
    other: {
        payload: any;
        operations: {
            $executeRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $executeRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
            $queryRaw: {
                args: [query: TemplateStringsArray | Sql, ...values: any[]];
                result: any;
            };
            $queryRawUnsafe: {
                args: [query: string, ...values: any[]];
                result: any;
            };
        };
    };
};
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const RoleScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum];
export declare const PermissionScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly module: "module";
    readonly action: "action";
    readonly description: "description";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PermissionScalarFieldEnum = (typeof PermissionScalarFieldEnum)[keyof typeof PermissionScalarFieldEnum];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly fullName: "fullName";
    readonly isActive: "isActive";
    readonly isVerified: "isVerified";
    readonly lastLoginAt: "lastLoginAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const UserRoleScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly roleId: "roleId";
    readonly assignedBy: "assignedBy";
    readonly assignedAt: "assignedAt";
    readonly revokedAt: "revokedAt";
};
export type UserRoleScalarFieldEnum = (typeof UserRoleScalarFieldEnum)[keyof typeof UserRoleScalarFieldEnum];
export declare const RolePermissionScalarFieldEnum: {
    readonly id: "id";
    readonly roleId: "roleId";
    readonly permissionId: "permissionId";
    readonly createdAt: "createdAt";
};
export type RolePermissionScalarFieldEnum = (typeof RolePermissionScalarFieldEnum)[keyof typeof RolePermissionScalarFieldEnum];
export declare const AuthSessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly ipAddress: "ipAddress";
    readonly userAgent: "userAgent";
    readonly expiresAt: "expiresAt";
    readonly revokedAt: "revokedAt";
    readonly createdAt: "createdAt";
};
export type AuthSessionScalarFieldEnum = (typeof AuthSessionScalarFieldEnum)[keyof typeof AuthSessionScalarFieldEnum];
export declare const PasswordResetTokenScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly tokenHash: "tokenHash";
    readonly expiresAt: "expiresAt";
    readonly usedAt: "usedAt";
    readonly createdAt: "createdAt";
};
export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum];
export declare const DepartmentScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type DepartmentScalarFieldEnum = (typeof DepartmentScalarFieldEnum)[keyof typeof DepartmentScalarFieldEnum];
export declare const DesignationScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type DesignationScalarFieldEnum = (typeof DesignationScalarFieldEnum)[keyof typeof DesignationScalarFieldEnum];
export declare const ShiftScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly startTime: "startTime";
    readonly endTime: "endTime";
    readonly breakDurationMinutes: "breakDurationMinutes";
    readonly lateGraceMinutes: "lateGraceMinutes";
    readonly isOvernight: "isOvernight";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ShiftScalarFieldEnum = (typeof ShiftScalarFieldEnum)[keyof typeof ShiftScalarFieldEnum];
export declare const EmployeeScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly employeeCode: "employeeCode";
    readonly firstName: "firstName";
    readonly lastName: "lastName";
    readonly displayName: "displayName";
    readonly profilePhotoUrl: "profilePhotoUrl";
    readonly departmentId: "departmentId";
    readonly designationId: "designationId";
    readonly shiftId: "shiftId";
    readonly employmentType: "employmentType";
    readonly employmentStatus: "employmentStatus";
    readonly joiningDate: "joiningDate";
    readonly exitDate: "exitDate";
    readonly reportingManagerId: "reportingManagerId";
    readonly workLocation: "workLocation";
    readonly createdBy: "createdBy";
    readonly updatedBy: "updatedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeeScalarFieldEnum = (typeof EmployeeScalarFieldEnum)[keyof typeof EmployeeScalarFieldEnum];
export declare const TeamScalarFieldEnum: {
    readonly id: "id";
    readonly departmentId: "departmentId";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly teamLeaderId: "teamLeaderId";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TeamScalarFieldEnum = (typeof TeamScalarFieldEnum)[keyof typeof TeamScalarFieldEnum];
export declare const TeamMemberScalarFieldEnum: {
    readonly id: "id";
    readonly teamId: "teamId";
    readonly employeeId: "employeeId";
    readonly joinedAt: "joinedAt";
    readonly leftAt: "leftAt";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TeamMemberScalarFieldEnum = (typeof TeamMemberScalarFieldEnum)[keyof typeof TeamMemberScalarFieldEnum];
export declare const EmployeePersonalInfoScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly dateOfBirth: "dateOfBirth";
    readonly gender: "gender";
    readonly maritalStatus: "maritalStatus";
    readonly personalEmail: "personalEmail";
    readonly phone: "phone";
    readonly alternatePhone: "alternatePhone";
    readonly addressLine1: "addressLine1";
    readonly addressLine2: "addressLine2";
    readonly city: "city";
    readonly state: "state";
    readonly country: "country";
    readonly postalCode: "postalCode";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeePersonalInfoScalarFieldEnum = (typeof EmployeePersonalInfoScalarFieldEnum)[keyof typeof EmployeePersonalInfoScalarFieldEnum];
export declare const EmployeeEmergencyContactScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly name: "name";
    readonly relationship: "relationship";
    readonly phone: "phone";
    readonly alternatePhone: "alternatePhone";
    readonly address: "address";
    readonly isPrimary: "isPrimary";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeeEmergencyContactScalarFieldEnum = (typeof EmployeeEmergencyContactScalarFieldEnum)[keyof typeof EmployeeEmergencyContactScalarFieldEnum];
export declare const EmployeeDocumentScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly documentType: "documentType";
    readonly documentName: "documentName";
    readonly storagePath: "storagePath";
    readonly fileSize: "fileSize";
    readonly mimeType: "mimeType";
    readonly uploadedBy: "uploadedBy";
    readonly uploadedAt: "uploadedAt";
    readonly expiresAt: "expiresAt";
    readonly isVerified: "isVerified";
    readonly verifiedBy: "verifiedBy";
    readonly verifiedAt: "verifiedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeeDocumentScalarFieldEnum = (typeof EmployeeDocumentScalarFieldEnum)[keyof typeof EmployeeDocumentScalarFieldEnum];
export declare const AttendanceScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly attendanceDate: "attendanceDate";
    readonly checkInAt: "checkInAt";
    readonly checkOutAt: "checkOutAt";
    readonly status: "status";
    readonly lateMinutes: "lateMinutes";
    readonly totalWorkMinutes: "totalWorkMinutes";
    readonly totalBreakMinutes: "totalBreakMinutes";
    readonly source: "source";
    readonly correctionReason: "correctionReason";
    readonly correctedBy: "correctedBy";
    readonly correctedAt: "correctedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AttendanceScalarFieldEnum = (typeof AttendanceScalarFieldEnum)[keyof typeof AttendanceScalarFieldEnum];
export declare const WorkSessionScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly attendanceId: "attendanceId";
    readonly startedAt: "startedAt";
    readonly endedAt: "endedAt";
    readonly durationMinutes: "durationMinutes";
    readonly source: "source";
    readonly activeEmployeeId: "activeEmployeeId";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type WorkSessionScalarFieldEnum = (typeof WorkSessionScalarFieldEnum)[keyof typeof WorkSessionScalarFieldEnum];
export declare const BreakScalarFieldEnum: {
    readonly id: "id";
    readonly attendanceId: "attendanceId";
    readonly workSessionId: "workSessionId";
    readonly startedAt: "startedAt";
    readonly endedAt: "endedAt";
    readonly durationMinutes: "durationMinutes";
    readonly breakType: "breakType";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BreakScalarFieldEnum = (typeof BreakScalarFieldEnum)[keyof typeof BreakScalarFieldEnum];
export declare const UserSessionScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly startedAt: "startedAt";
    readonly lastActiveAt: "lastActiveAt";
    readonly endedAt: "endedAt";
    readonly currentPath: "currentPath";
    readonly status: "status";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type UserSessionScalarFieldEnum = (typeof UserSessionScalarFieldEnum)[keyof typeof UserSessionScalarFieldEnum];
export declare const PageVisitScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly sessionId: "sessionId";
    readonly url: "url";
    readonly pageName: "pageName";
    readonly visitedAt: "visitedAt";
    readonly leftAt: "leftAt";
    readonly durationSeconds: "durationSeconds";
    readonly createdAt: "createdAt";
};
export type PageVisitScalarFieldEnum = (typeof PageVisitScalarFieldEnum)[keyof typeof PageVisitScalarFieldEnum];
export declare const LeaveTypeScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly defaultDaysPerYear: "defaultDaysPerYear";
    readonly isPaid: "isPaid";
    readonly allowHalfDay: "allowHalfDay";
    readonly requiresAttachment: "requiresAttachment";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type LeaveTypeScalarFieldEnum = (typeof LeaveTypeScalarFieldEnum)[keyof typeof LeaveTypeScalarFieldEnum];
export declare const LeaveBalanceScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly leaveTypeId: "leaveTypeId";
    readonly year: "year";
    readonly allocatedDays: "allocatedDays";
    readonly carriedForwardDays: "carriedForwardDays";
    readonly usedDays: "usedDays";
    readonly pendingDays: "pendingDays";
    readonly remainingDays: "remainingDays";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type LeaveBalanceScalarFieldEnum = (typeof LeaveBalanceScalarFieldEnum)[keyof typeof LeaveBalanceScalarFieldEnum];
export declare const LeaveWorkflowScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly departmentId: "departmentId";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type LeaveWorkflowScalarFieldEnum = (typeof LeaveWorkflowScalarFieldEnum)[keyof typeof LeaveWorkflowScalarFieldEnum];
export declare const LeaveWorkflowStepScalarFieldEnum: {
    readonly id: "id";
    readonly workflowId: "workflowId";
    readonly approverRoleId: "approverRoleId";
    readonly stepOrder: "stepOrder";
    readonly isRequired: "isRequired";
    readonly createdAt: "createdAt";
};
export type LeaveWorkflowStepScalarFieldEnum = (typeof LeaveWorkflowStepScalarFieldEnum)[keyof typeof LeaveWorkflowStepScalarFieldEnum];
export declare const LeaveRequestScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly leaveTypeId: "leaveTypeId";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly durationDays: "durationDays";
    readonly isHalfDay: "isHalfDay";
    readonly halfDayType: "halfDayType";
    readonly reason: "reason";
    readonly attachmentId: "attachmentId";
    readonly status: "status";
    readonly workflowId: "workflowId";
    readonly currentApprovalLevel: "currentApprovalLevel";
    readonly appliedAt: "appliedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type LeaveRequestScalarFieldEnum = (typeof LeaveRequestScalarFieldEnum)[keyof typeof LeaveRequestScalarFieldEnum];
export declare const LeaveApprovalScalarFieldEnum: {
    readonly id: "id";
    readonly leaveRequestId: "leaveRequestId";
    readonly approverId: "approverId";
    readonly approvalLevel: "approvalLevel";
    readonly status: "status";
    readonly actionedAt: "actionedAt";
    readonly comments: "comments";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type LeaveApprovalScalarFieldEnum = (typeof LeaveApprovalScalarFieldEnum)[keyof typeof LeaveApprovalScalarFieldEnum];
export declare const HolidayScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly holidayDate: "holidayDate";
    readonly holidayType: "holidayType";
    readonly isOptional: "isOptional";
    readonly isActive: "isActive";
    readonly createdBy: "createdBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type HolidayScalarFieldEnum = (typeof HolidayScalarFieldEnum)[keyof typeof HolidayScalarFieldEnum];
export declare const EventScalarFieldEnum: {
    readonly id: "id";
    readonly title: "title";
    readonly description: "description";
    readonly startAt: "startAt";
    readonly endAt: "endAt";
    readonly location: "location";
    readonly isActive: "isActive";
    readonly createdBy: "createdBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EventScalarFieldEnum = (typeof EventScalarFieldEnum)[keyof typeof EventScalarFieldEnum];
export declare const EventAttendeeScalarFieldEnum: {
    readonly id: "id";
    readonly eventId: "eventId";
    readonly employeeId: "employeeId";
    readonly createdAt: "createdAt";
};
export type EventAttendeeScalarFieldEnum = (typeof EventAttendeeScalarFieldEnum)[keyof typeof EventAttendeeScalarFieldEnum];
export declare const AuditLogScalarFieldEnum: {
    readonly id: "id";
    readonly actorId: "actorId";
    readonly action: "action";
    readonly entityType: "entityType";
    readonly entityId: "entityId";
    readonly metadata: "metadata";
    readonly ipAddress: "ipAddress";
    readonly userAgent: "userAgent";
    readonly createdAt: "createdAt";
};
export type AuditLogScalarFieldEnum = (typeof AuditLogScalarFieldEnum)[keyof typeof AuditLogScalarFieldEnum];
export declare const ProjectScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly description: "description";
    readonly projectCode: "projectCode";
    readonly status: "status";
    readonly priority: "priority";
    readonly startDate: "startDate";
    readonly endDate: "endDate";
    readonly ownerId: "ownerId";
    readonly clientId: "clientId";
    readonly isArchived: "isArchived";
    readonly createdBy: "createdBy";
    readonly updatedBy: "updatedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectScalarFieldEnum = (typeof ProjectScalarFieldEnum)[keyof typeof ProjectScalarFieldEnum];
export declare const ProjectMemberScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly employeeId: "employeeId";
    readonly role: "role";
    readonly joinedAt: "joinedAt";
    readonly leftAt: "leftAt";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectMemberScalarFieldEnum = (typeof ProjectMemberScalarFieldEnum)[keyof typeof ProjectMemberScalarFieldEnum];
export declare const ProjectTargetScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly title: "title";
    readonly description: "description";
    readonly targetValue: "targetValue";
    readonly currentValue: "currentValue";
    readonly unit: "unit";
    readonly startDate: "startDate";
    readonly dueDate: "dueDate";
    readonly status: "status";
    readonly createdBy: "createdBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProjectTargetScalarFieldEnum = (typeof ProjectTargetScalarFieldEnum)[keyof typeof ProjectTargetScalarFieldEnum];
export declare const BoardScalarFieldEnum: {
    readonly id: "id";
    readonly projectId: "projectId";
    readonly name: "name";
    readonly description: "description";
    readonly boardType: "boardType";
    readonly position: "position";
    readonly isArchived: "isArchived";
    readonly createdBy: "createdBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BoardScalarFieldEnum = (typeof BoardScalarFieldEnum)[keyof typeof BoardScalarFieldEnum];
export declare const BoardGroupScalarFieldEnum: {
    readonly id: "id";
    readonly boardId: "boardId";
    readonly name: "name";
    readonly position: "position";
    readonly color: "color";
    readonly isDone: "isDone";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type BoardGroupScalarFieldEnum = (typeof BoardGroupScalarFieldEnum)[keyof typeof BoardGroupScalarFieldEnum];
export declare const TaskScalarFieldEnum: {
    readonly id: "id";
    readonly groupId: "groupId";
    readonly title: "title";
    readonly description: "description";
    readonly priority: "priority";
    readonly startDate: "startDate";
    readonly dueDate: "dueDate";
    readonly position: "position";
    readonly isArchived: "isArchived";
    readonly completedAt: "completedAt";
    readonly createdBy: "createdBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TaskScalarFieldEnum = (typeof TaskScalarFieldEnum)[keyof typeof TaskScalarFieldEnum];
export declare const TaskAssigneeScalarFieldEnum: {
    readonly id: "id";
    readonly taskId: "taskId";
    readonly employeeId: "employeeId";
    readonly assignedBy: "assignedBy";
    readonly assignedAt: "assignedAt";
};
export type TaskAssigneeScalarFieldEnum = (typeof TaskAssigneeScalarFieldEnum)[keyof typeof TaskAssigneeScalarFieldEnum];
export declare const TaskCommentScalarFieldEnum: {
    readonly id: "id";
    readonly taskId: "taskId";
    readonly authorId: "authorId";
    readonly content: "content";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TaskCommentScalarFieldEnum = (typeof TaskCommentScalarFieldEnum)[keyof typeof TaskCommentScalarFieldEnum];
export declare const TaskAttachmentScalarFieldEnum: {
    readonly id: "id";
    readonly taskId: "taskId";
    readonly uploadedBy: "uploadedBy";
    readonly fileName: "fileName";
    readonly storageKey: "storageKey";
    readonly mimeType: "mimeType";
    readonly fileSize: "fileSize";
    readonly createdAt: "createdAt";
};
export type TaskAttachmentScalarFieldEnum = (typeof TaskAttachmentScalarFieldEnum)[keyof typeof TaskAttachmentScalarFieldEnum];
export declare const SalaryComponentScalarFieldEnum: {
    readonly id: "id";
    readonly code: "code";
    readonly name: "name";
    readonly type: "type";
    readonly taxable: "taxable";
    readonly pfApplicable: "pfApplicable";
    readonly esiApplicable: "esiApplicable";
    readonly professionalTaxable: "professionalTaxable";
    readonly tdsApplicable: "tdsApplicable";
    readonly lopApplicable: "lopApplicable";
    readonly isRecurring: "isRecurring";
    readonly isActive: "isActive";
    readonly description: "description";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SalaryComponentScalarFieldEnum = (typeof SalaryComponentScalarFieldEnum)[keyof typeof SalaryComponentScalarFieldEnum];
export declare const SalaryStructureScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SalaryStructureScalarFieldEnum = (typeof SalaryStructureScalarFieldEnum)[keyof typeof SalaryStructureScalarFieldEnum];
export declare const SalaryStructureComponentScalarFieldEnum: {
    readonly id: "id";
    readonly salaryStructureId: "salaryStructureId";
    readonly componentId: "componentId";
    readonly calculation: "calculation";
    readonly baseComponentId: "baseComponentId";
    readonly fixedAmount: "fixedAmount";
    readonly percentage: "percentage";
    readonly displayOrder: "displayOrder";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type SalaryStructureComponentScalarFieldEnum = (typeof SalaryStructureComponentScalarFieldEnum)[keyof typeof SalaryStructureComponentScalarFieldEnum];
export declare const EmployeeSalaryScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly salaryStructureId: "salaryStructureId";
    readonly monthlyGross: "monthlyGross";
    readonly annualGross: "annualGross";
    readonly monthlyCtc: "monthlyCtc";
    readonly annualCtc: "annualCtc";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly reason: "reason";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeeSalaryScalarFieldEnum = (typeof EmployeeSalaryScalarFieldEnum)[keyof typeof EmployeeSalaryScalarFieldEnum];
export declare const EmployeeSalaryComponentScalarFieldEnum: {
    readonly id: "id";
    readonly employeeSalaryId: "employeeSalaryId";
    readonly componentId: "componentId";
    readonly calculation: "calculation";
    readonly baseComponentId: "baseComponentId";
    readonly fixedAmount: "fixedAmount";
    readonly percentage: "percentage";
    readonly displayOrder: "displayOrder";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type EmployeeSalaryComponentScalarFieldEnum = (typeof EmployeeSalaryComponentScalarFieldEnum)[keyof typeof EmployeeSalaryComponentScalarFieldEnum];
export declare const PayrollRunScalarFieldEnum: {
    readonly id: "id";
    readonly payrollMonth: "payrollMonth";
    readonly payrollYear: "payrollYear";
    readonly periodStart: "periodStart";
    readonly periodEnd: "periodEnd";
    readonly payDate: "payDate";
    readonly status: "status";
    readonly lopCalculationMethod: "lopCalculationMethod";
    readonly statutoryRuleVersion: "statutoryRuleVersion";
    readonly calculatedAt: "calculatedAt";
    readonly approvedAt: "approvedAt";
    readonly finalizedAt: "finalizedAt";
    readonly notes: "notes";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollRunScalarFieldEnum = (typeof PayrollRunScalarFieldEnum)[keyof typeof PayrollRunScalarFieldEnum];
export declare const PayrollItemScalarFieldEnum: {
    readonly id: "id";
    readonly payrollRunId: "payrollRunId";
    readonly employeeId: "employeeId";
    readonly status: "status";
    readonly monthlyGross: "monthlyGross";
    readonly monthlyCtc: "monthlyCtc";
    readonly calendarDays: "calendarDays";
    readonly workingDays: "workingDays";
    readonly paidDays: "paidDays";
    readonly presentDays: "presentDays";
    readonly absentDays: "absentDays";
    readonly paidLeaveDays: "paidLeaveDays";
    readonly unpaidLeaveDays: "unpaidLeaveDays";
    readonly halfDays: "halfDays";
    readonly lopDays: "lopDays";
    readonly lopBaseAmount: "lopBaseAmount";
    readonly lopDailyRate: "lopDailyRate";
    readonly lopAmount: "lopAmount";
    readonly grossEarnings: "grossEarnings";
    readonly totalEarnings: "totalEarnings";
    readonly totalDeductions: "totalDeductions";
    readonly totalEmployerContributions: "totalEmployerContributions";
    readonly netSalary: "netSalary";
    readonly employerCost: "employerCost";
    readonly pfWage: "pfWage";
    readonly esiWage: "esiWage";
    readonly taxableIncome: "taxableIncome";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollItemScalarFieldEnum = (typeof PayrollItemScalarFieldEnum)[keyof typeof PayrollItemScalarFieldEnum];
export declare const PayrollLineScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly componentId: "componentId";
    readonly type: "type";
    readonly quantity: "quantity";
    readonly rate: "rate";
    readonly baseAmount: "baseAmount";
    readonly amount: "amount";
    readonly calculationDescription: "calculationDescription";
    readonly displayOrder: "displayOrder";
    readonly createdAt: "createdAt";
};
export type PayrollLineScalarFieldEnum = (typeof PayrollLineScalarFieldEnum)[keyof typeof PayrollLineScalarFieldEnum];
export declare const PayrollLOPScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly date: "date";
    readonly days: "days";
    readonly source: "source";
    readonly attendanceId: "attendanceId";
    readonly leaveRequestId: "leaveRequestId";
    readonly reason: "reason";
    readonly baseAmount: "baseAmount";
    readonly dailyRate: "dailyRate";
    readonly amount: "amount";
    readonly createdAt: "createdAt";
};
export type PayrollLOPScalarFieldEnum = (typeof PayrollLOPScalarFieldEnum)[keyof typeof PayrollLOPScalarFieldEnum];
export declare const PayrollAdjustmentScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly type: "type";
    readonly name: "name";
    readonly amount: "amount";
    readonly isEarning: "isEarning";
    readonly taxable: "taxable";
    readonly status: "status";
    readonly reason: "reason";
    readonly approvedAt: "approvedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollAdjustmentScalarFieldEnum = (typeof PayrollAdjustmentScalarFieldEnum)[keyof typeof PayrollAdjustmentScalarFieldEnum];
export declare const StatutoryContributionScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly type: "type";
    readonly side: "side";
    readonly wageBase: "wageBase";
    readonly rate: "rate";
    readonly amount: "amount";
    readonly subType: "subType";
    readonly ruleVersion: "ruleVersion";
    readonly calculationDescription: "calculationDescription";
    readonly createdAt: "createdAt";
};
export type StatutoryContributionScalarFieldEnum = (typeof StatutoryContributionScalarFieldEnum)[keyof typeof StatutoryContributionScalarFieldEnum];
export declare const TaxDeclarationScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly financialYear: "financialYear";
    readonly taxRegime: "taxRegime";
    readonly status: "status";
    readonly rentPaid: "rentPaid";
    readonly homeLoanInterest: "homeLoanInterest";
    readonly investments: "investments";
    readonly insurancePremium: "insurancePremium";
    readonly medicalInsurance: "medicalInsurance";
    readonly otherDeductions: "otherDeductions";
    readonly otherExemptions: "otherExemptions";
    readonly notes: "notes";
    readonly submittedAt: "submittedAt";
    readonly verifiedAt: "verifiedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TaxDeclarationScalarFieldEnum = (typeof TaxDeclarationScalarFieldEnum)[keyof typeof TaxDeclarationScalarFieldEnum];
export declare const TaxComputationScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly taxDeclarationId: "taxDeclarationId";
    readonly financialYear: "financialYear";
    readonly regime: "regime";
    readonly annualGross: "annualGross";
    readonly exemptions: "exemptions";
    readonly deductions: "deductions";
    readonly taxableIncome: "taxableIncome";
    readonly taxBeforeRebate: "taxBeforeRebate";
    readonly rebate: "rebate";
    readonly surcharge: "surcharge";
    readonly cess: "cess";
    readonly totalTax: "totalTax";
    readonly taxAlreadyDeducted: "taxAlreadyDeducted";
    readonly remainingTax: "remainingTax";
    readonly monthlyTds: "monthlyTds";
    readonly status: "status";
    readonly ruleVersion: "ruleVersion";
    readonly calculatedAt: "calculatedAt";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type TaxComputationScalarFieldEnum = (typeof TaxComputationScalarFieldEnum)[keyof typeof TaxComputationScalarFieldEnum];
export declare const PayrollTdsScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly taxComputationId: "taxComputationId";
    readonly financialYear: "financialYear";
    readonly taxableIncomeYtd: "taxableIncomeYtd";
    readonly taxDeductedYtd: "taxDeductedYtd";
    readonly amount: "amount";
    readonly calculationDescription: "calculationDescription";
    readonly createdAt: "createdAt";
};
export type PayrollTdsScalarFieldEnum = (typeof PayrollTdsScalarFieldEnum)[keyof typeof PayrollTdsScalarFieldEnum];
export declare const ProfessionalTaxRuleScalarFieldEnum: {
    readonly id: "id";
    readonly stateCode: "stateCode";
    readonly authorityName: "authorityName";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly minimumSalary: "minimumSalary";
    readonly maximumSalary: "maximumSalary";
    readonly taxAmount: "taxAmount";
    readonly frequency: "frequency";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ProfessionalTaxRuleScalarFieldEnum = (typeof ProfessionalTaxRuleScalarFieldEnum)[keyof typeof ProfessionalTaxRuleScalarFieldEnum];
export declare const PayrollStatutoryRuleScalarFieldEnum: {
    readonly id: "id";
    readonly type: "type";
    readonly name: "name";
    readonly ruleVersion: "ruleVersion";
    readonly effectiveFrom: "effectiveFrom";
    readonly effectiveTo: "effectiveTo";
    readonly employeeRate: "employeeRate";
    readonly employerRate: "employerRate";
    readonly wageCeiling: "wageCeiling";
    readonly isActive: "isActive";
    readonly notes: "notes";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollStatutoryRuleScalarFieldEnum = (typeof PayrollStatutoryRuleScalarFieldEnum)[keyof typeof PayrollStatutoryRuleScalarFieldEnum];
export declare const PayslipScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly payslipNumber: "payslipNumber";
    readonly status: "status";
    readonly generatedAt: "generatedAt";
    readonly publishedAt: "publishedAt";
    readonly filePath: "filePath";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayslipScalarFieldEnum = (typeof PayslipScalarFieldEnum)[keyof typeof PayslipScalarFieldEnum];
export declare const PayrollOvertimeScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly payrollItemId: "payrollItemId";
    readonly overtimeDate: "overtimeDate";
    readonly hours: "hours";
    readonly ratePerHour: "ratePerHour";
    readonly amount: "amount";
    readonly isApproved: "isApproved";
    readonly reason: "reason";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollOvertimeScalarFieldEnum = (typeof PayrollOvertimeScalarFieldEnum)[keyof typeof PayrollOvertimeScalarFieldEnum];
export declare const PayrollPaymentScalarFieldEnum: {
    readonly id: "id";
    readonly payrollItemId: "payrollItemId";
    readonly amount: "amount";
    readonly method: "method";
    readonly status: "status";
    readonly bankAccountLast4: "bankAccountLast4";
    readonly transactionRef: "transactionRef";
    readonly paidAt: "paidAt";
    readonly failedAt: "failedAt";
    readonly failureReason: "failureReason";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PayrollPaymentScalarFieldEnum = (typeof PayrollPaymentScalarFieldEnum)[keyof typeof PayrollPaymentScalarFieldEnum];
export declare const AssetCategoryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly code: "code";
    readonly description: "description";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetCategoryScalarFieldEnum = (typeof AssetCategoryScalarFieldEnum)[keyof typeof AssetCategoryScalarFieldEnum];
export declare const AssetLocationScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly address: "address";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetLocationScalarFieldEnum = (typeof AssetLocationScalarFieldEnum)[keyof typeof AssetLocationScalarFieldEnum];
export declare const AssetVendorScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly contactEmail: "contactEmail";
    readonly contactPhone: "contactPhone";
    readonly address: "address";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetVendorScalarFieldEnum = (typeof AssetVendorScalarFieldEnum)[keyof typeof AssetVendorScalarFieldEnum];
export declare const AssetScalarFieldEnum: {
    readonly id: "id";
    readonly assetTag: "assetTag";
    readonly name: "name";
    readonly categoryId: "categoryId";
    readonly brand: "brand";
    readonly model: "model";
    readonly serialNumber: "serialNumber";
    readonly specification: "specification";
    readonly status: "status";
    readonly condition: "condition";
    readonly purchaseDate: "purchaseDate";
    readonly purchaseCost: "purchaseCost";
    readonly purchaseVendorId: "purchaseVendorId";
    readonly warrantyExpiresAt: "warrantyExpiresAt";
    readonly currentLocationId: "currentLocationId";
    readonly isArchived: "isArchived";
    readonly createdBy: "createdBy";
    readonly updatedBy: "updatedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetScalarFieldEnum = (typeof AssetScalarFieldEnum)[keyof typeof AssetScalarFieldEnum];
export declare const AssetAssignmentScalarFieldEnum: {
    readonly id: "id";
    readonly assetId: "assetId";
    readonly employeeId: "employeeId";
    readonly locationId: "locationId";
    readonly assignedDate: "assignedDate";
    readonly returnedDate: "returnedDate";
    readonly assignedBy: "assignedBy";
    readonly returnedBy: "returnedBy";
    readonly notes: "notes";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetAssignmentScalarFieldEnum = (typeof AssetAssignmentScalarFieldEnum)[keyof typeof AssetAssignmentScalarFieldEnum];
export declare const AssetMaintenanceScalarFieldEnum: {
    readonly id: "id";
    readonly assetId: "assetId";
    readonly originRequestId: "originRequestId";
    readonly reportedByEmployeeId: "reportedByEmployeeId";
    readonly issueDescription: "issueDescription";
    readonly status: "status";
    readonly vendorId: "vendorId";
    readonly serviceCost: "serviceCost";
    readonly reportedAt: "reportedAt";
    readonly resolvedAt: "resolvedAt";
    readonly resolutionNotes: "resolutionNotes";
    readonly loggedBy: "loggedBy";
    readonly resolvedBy: "resolvedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetMaintenanceScalarFieldEnum = (typeof AssetMaintenanceScalarFieldEnum)[keyof typeof AssetMaintenanceScalarFieldEnum];
export declare const AssetRequestScalarFieldEnum: {
    readonly id: "id";
    readonly employeeId: "employeeId";
    readonly requestType: "requestType";
    readonly assetId: "assetId";
    readonly categoryId: "categoryId";
    readonly reason: "reason";
    readonly urgency: "urgency";
    readonly status: "status";
    readonly requestedAt: "requestedAt";
    readonly reviewedBy: "reviewedBy";
    readonly reviewedAt: "reviewedAt";
    readonly reviewComments: "reviewComments";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type AssetRequestScalarFieldEnum = (typeof AssetRequestScalarFieldEnum)[keyof typeof AssetRequestScalarFieldEnum];
export declare const AssetDocumentScalarFieldEnum: {
    readonly id: "id";
    readonly assetId: "assetId";
    readonly documentType: "documentType";
    readonly documentName: "documentName";
    readonly storagePath: "storagePath";
    readonly fileSize: "fileSize";
    readonly mimeType: "mimeType";
    readonly uploadedBy: "uploadedBy";
    readonly uploadedAt: "uploadedAt";
    readonly createdAt: "createdAt";
};
export type AssetDocumentScalarFieldEnum = (typeof AssetDocumentScalarFieldEnum)[keyof typeof AssetDocumentScalarFieldEnum];
export declare const ClientIndustryScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly label: "label";
    readonly isActive: "isActive";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ClientIndustryScalarFieldEnum = (typeof ClientIndustryScalarFieldEnum)[keyof typeof ClientIndustryScalarFieldEnum];
export declare const ClientScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly contactPerson: "contactPerson";
    readonly contactRole: "contactRole";
    readonly email: "email";
    readonly phone: "phone";
    readonly website: "website";
    readonly gstin: "gstin";
    readonly industryId: "industryId";
    readonly status: "status";
    readonly billingAddressLine1: "billingAddressLine1";
    readonly billingAddressLine2: "billingAddressLine2";
    readonly billingCity: "billingCity";
    readonly billingState: "billingState";
    readonly billingCountry: "billingCountry";
    readonly billingPostalCode: "billingPostalCode";
    readonly notes: "notes";
    readonly createdBy: "createdBy";
    readonly updatedBy: "updatedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ClientScalarFieldEnum = (typeof ClientScalarFieldEnum)[keyof typeof ClientScalarFieldEnum];
export declare const InvoiceScalarFieldEnum: {
    readonly id: "id";
    readonly invoiceNo: "invoiceNo";
    readonly clientId: "clientId";
    readonly status: "status";
    readonly invoiceDate: "invoiceDate";
    readonly dueDate: "dueDate";
    readonly subtotal: "subtotal";
    readonly discountTotal: "discountTotal";
    readonly taxTotal: "taxTotal";
    readonly grandTotal: "grandTotal";
    readonly amountPaid: "amountPaid";
    readonly notes: "notes";
    readonly terms: "terms";
    readonly sentAt: "sentAt";
    readonly paidAt: "paidAt";
    readonly cancelledAt: "cancelledAt";
    readonly cancellationReason: "cancellationReason";
    readonly createdBy: "createdBy";
    readonly updatedBy: "updatedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type InvoiceScalarFieldEnum = (typeof InvoiceScalarFieldEnum)[keyof typeof InvoiceScalarFieldEnum];
export declare const InvoiceItemScalarFieldEnum: {
    readonly id: "id";
    readonly invoiceId: "invoiceId";
    readonly projectId: "projectId";
    readonly description: "description";
    readonly quantity: "quantity";
    readonly unitRate: "unitRate";
    readonly discount: "discount";
    readonly taxRate: "taxRate";
    readonly lineSubtotal: "lineSubtotal";
    readonly lineTax: "lineTax";
    readonly lineTotal: "lineTotal";
    readonly displayOrder: "displayOrder";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type InvoiceItemScalarFieldEnum = (typeof InvoiceItemScalarFieldEnum)[keyof typeof InvoiceItemScalarFieldEnum];
export declare const PaymentScalarFieldEnum: {
    readonly id: "id";
    readonly paymentNo: "paymentNo";
    readonly clientId: "clientId";
    readonly paymentDate: "paymentDate";
    readonly amount: "amount";
    readonly method: "method";
    readonly status: "status";
    readonly referenceNo: "referenceNo";
    readonly notes: "notes";
    readonly receivedBy: "receivedBy";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type PaymentScalarFieldEnum = (typeof PaymentScalarFieldEnum)[keyof typeof PaymentScalarFieldEnum];
export declare const PaymentAllocationScalarFieldEnum: {
    readonly id: "id";
    readonly paymentId: "paymentId";
    readonly invoiceId: "invoiceId";
    readonly amountApplied: "amountApplied";
    readonly createdAt: "createdAt";
};
export type PaymentAllocationScalarFieldEnum = (typeof PaymentAllocationScalarFieldEnum)[keyof typeof PaymentAllocationScalarFieldEnum];
export declare const BillingSequenceScalarFieldEnum: {
    readonly key: "key";
    readonly lastValue: "lastValue";
    readonly updatedAt: "updatedAt";
};
export type BillingSequenceScalarFieldEnum = (typeof BillingSequenceScalarFieldEnum)[keyof typeof BillingSequenceScalarFieldEnum];
export declare const ChatChannelScalarFieldEnum: {
    readonly id: "id";
    readonly type: "type";
    readonly projectId: "projectId";
    readonly name: "name";
    readonly createdAt: "createdAt";
    readonly updatedAt: "updatedAt";
};
export type ChatChannelScalarFieldEnum = (typeof ChatChannelScalarFieldEnum)[keyof typeof ChatChannelScalarFieldEnum];
export declare const ChatMessageScalarFieldEnum: {
    readonly id: "id";
    readonly channelId: "channelId";
    readonly authorId: "authorId";
    readonly body: "body";
    readonly editedAt: "editedAt";
    readonly deletedAt: "deletedAt";
    readonly deletedBy: "deletedBy";
    readonly createdAt: "createdAt";
};
export type ChatMessageScalarFieldEnum = (typeof ChatMessageScalarFieldEnum)[keyof typeof ChatMessageScalarFieldEnum];
export declare const ChatReadStateScalarFieldEnum: {
    readonly channelId: "channelId";
    readonly userId: "userId";
    readonly lastReadAt: "lastReadAt";
};
export type ChatReadStateScalarFieldEnum = (typeof ChatReadStateScalarFieldEnum)[keyof typeof ChatReadStateScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const NullableJsonNullValueInput: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
};
export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
export declare const JsonNullValueFilter: {
    readonly DbNull: runtime.DbNullClass;
    readonly JsonNull: runtime.JsonNullClass;
    readonly AnyNull: runtime.AnyNullClass;
};
export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter];
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>;
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>;
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>;
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>;
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>;
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>;
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>;
export type EnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType'>;
export type ListEnumEmploymentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentType[]'>;
export type EnumEmploymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentStatus'>;
export type ListEnumEmploymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'EmploymentStatus[]'>;
export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>;
export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>;
export type EnumAttendanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceStatus'>;
export type ListEnumAttendanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceStatus[]'>;
export type EnumAttendanceSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceSource'>;
export type ListEnumAttendanceSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AttendanceSource[]'>;
export type EnumUserSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserSessionStatus'>;
export type ListEnumUserSessionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserSessionStatus[]'>;
export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>;
export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>;
export type EnumHalfDayTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HalfDayType'>;
export type ListEnumHalfDayTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HalfDayType[]'>;
export type EnumLeaveStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LeaveStatus'>;
export type ListEnumLeaveStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LeaveStatus[]'>;
export type EnumHolidayTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HolidayType'>;
export type ListEnumHolidayTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'HolidayType[]'>;
export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>;
export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>;
export type EnumProjectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectStatus'>;
export type ListEnumProjectStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectStatus[]'>;
export type EnumPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Priority'>;
export type ListEnumPriorityFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Priority[]'>;
export type EnumProjectMemberRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectMemberRole'>;
export type ListEnumProjectMemberRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectMemberRole[]'>;
export type EnumProjectTargetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectTargetStatus'>;
export type ListEnumProjectTargetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ProjectTargetStatus[]'>;
export type EnumSalaryComponentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SalaryComponentType'>;
export type ListEnumSalaryComponentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SalaryComponentType[]'>;
export type EnumSalaryCalculationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SalaryCalculationType'>;
export type ListEnumSalaryCalculationTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SalaryCalculationType[]'>;
export type EnumPayrollRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollRunStatus'>;
export type ListEnumPayrollRunStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollRunStatus[]'>;
export type EnumLOPCalculationMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LOPCalculationMethod'>;
export type ListEnumLOPCalculationMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LOPCalculationMethod[]'>;
export type EnumPayrollItemStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollItemStatus'>;
export type ListEnumPayrollItemStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollItemStatus[]'>;
export type EnumPayrollLineTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollLineType'>;
export type ListEnumPayrollLineTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollLineType[]'>;
export type EnumLOPSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LOPSource'>;
export type ListEnumLOPSourceFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'LOPSource[]'>;
export type EnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollAdjustmentType'>;
export type ListEnumPayrollAdjustmentTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollAdjustmentType[]'>;
export type EnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollAdjustmentStatus'>;
export type ListEnumPayrollAdjustmentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollAdjustmentStatus[]'>;
export type EnumStatutoryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutoryType'>;
export type ListEnumStatutoryTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatutoryType[]'>;
export type EnumContributionSideFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContributionSide'>;
export type ListEnumContributionSideFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ContributionSide[]'>;
export type EnumTaxRegimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxRegime'>;
export type ListEnumTaxRegimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxRegime[]'>;
export type EnumTaxDeclarationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxDeclarationStatus'>;
export type ListEnumTaxDeclarationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxDeclarationStatus[]'>;
export type EnumTaxComputationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxComputationStatus'>;
export type ListEnumTaxComputationStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TaxComputationStatus[]'>;
export type EnumPayslipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayslipStatus'>;
export type ListEnumPayslipStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayslipStatus[]'>;
export type EnumPayrollPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollPaymentMethod'>;
export type ListEnumPayrollPaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollPaymentMethod[]'>;
export type EnumPayrollPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollPaymentStatus'>;
export type ListEnumPayrollPaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'PayrollPaymentStatus[]'>;
export type EnumAssetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetStatus'>;
export type ListEnumAssetStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetStatus[]'>;
export type EnumAssetConditionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetCondition'>;
export type ListEnumAssetConditionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetCondition[]'>;
export type EnumAssetMaintenanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetMaintenanceStatus'>;
export type ListEnumAssetMaintenanceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetMaintenanceStatus[]'>;
export type EnumAssetRequestTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetRequestType'>;
export type ListEnumAssetRequestTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetRequestType[]'>;
export type EnumAssetRequestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetRequestStatus'>;
export type ListEnumAssetRequestStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AssetRequestStatus[]'>;
export type EnumClientStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClientStatus'>;
export type ListEnumClientStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ClientStatus[]'>;
export type EnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus'>;
export type ListEnumInvoiceStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoiceStatus[]'>;
export type EnumInvoicePaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoicePaymentMethod'>;
export type ListEnumInvoicePaymentMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoicePaymentMethod[]'>;
export type EnumInvoicePaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoicePaymentStatus'>;
export type ListEnumInvoicePaymentStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'InvoicePaymentStatus[]'>;
export type EnumChatChannelTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatChannelType'>;
export type ListEnumChatChannelTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ChatChannelType[]'>;
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>;
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>;
export type BatchPayload = {
    count: number;
};
export declare const defineExtension: runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>;
export type DefaultPrismaClient = PrismaClient;
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal';
export interface PrismaClientBaseOptions {
    errorFormat?: ErrorFormat;
    log?: (LogLevel | LogDefinition)[];
    transactionOptions?: {
        maxWait?: number;
        timeout?: number;
        isolationLevel?: TransactionIsolationLevel;
    };
    omit?: GlobalOmitConfig;
    comments?: runtime.SqlCommenterPlugin[];
    queryPlanCacheMaxSize?: number;
}
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
    accelerateUrl: string;
    adapter?: never;
}
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
    adapter: runtime.SqlDriverAdapterFactory;
    accelerateUrl?: never;
}
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter;
export type GlobalOmitConfig = {
    role?: Prisma.RoleOmit;
    permission?: Prisma.PermissionOmit;
    user?: Prisma.UserOmit;
    userRole?: Prisma.UserRoleOmit;
    rolePermission?: Prisma.RolePermissionOmit;
    authSession?: Prisma.AuthSessionOmit;
    passwordResetToken?: Prisma.PasswordResetTokenOmit;
    department?: Prisma.DepartmentOmit;
    designation?: Prisma.DesignationOmit;
    shift?: Prisma.ShiftOmit;
    employee?: Prisma.EmployeeOmit;
    team?: Prisma.TeamOmit;
    teamMember?: Prisma.TeamMemberOmit;
    employeePersonalInfo?: Prisma.EmployeePersonalInfoOmit;
    employeeEmergencyContact?: Prisma.EmployeeEmergencyContactOmit;
    employeeDocument?: Prisma.EmployeeDocumentOmit;
    attendance?: Prisma.AttendanceOmit;
    workSession?: Prisma.WorkSessionOmit;
    break?: Prisma.BreakOmit;
    userSession?: Prisma.UserSessionOmit;
    pageVisit?: Prisma.PageVisitOmit;
    leaveType?: Prisma.LeaveTypeOmit;
    leaveBalance?: Prisma.LeaveBalanceOmit;
    leaveWorkflow?: Prisma.LeaveWorkflowOmit;
    leaveWorkflowStep?: Prisma.LeaveWorkflowStepOmit;
    leaveRequest?: Prisma.LeaveRequestOmit;
    leaveApproval?: Prisma.LeaveApprovalOmit;
    holiday?: Prisma.HolidayOmit;
    event?: Prisma.EventOmit;
    eventAttendee?: Prisma.EventAttendeeOmit;
    auditLog?: Prisma.AuditLogOmit;
    project?: Prisma.ProjectOmit;
    projectMember?: Prisma.ProjectMemberOmit;
    projectTarget?: Prisma.ProjectTargetOmit;
    board?: Prisma.BoardOmit;
    boardGroup?: Prisma.BoardGroupOmit;
    task?: Prisma.TaskOmit;
    taskAssignee?: Prisma.TaskAssigneeOmit;
    taskComment?: Prisma.TaskCommentOmit;
    taskAttachment?: Prisma.TaskAttachmentOmit;
    salaryComponent?: Prisma.SalaryComponentOmit;
    salaryStructure?: Prisma.SalaryStructureOmit;
    salaryStructureComponent?: Prisma.SalaryStructureComponentOmit;
    employeeSalary?: Prisma.EmployeeSalaryOmit;
    employeeSalaryComponent?: Prisma.EmployeeSalaryComponentOmit;
    payrollRun?: Prisma.PayrollRunOmit;
    payrollItem?: Prisma.PayrollItemOmit;
    payrollLine?: Prisma.PayrollLineOmit;
    payrollLOP?: Prisma.PayrollLOPOmit;
    payrollAdjustment?: Prisma.PayrollAdjustmentOmit;
    statutoryContribution?: Prisma.StatutoryContributionOmit;
    taxDeclaration?: Prisma.TaxDeclarationOmit;
    taxComputation?: Prisma.TaxComputationOmit;
    payrollTds?: Prisma.PayrollTdsOmit;
    professionalTaxRule?: Prisma.ProfessionalTaxRuleOmit;
    payrollStatutoryRule?: Prisma.PayrollStatutoryRuleOmit;
    payslip?: Prisma.PayslipOmit;
    payrollOvertime?: Prisma.PayrollOvertimeOmit;
    payrollPayment?: Prisma.PayrollPaymentOmit;
    assetCategory?: Prisma.AssetCategoryOmit;
    assetLocation?: Prisma.AssetLocationOmit;
    assetVendor?: Prisma.AssetVendorOmit;
    asset?: Prisma.AssetOmit;
    assetAssignment?: Prisma.AssetAssignmentOmit;
    assetMaintenance?: Prisma.AssetMaintenanceOmit;
    assetRequest?: Prisma.AssetRequestOmit;
    assetDocument?: Prisma.AssetDocumentOmit;
    clientIndustry?: Prisma.ClientIndustryOmit;
    client?: Prisma.ClientOmit;
    invoice?: Prisma.InvoiceOmit;
    invoiceItem?: Prisma.InvoiceItemOmit;
    payment?: Prisma.PaymentOmit;
    paymentAllocation?: Prisma.PaymentAllocationOmit;
    billingSequence?: Prisma.BillingSequenceOmit;
    chatChannel?: Prisma.ChatChannelOmit;
    chatMessage?: Prisma.ChatMessageOmit;
    chatReadState?: Prisma.ChatReadStateOmit;
};
export type LogLevel = 'info' | 'query' | 'warn' | 'error';
export type LogDefinition = {
    level: LogLevel;
    emit: 'stdout' | 'event';
};
export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;
export type GetLogType<T> = CheckIsLogLevel<T extends LogDefinition ? T['level'] : T>;
export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition> ? GetLogType<T[number]> : never;
export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
};
export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
};
export type PrismaAction = 'findUnique' | 'findUniqueOrThrow' | 'findMany' | 'findFirst' | 'findFirstOrThrow' | 'create' | 'createMany' | 'createManyAndReturn' | 'update' | 'updateMany' | 'updateManyAndReturn' | 'upsert' | 'delete' | 'deleteMany' | 'executeRaw' | 'queryRaw' | 'aggregate' | 'count' | 'runCommandRaw' | 'findRaw' | 'groupBy';
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>;
