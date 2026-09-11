import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EmployeeDocumentModel = runtime.Types.Result.DefaultSelection<Prisma.$EmployeeDocumentPayload>;
export type AggregateEmployeeDocument = {
    _count: EmployeeDocumentCountAggregateOutputType | null;
    _avg: EmployeeDocumentAvgAggregateOutputType | null;
    _sum: EmployeeDocumentSumAggregateOutputType | null;
    _min: EmployeeDocumentMinAggregateOutputType | null;
    _max: EmployeeDocumentMaxAggregateOutputType | null;
};
export type EmployeeDocumentAvgAggregateOutputType = {
    fileSize: number | null;
};
export type EmployeeDocumentSumAggregateOutputType = {
    fileSize: bigint | null;
};
export type EmployeeDocumentMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    documentType: string | null;
    documentName: string | null;
    storagePath: string | null;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string | null;
    uploadedAt: Date | null;
    expiresAt: Date | null;
    isVerified: boolean | null;
    verifiedBy: string | null;
    verifiedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeDocumentMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    documentType: string | null;
    documentName: string | null;
    storagePath: string | null;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string | null;
    uploadedAt: Date | null;
    expiresAt: Date | null;
    isVerified: boolean | null;
    verifiedBy: string | null;
    verifiedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type EmployeeDocumentCountAggregateOutputType = {
    id: number;
    employeeId: number;
    documentType: number;
    documentName: number;
    storagePath: number;
    fileSize: number;
    mimeType: number;
    uploadedBy: number;
    uploadedAt: number;
    expiresAt: number;
    isVerified: number;
    verifiedBy: number;
    verifiedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type EmployeeDocumentAvgAggregateInputType = {
    fileSize?: true;
};
export type EmployeeDocumentSumAggregateInputType = {
    fileSize?: true;
};
export type EmployeeDocumentMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    expiresAt?: true;
    isVerified?: true;
    verifiedBy?: true;
    verifiedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeDocumentMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    expiresAt?: true;
    isVerified?: true;
    verifiedBy?: true;
    verifiedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type EmployeeDocumentCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    documentType?: true;
    documentName?: true;
    storagePath?: true;
    fileSize?: true;
    mimeType?: true;
    uploadedBy?: true;
    uploadedAt?: true;
    expiresAt?: true;
    isVerified?: true;
    verifiedBy?: true;
    verifiedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type EmployeeDocumentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeDocumentWhereInput;
    orderBy?: Prisma.EmployeeDocumentOrderByWithRelationInput | Prisma.EmployeeDocumentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EmployeeDocumentCountAggregateInputType;
    _avg?: EmployeeDocumentAvgAggregateInputType;
    _sum?: EmployeeDocumentSumAggregateInputType;
    _min?: EmployeeDocumentMinAggregateInputType;
    _max?: EmployeeDocumentMaxAggregateInputType;
};
export type GetEmployeeDocumentAggregateType<T extends EmployeeDocumentAggregateArgs> = {
    [P in keyof T & keyof AggregateEmployeeDocument]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEmployeeDocument[P]> : Prisma.GetScalarType<T[P], AggregateEmployeeDocument[P]>;
};
export type EmployeeDocumentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeDocumentWhereInput;
    orderBy?: Prisma.EmployeeDocumentOrderByWithAggregationInput | Prisma.EmployeeDocumentOrderByWithAggregationInput[];
    by: Prisma.EmployeeDocumentScalarFieldEnum[] | Prisma.EmployeeDocumentScalarFieldEnum;
    having?: Prisma.EmployeeDocumentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EmployeeDocumentCountAggregateInputType | true;
    _avg?: EmployeeDocumentAvgAggregateInputType;
    _sum?: EmployeeDocumentSumAggregateInputType;
    _min?: EmployeeDocumentMinAggregateInputType;
    _max?: EmployeeDocumentMaxAggregateInputType;
};
export type EmployeeDocumentGroupByOutputType = {
    id: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize: bigint | null;
    mimeType: string | null;
    uploadedBy: string;
    uploadedAt: Date;
    expiresAt: Date | null;
    isVerified: boolean;
    verifiedBy: string | null;
    verifiedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: EmployeeDocumentCountAggregateOutputType | null;
    _avg: EmployeeDocumentAvgAggregateOutputType | null;
    _sum: EmployeeDocumentSumAggregateOutputType | null;
    _min: EmployeeDocumentMinAggregateOutputType | null;
    _max: EmployeeDocumentMaxAggregateOutputType | null;
};
export type GetEmployeeDocumentGroupByPayload<T extends EmployeeDocumentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EmployeeDocumentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EmployeeDocumentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EmployeeDocumentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EmployeeDocumentGroupByOutputType[P]>;
}>>;
export type EmployeeDocumentWhereInput = {
    AND?: Prisma.EmployeeDocumentWhereInput | Prisma.EmployeeDocumentWhereInput[];
    OR?: Prisma.EmployeeDocumentWhereInput[];
    NOT?: Prisma.EmployeeDocumentWhereInput | Prisma.EmployeeDocumentWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    documentType?: Prisma.StringFilter<"EmployeeDocument"> | string;
    documentName?: Prisma.StringFilter<"EmployeeDocument"> | string;
    storagePath?: Prisma.StringFilter<"EmployeeDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"EmployeeDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"EmployeeDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    expiresAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    isVerified?: Prisma.BoolFilter<"EmployeeDocument"> | boolean;
    verifiedBy?: Prisma.UuidNullableFilter<"EmployeeDocument"> | string | null;
    verifiedAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    uploadedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    verifiedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
};
export type EmployeeDocumentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrderInput | Prisma.SortOrder;
    mimeType?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verifiedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    uploadedByUser?: Prisma.UserOrderByWithRelationInput;
    verifiedByUser?: Prisma.UserOrderByWithRelationInput;
    leaveRequests?: Prisma.LeaveRequestOrderByRelationAggregateInput;
};
export type EmployeeDocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.EmployeeDocumentWhereInput | Prisma.EmployeeDocumentWhereInput[];
    OR?: Prisma.EmployeeDocumentWhereInput[];
    NOT?: Prisma.EmployeeDocumentWhereInput | Prisma.EmployeeDocumentWhereInput[];
    employeeId?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    documentType?: Prisma.StringFilter<"EmployeeDocument"> | string;
    documentName?: Prisma.StringFilter<"EmployeeDocument"> | string;
    storagePath?: Prisma.StringFilter<"EmployeeDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"EmployeeDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"EmployeeDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    expiresAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    isVerified?: Prisma.BoolFilter<"EmployeeDocument"> | boolean;
    verifiedBy?: Prisma.UuidNullableFilter<"EmployeeDocument"> | string | null;
    verifiedAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    uploadedByUser?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    verifiedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
}, "id">;
export type EmployeeDocumentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrderInput | Prisma.SortOrder;
    mimeType?: Prisma.SortOrderInput | Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verifiedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.EmployeeDocumentCountOrderByAggregateInput;
    _avg?: Prisma.EmployeeDocumentAvgOrderByAggregateInput;
    _max?: Prisma.EmployeeDocumentMaxOrderByAggregateInput;
    _min?: Prisma.EmployeeDocumentMinOrderByAggregateInput;
    _sum?: Prisma.EmployeeDocumentSumOrderByAggregateInput;
};
export type EmployeeDocumentScalarWhereWithAggregatesInput = {
    AND?: Prisma.EmployeeDocumentScalarWhereWithAggregatesInput | Prisma.EmployeeDocumentScalarWhereWithAggregatesInput[];
    OR?: Prisma.EmployeeDocumentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EmployeeDocumentScalarWhereWithAggregatesInput | Prisma.EmployeeDocumentScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EmployeeDocument"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"EmployeeDocument"> | string;
    documentType?: Prisma.StringWithAggregatesFilter<"EmployeeDocument"> | string;
    documentName?: Prisma.StringWithAggregatesFilter<"EmployeeDocument"> | string;
    storagePath?: Prisma.StringWithAggregatesFilter<"EmployeeDocument"> | string;
    fileSize?: Prisma.BigIntNullableWithAggregatesFilter<"EmployeeDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableWithAggregatesFilter<"EmployeeDocument"> | string | null;
    uploadedBy?: Prisma.UuidWithAggregatesFilter<"EmployeeDocument"> | string;
    uploadedAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeDocument"> | Date | string;
    expiresAt?: Prisma.DateTimeNullableWithAggregatesFilter<"EmployeeDocument"> | Date | string | null;
    isVerified?: Prisma.BoolWithAggregatesFilter<"EmployeeDocument"> | boolean;
    verifiedBy?: Prisma.UuidNullableWithAggregatesFilter<"EmployeeDocument"> | string | null;
    verifiedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"EmployeeDocument"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeDocument"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"EmployeeDocument"> | Date | string;
};
export type EmployeeDocumentCreateInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutDocumentsInput;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedDocumentsInput;
    verifiedByUser?: Prisma.UserCreateNestedOneWithoutVerifiedDocumentsInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutDocumentsNestedInput;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedDocumentsNestedInput;
    verifiedByUser?: Prisma.UserUpdateOneWithoutVerifiedDocumentsNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentCreateManyInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeDocumentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentListRelationFilter = {
    every?: Prisma.EmployeeDocumentWhereInput;
    some?: Prisma.EmployeeDocumentWhereInput;
    none?: Prisma.EmployeeDocumentWhereInput;
};
export type EmployeeDocumentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EmployeeDocumentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verifiedBy?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeDocumentAvgOrderByAggregateInput = {
    fileSize?: Prisma.SortOrder;
};
export type EmployeeDocumentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verifiedBy?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeDocumentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    documentName?: Prisma.SortOrder;
    storagePath?: Prisma.SortOrder;
    fileSize?: Prisma.SortOrder;
    mimeType?: Prisma.SortOrder;
    uploadedBy?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    expiresAt?: Prisma.SortOrder;
    isVerified?: Prisma.SortOrder;
    verifiedBy?: Prisma.SortOrder;
    verifiedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type EmployeeDocumentSumOrderByAggregateInput = {
    fileSize?: Prisma.SortOrder;
};
export type EmployeeDocumentNullableScalarRelationFilter = {
    is?: Prisma.EmployeeDocumentWhereInput | null;
    isNot?: Prisma.EmployeeDocumentWhereInput | null;
};
export type EmployeeDocumentCreateNestedManyWithoutUploadedByUserInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyUploadedByUserInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentCreateNestedManyWithoutVerifiedByUserInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput> | Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyVerifiedByUserInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentUncheckedCreateNestedManyWithoutUploadedByUserInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyUploadedByUserInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentUncheckedCreateNestedManyWithoutVerifiedByUserInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput> | Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyVerifiedByUserInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentUpdateManyWithoutUploadedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyUploadedByUserInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutUploadedByUserInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type EmployeeDocumentUpdateManyWithoutVerifiedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput> | Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutVerifiedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyVerifiedByUserInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutVerifiedByUserInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutVerifiedByUserInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type EmployeeDocumentUncheckedUpdateManyWithoutUploadedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput> | Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyUploadedByUserInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutUploadedByUserInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutUploadedByUserInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type EmployeeDocumentUncheckedUpdateManyWithoutVerifiedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput> | Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput | Prisma.EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutVerifiedByUserInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyVerifiedByUserInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutVerifiedByUserInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutVerifiedByUserInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutVerifiedByUserInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type EmployeeDocumentCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeDocumentCreateWithoutEmployeeInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeDocumentCreateWithoutEmployeeInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
};
export type EmployeeDocumentUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeDocumentCreateWithoutEmployeeInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type EmployeeDocumentUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput> | Prisma.EmployeeDocumentCreateWithoutEmployeeInput[] | Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput | Prisma.EmployeeDocumentCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeDocumentUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EmployeeDocumentCreateManyEmployeeInputEnvelope;
    set?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    disconnect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    delete?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    connect?: Prisma.EmployeeDocumentWhereUniqueInput | Prisma.EmployeeDocumentWhereUniqueInput[];
    update?: Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EmployeeDocumentUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EmployeeDocumentUpdateManyWithWhereWithoutEmployeeInput | Prisma.EmployeeDocumentUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
};
export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null;
    increment?: bigint | number;
    decrement?: bigint | number;
    multiply?: bigint | number;
    divide?: bigint | number;
};
export type EmployeeDocumentCreateNestedOneWithoutLeaveRequestsInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutLeaveRequestsInput;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput;
};
export type EmployeeDocumentUpdateOneWithoutLeaveRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.EmployeeDocumentCreateOrConnectWithoutLeaveRequestsInput;
    upsert?: Prisma.EmployeeDocumentUpsertWithoutLeaveRequestsInput;
    disconnect?: Prisma.EmployeeDocumentWhereInput | boolean;
    delete?: Prisma.EmployeeDocumentWhereInput | boolean;
    connect?: Prisma.EmployeeDocumentWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EmployeeDocumentUpdateToOneWithWhereWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUpdateWithoutLeaveRequestsInput>, Prisma.EmployeeDocumentUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type EmployeeDocumentCreateWithoutUploadedByUserInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutDocumentsInput;
    verifiedByUser?: Prisma.UserCreateNestedOneWithoutVerifiedDocumentsInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentCreateOrConnectWithoutUploadedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput>;
};
export type EmployeeDocumentCreateManyUploadedByUserInputEnvelope = {
    data: Prisma.EmployeeDocumentCreateManyUploadedByUserInput | Prisma.EmployeeDocumentCreateManyUploadedByUserInput[];
    skipDuplicates?: boolean;
};
export type EmployeeDocumentCreateWithoutVerifiedByUserInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutDocumentsInput;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedDocumentsInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentCreateOrConnectWithoutVerifiedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput>;
};
export type EmployeeDocumentCreateManyVerifiedByUserInputEnvelope = {
    data: Prisma.EmployeeDocumentCreateManyVerifiedByUserInput | Prisma.EmployeeDocumentCreateManyVerifiedByUserInput[];
    skipDuplicates?: boolean;
};
export type EmployeeDocumentUpsertWithWhereUniqueWithoutUploadedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutUploadedByUserInput>;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutUploadedByUserInput>;
};
export type EmployeeDocumentUpdateWithWhereUniqueWithoutUploadedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutUploadedByUserInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutUploadedByUserInput>;
};
export type EmployeeDocumentUpdateManyWithWhereWithoutUploadedByUserInput = {
    where: Prisma.EmployeeDocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateManyMutationInput, Prisma.EmployeeDocumentUncheckedUpdateManyWithoutUploadedByUserInput>;
};
export type EmployeeDocumentScalarWhereInput = {
    AND?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
    OR?: Prisma.EmployeeDocumentScalarWhereInput[];
    NOT?: Prisma.EmployeeDocumentScalarWhereInput | Prisma.EmployeeDocumentScalarWhereInput[];
    id?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    employeeId?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    documentType?: Prisma.StringFilter<"EmployeeDocument"> | string;
    documentName?: Prisma.StringFilter<"EmployeeDocument"> | string;
    storagePath?: Prisma.StringFilter<"EmployeeDocument"> | string;
    fileSize?: Prisma.BigIntNullableFilter<"EmployeeDocument"> | bigint | number | null;
    mimeType?: Prisma.StringNullableFilter<"EmployeeDocument"> | string | null;
    uploadedBy?: Prisma.UuidFilter<"EmployeeDocument"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    expiresAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    isVerified?: Prisma.BoolFilter<"EmployeeDocument"> | boolean;
    verifiedBy?: Prisma.UuidNullableFilter<"EmployeeDocument"> | string | null;
    verifiedAt?: Prisma.DateTimeNullableFilter<"EmployeeDocument"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"EmployeeDocument"> | Date | string;
};
export type EmployeeDocumentUpsertWithWhereUniqueWithoutVerifiedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutVerifiedByUserInput>;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedCreateWithoutVerifiedByUserInput>;
};
export type EmployeeDocumentUpdateWithWhereUniqueWithoutVerifiedByUserInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutVerifiedByUserInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutVerifiedByUserInput>;
};
export type EmployeeDocumentUpdateManyWithWhereWithoutVerifiedByUserInput = {
    where: Prisma.EmployeeDocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateManyMutationInput, Prisma.EmployeeDocumentUncheckedUpdateManyWithoutVerifiedByUserInput>;
};
export type EmployeeDocumentCreateWithoutEmployeeInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedDocumentsInput;
    verifiedByUser?: Prisma.UserCreateNestedOneWithoutVerifiedDocumentsInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutAttachmentInput;
};
export type EmployeeDocumentCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeDocumentCreateManyEmployeeInputEnvelope = {
    data: Prisma.EmployeeDocumentCreateManyEmployeeInput | Prisma.EmployeeDocumentCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type EmployeeDocumentUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedCreateWithoutEmployeeInput>;
};
export type EmployeeDocumentUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutEmployeeInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutEmployeeInput>;
};
export type EmployeeDocumentUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.EmployeeDocumentScalarWhereInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateManyMutationInput, Prisma.EmployeeDocumentUncheckedUpdateManyWithoutEmployeeInput>;
};
export type EmployeeDocumentCreateWithoutLeaveRequestsInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutDocumentsInput;
    uploadedByUser: Prisma.UserCreateNestedOneWithoutUploadedDocumentsInput;
    verifiedByUser?: Prisma.UserCreateNestedOneWithoutVerifiedDocumentsInput;
};
export type EmployeeDocumentUncheckedCreateWithoutLeaveRequestsInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeDocumentCreateOrConnectWithoutLeaveRequestsInput = {
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedCreateWithoutLeaveRequestsInput>;
};
export type EmployeeDocumentUpsertWithoutLeaveRequestsInput = {
    update: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutLeaveRequestsInput>;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedCreateWithoutLeaveRequestsInput>;
    where?: Prisma.EmployeeDocumentWhereInput;
};
export type EmployeeDocumentUpdateToOneWithWhereWithoutLeaveRequestsInput = {
    where?: Prisma.EmployeeDocumentWhereInput;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateWithoutLeaveRequestsInput, Prisma.EmployeeDocumentUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type EmployeeDocumentUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutDocumentsNestedInput;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedDocumentsNestedInput;
    verifiedByUser?: Prisma.UserUpdateOneWithoutVerifiedDocumentsNestedInput;
};
export type EmployeeDocumentUncheckedUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentCreateManyUploadedByUserInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeDocumentCreateManyVerifiedByUserInput = {
    id?: string;
    employeeId: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeDocumentUpdateWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutDocumentsNestedInput;
    verifiedByUser?: Prisma.UserUpdateOneWithoutVerifiedDocumentsNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateManyWithoutUploadedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentUpdateWithoutVerifiedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutDocumentsNestedInput;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedDocumentsNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateWithoutVerifiedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateManyWithoutVerifiedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentCreateManyEmployeeInput = {
    id?: string;
    documentType: string;
    documentName: string;
    storagePath: string;
    fileSize?: bigint | number | null;
    mimeType?: string | null;
    uploadedBy: string;
    uploadedAt: Date | string;
    expiresAt?: Date | string | null;
    isVerified?: boolean;
    verifiedBy?: string | null;
    verifiedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type EmployeeDocumentUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    uploadedByUser?: Prisma.UserUpdateOneRequiredWithoutUploadedDocumentsNestedInput;
    verifiedByUser?: Prisma.UserUpdateOneWithoutVerifiedDocumentsNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutAttachmentNestedInput;
};
export type EmployeeDocumentUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    documentName?: Prisma.StringFieldUpdateOperationsInput | string;
    storagePath?: Prisma.StringFieldUpdateOperationsInput | string;
    fileSize?: Prisma.NullableBigIntFieldUpdateOperationsInput | bigint | number | null;
    mimeType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    uploadedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    expiresAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    isVerified?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    verifiedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    verifiedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EmployeeDocumentCountOutputType = {
    leaveRequests: number;
};
export type EmployeeDocumentCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveRequests?: boolean | EmployeeDocumentCountOutputTypeCountLeaveRequestsArgs;
};
export type EmployeeDocumentCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentCountOutputTypeSelect<ExtArgs> | null;
};
export type EmployeeDocumentCountOutputTypeCountLeaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveRequestWhereInput;
};
export type EmployeeDocumentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    expiresAt?: boolean;
    isVerified?: boolean;
    verifiedBy?: boolean;
    verifiedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.EmployeeDocument$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeDocumentCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["employeeDocument"]>;
export type EmployeeDocumentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    expiresAt?: boolean;
    isVerified?: boolean;
    verifiedBy?: boolean;
    verifiedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["employeeDocument"]>;
export type EmployeeDocumentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    expiresAt?: boolean;
    isVerified?: boolean;
    verifiedBy?: boolean;
    verifiedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["employeeDocument"]>;
export type EmployeeDocumentSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    documentType?: boolean;
    documentName?: boolean;
    storagePath?: boolean;
    fileSize?: boolean;
    mimeType?: boolean;
    uploadedBy?: boolean;
    uploadedAt?: boolean;
    expiresAt?: boolean;
    isVerified?: boolean;
    verifiedBy?: boolean;
    verifiedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type EmployeeDocumentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "documentType" | "documentName" | "storagePath" | "fileSize" | "mimeType" | "uploadedBy" | "uploadedAt" | "expiresAt" | "isVerified" | "verifiedBy" | "verifiedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["employeeDocument"]>;
export type EmployeeDocumentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.EmployeeDocument$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.EmployeeDocumentCountOutputTypeDefaultArgs<ExtArgs>;
};
export type EmployeeDocumentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
};
export type EmployeeDocumentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    uploadedByUser?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    verifiedByUser?: boolean | Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>;
};
export type $EmployeeDocumentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EmployeeDocument";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        uploadedByUser: Prisma.$UserPayload<ExtArgs>;
        verifiedByUser: Prisma.$UserPayload<ExtArgs> | null;
        leaveRequests: Prisma.$LeaveRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        documentType: string;
        documentName: string;
        storagePath: string;
        fileSize: bigint | null;
        mimeType: string | null;
        uploadedBy: string;
        uploadedAt: Date;
        expiresAt: Date | null;
        isVerified: boolean;
        verifiedBy: string | null;
        verifiedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["employeeDocument"]>;
    composites: {};
};
export type EmployeeDocumentGetPayload<S extends boolean | null | undefined | EmployeeDocumentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload, S>;
export type EmployeeDocumentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EmployeeDocumentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EmployeeDocumentCountAggregateInputType | true;
};
export interface EmployeeDocumentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EmployeeDocument'];
        meta: {
            name: 'EmployeeDocument';
        };
    };
    findUnique<T extends EmployeeDocumentFindUniqueArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EmployeeDocumentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EmployeeDocumentFindFirstArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentFindFirstArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EmployeeDocumentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EmployeeDocumentFindManyArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EmployeeDocumentCreateArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentCreateArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EmployeeDocumentCreateManyArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EmployeeDocumentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EmployeeDocumentDeleteArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentDeleteArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EmployeeDocumentUpdateArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentUpdateArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EmployeeDocumentDeleteManyArgs>(args?: Prisma.SelectSubset<T, EmployeeDocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EmployeeDocumentUpdateManyArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EmployeeDocumentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EmployeeDocumentUpsertArgs>(args: Prisma.SelectSubset<T, EmployeeDocumentUpsertArgs<ExtArgs>>): Prisma.Prisma__EmployeeDocumentClient<runtime.Types.Result.GetResult<Prisma.$EmployeeDocumentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EmployeeDocumentCountArgs>(args?: Prisma.Subset<T, EmployeeDocumentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EmployeeDocumentCountAggregateOutputType> : number>;
    aggregate<T extends EmployeeDocumentAggregateArgs>(args: Prisma.Subset<T, EmployeeDocumentAggregateArgs>): Prisma.PrismaPromise<GetEmployeeDocumentAggregateType<T>>;
    groupBy<T extends EmployeeDocumentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EmployeeDocumentGroupByArgs['orderBy'];
    } : {
        orderBy?: EmployeeDocumentGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EmployeeDocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmployeeDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EmployeeDocumentFieldRefs;
}
export interface Prisma__EmployeeDocumentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    uploadedByUser<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    verifiedByUser<T extends Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDocument$verifiedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    leaveRequests<T extends Prisma.EmployeeDocument$leaveRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDocument$leaveRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EmployeeDocumentFieldRefs {
    readonly id: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly employeeId: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly documentType: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly documentName: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly storagePath: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly fileSize: Prisma.FieldRef<"EmployeeDocument", 'BigInt'>;
    readonly mimeType: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly uploadedBy: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly uploadedAt: Prisma.FieldRef<"EmployeeDocument", 'DateTime'>;
    readonly expiresAt: Prisma.FieldRef<"EmployeeDocument", 'DateTime'>;
    readonly isVerified: Prisma.FieldRef<"EmployeeDocument", 'Boolean'>;
    readonly verifiedBy: Prisma.FieldRef<"EmployeeDocument", 'String'>;
    readonly verifiedAt: Prisma.FieldRef<"EmployeeDocument", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"EmployeeDocument", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"EmployeeDocument", 'DateTime'>;
}
export type EmployeeDocumentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where: Prisma.EmployeeDocumentWhereUniqueInput;
};
export type EmployeeDocumentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where: Prisma.EmployeeDocumentWhereUniqueInput;
};
export type EmployeeDocumentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeDocumentWhereInput;
    orderBy?: Prisma.EmployeeDocumentOrderByWithRelationInput | Prisma.EmployeeDocumentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeDocumentScalarFieldEnum | Prisma.EmployeeDocumentScalarFieldEnum[];
};
export type EmployeeDocumentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeDocumentWhereInput;
    orderBy?: Prisma.EmployeeDocumentOrderByWithRelationInput | Prisma.EmployeeDocumentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeDocumentScalarFieldEnum | Prisma.EmployeeDocumentScalarFieldEnum[];
};
export type EmployeeDocumentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where?: Prisma.EmployeeDocumentWhereInput;
    orderBy?: Prisma.EmployeeDocumentOrderByWithRelationInput | Prisma.EmployeeDocumentOrderByWithRelationInput[];
    cursor?: Prisma.EmployeeDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EmployeeDocumentScalarFieldEnum | Prisma.EmployeeDocumentScalarFieldEnum[];
};
export type EmployeeDocumentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeDocumentCreateInput, Prisma.EmployeeDocumentUncheckedCreateInput>;
};
export type EmployeeDocumentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EmployeeDocumentCreateManyInput | Prisma.EmployeeDocumentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EmployeeDocumentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    data: Prisma.EmployeeDocumentCreateManyInput | Prisma.EmployeeDocumentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EmployeeDocumentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EmployeeDocumentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateInput, Prisma.EmployeeDocumentUncheckedUpdateInput>;
    where: Prisma.EmployeeDocumentWhereUniqueInput;
};
export type EmployeeDocumentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateManyMutationInput, Prisma.EmployeeDocumentUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeDocumentWhereInput;
    limit?: number;
};
export type EmployeeDocumentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EmployeeDocumentUpdateManyMutationInput, Prisma.EmployeeDocumentUncheckedUpdateManyInput>;
    where?: Prisma.EmployeeDocumentWhereInput;
    limit?: number;
    include?: Prisma.EmployeeDocumentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EmployeeDocumentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where: Prisma.EmployeeDocumentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EmployeeDocumentCreateInput, Prisma.EmployeeDocumentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EmployeeDocumentUpdateInput, Prisma.EmployeeDocumentUncheckedUpdateInput>;
};
export type EmployeeDocumentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
    where: Prisma.EmployeeDocumentWhereUniqueInput;
};
export type EmployeeDocumentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EmployeeDocumentWhereInput;
    limit?: number;
};
export type EmployeeDocument$verifiedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type EmployeeDocument$leaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveRequestSelect<ExtArgs> | null;
    omit?: Prisma.LeaveRequestOmit<ExtArgs> | null;
    include?: Prisma.LeaveRequestInclude<ExtArgs> | null;
    where?: Prisma.LeaveRequestWhereInput;
    orderBy?: Prisma.LeaveRequestOrderByWithRelationInput | Prisma.LeaveRequestOrderByWithRelationInput[];
    cursor?: Prisma.LeaveRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveRequestScalarFieldEnum | Prisma.LeaveRequestScalarFieldEnum[];
};
export type EmployeeDocumentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EmployeeDocumentSelect<ExtArgs> | null;
    omit?: Prisma.EmployeeDocumentOmit<ExtArgs> | null;
    include?: Prisma.EmployeeDocumentInclude<ExtArgs> | null;
};
