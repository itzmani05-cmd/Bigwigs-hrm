import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LeaveApprovalModel = runtime.Types.Result.DefaultSelection<Prisma.$LeaveApprovalPayload>;
export type AggregateLeaveApproval = {
    _count: LeaveApprovalCountAggregateOutputType | null;
    _avg: LeaveApprovalAvgAggregateOutputType | null;
    _sum: LeaveApprovalSumAggregateOutputType | null;
    _min: LeaveApprovalMinAggregateOutputType | null;
    _max: LeaveApprovalMaxAggregateOutputType | null;
};
export type LeaveApprovalAvgAggregateOutputType = {
    approvalLevel: number | null;
};
export type LeaveApprovalSumAggregateOutputType = {
    approvalLevel: number | null;
};
export type LeaveApprovalMinAggregateOutputType = {
    id: string | null;
    leaveRequestId: string | null;
    approverId: string | null;
    approvalLevel: number | null;
    status: $Enums.LeaveStatus | null;
    actionedAt: Date | null;
    comments: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveApprovalMaxAggregateOutputType = {
    id: string | null;
    leaveRequestId: string | null;
    approverId: string | null;
    approvalLevel: number | null;
    status: $Enums.LeaveStatus | null;
    actionedAt: Date | null;
    comments: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveApprovalCountAggregateOutputType = {
    id: number;
    leaveRequestId: number;
    approverId: number;
    approvalLevel: number;
    status: number;
    actionedAt: number;
    comments: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type LeaveApprovalAvgAggregateInputType = {
    approvalLevel?: true;
};
export type LeaveApprovalSumAggregateInputType = {
    approvalLevel?: true;
};
export type LeaveApprovalMinAggregateInputType = {
    id?: true;
    leaveRequestId?: true;
    approverId?: true;
    approvalLevel?: true;
    status?: true;
    actionedAt?: true;
    comments?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveApprovalMaxAggregateInputType = {
    id?: true;
    leaveRequestId?: true;
    approverId?: true;
    approvalLevel?: true;
    status?: true;
    actionedAt?: true;
    comments?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveApprovalCountAggregateInputType = {
    id?: true;
    leaveRequestId?: true;
    approverId?: true;
    approvalLevel?: true;
    status?: true;
    actionedAt?: true;
    comments?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type LeaveApprovalAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveApprovalWhereInput;
    orderBy?: Prisma.LeaveApprovalOrderByWithRelationInput | Prisma.LeaveApprovalOrderByWithRelationInput[];
    cursor?: Prisma.LeaveApprovalWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LeaveApprovalCountAggregateInputType;
    _avg?: LeaveApprovalAvgAggregateInputType;
    _sum?: LeaveApprovalSumAggregateInputType;
    _min?: LeaveApprovalMinAggregateInputType;
    _max?: LeaveApprovalMaxAggregateInputType;
};
export type GetLeaveApprovalAggregateType<T extends LeaveApprovalAggregateArgs> = {
    [P in keyof T & keyof AggregateLeaveApproval]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeaveApproval[P]> : Prisma.GetScalarType<T[P], AggregateLeaveApproval[P]>;
};
export type LeaveApprovalGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveApprovalWhereInput;
    orderBy?: Prisma.LeaveApprovalOrderByWithAggregationInput | Prisma.LeaveApprovalOrderByWithAggregationInput[];
    by: Prisma.LeaveApprovalScalarFieldEnum[] | Prisma.LeaveApprovalScalarFieldEnum;
    having?: Prisma.LeaveApprovalScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeaveApprovalCountAggregateInputType | true;
    _avg?: LeaveApprovalAvgAggregateInputType;
    _sum?: LeaveApprovalSumAggregateInputType;
    _min?: LeaveApprovalMinAggregateInputType;
    _max?: LeaveApprovalMaxAggregateInputType;
};
export type LeaveApprovalGroupByOutputType = {
    id: string;
    leaveRequestId: string;
    approverId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt: Date | null;
    comments: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: LeaveApprovalCountAggregateOutputType | null;
    _avg: LeaveApprovalAvgAggregateOutputType | null;
    _sum: LeaveApprovalSumAggregateOutputType | null;
    _min: LeaveApprovalMinAggregateOutputType | null;
    _max: LeaveApprovalMaxAggregateOutputType | null;
};
export type GetLeaveApprovalGroupByPayload<T extends LeaveApprovalGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeaveApprovalGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeaveApprovalGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeaveApprovalGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeaveApprovalGroupByOutputType[P]>;
}>>;
export type LeaveApprovalWhereInput = {
    AND?: Prisma.LeaveApprovalWhereInput | Prisma.LeaveApprovalWhereInput[];
    OR?: Prisma.LeaveApprovalWhereInput[];
    NOT?: Prisma.LeaveApprovalWhereInput | Prisma.LeaveApprovalWhereInput[];
    id?: Prisma.UuidFilter<"LeaveApproval"> | string;
    leaveRequestId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approverId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approvalLevel?: Prisma.IntFilter<"LeaveApproval"> | number;
    status?: Prisma.EnumLeaveStatusFilter<"LeaveApproval"> | $Enums.LeaveStatus;
    actionedAt?: Prisma.DateTimeNullableFilter<"LeaveApproval"> | Date | string | null;
    comments?: Prisma.StringNullableFilter<"LeaveApproval"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
    leaveRequest?: Prisma.XOR<Prisma.LeaveRequestScalarRelationFilter, Prisma.LeaveRequestWhereInput>;
    approver?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
};
export type LeaveApprovalOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    approverId?: Prisma.SortOrder;
    approvalLevel?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    actionedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    comments?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    leaveRequest?: Prisma.LeaveRequestOrderByWithRelationInput;
    approver?: Prisma.EmployeeOrderByWithRelationInput;
};
export type LeaveApprovalWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    leaveRequestId_approvalLevel?: Prisma.LeaveApprovalLeaveRequestIdApprovalLevelCompoundUniqueInput;
    AND?: Prisma.LeaveApprovalWhereInput | Prisma.LeaveApprovalWhereInput[];
    OR?: Prisma.LeaveApprovalWhereInput[];
    NOT?: Prisma.LeaveApprovalWhereInput | Prisma.LeaveApprovalWhereInput[];
    leaveRequestId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approverId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approvalLevel?: Prisma.IntFilter<"LeaveApproval"> | number;
    status?: Prisma.EnumLeaveStatusFilter<"LeaveApproval"> | $Enums.LeaveStatus;
    actionedAt?: Prisma.DateTimeNullableFilter<"LeaveApproval"> | Date | string | null;
    comments?: Prisma.StringNullableFilter<"LeaveApproval"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
    leaveRequest?: Prisma.XOR<Prisma.LeaveRequestScalarRelationFilter, Prisma.LeaveRequestWhereInput>;
    approver?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
}, "id" | "leaveRequestId_approvalLevel">;
export type LeaveApprovalOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    approverId?: Prisma.SortOrder;
    approvalLevel?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    actionedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    comments?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.LeaveApprovalCountOrderByAggregateInput;
    _avg?: Prisma.LeaveApprovalAvgOrderByAggregateInput;
    _max?: Prisma.LeaveApprovalMaxOrderByAggregateInput;
    _min?: Prisma.LeaveApprovalMinOrderByAggregateInput;
    _sum?: Prisma.LeaveApprovalSumOrderByAggregateInput;
};
export type LeaveApprovalScalarWhereWithAggregatesInput = {
    AND?: Prisma.LeaveApprovalScalarWhereWithAggregatesInput | Prisma.LeaveApprovalScalarWhereWithAggregatesInput[];
    OR?: Prisma.LeaveApprovalScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LeaveApprovalScalarWhereWithAggregatesInput | Prisma.LeaveApprovalScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"LeaveApproval"> | string;
    leaveRequestId?: Prisma.UuidWithAggregatesFilter<"LeaveApproval"> | string;
    approverId?: Prisma.UuidWithAggregatesFilter<"LeaveApproval"> | string;
    approvalLevel?: Prisma.IntWithAggregatesFilter<"LeaveApproval"> | number;
    status?: Prisma.EnumLeaveStatusWithAggregatesFilter<"LeaveApproval"> | $Enums.LeaveStatus;
    actionedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"LeaveApproval"> | Date | string | null;
    comments?: Prisma.StringNullableWithAggregatesFilter<"LeaveApproval"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveApproval"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveApproval"> | Date | string;
};
export type LeaveApprovalCreateInput = {
    id?: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequest: Prisma.LeaveRequestCreateNestedOneWithoutApprovalsInput;
    approver: Prisma.EmployeeCreateNestedOneWithoutLeaveApprovalsInput;
};
export type LeaveApprovalUncheckedCreateInput = {
    id?: string;
    leaveRequestId: string;
    approverId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequest?: Prisma.LeaveRequestUpdateOneRequiredWithoutApprovalsNestedInput;
    approver?: Prisma.EmployeeUpdateOneRequiredWithoutLeaveApprovalsNestedInput;
};
export type LeaveApprovalUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leaveRequestId?: Prisma.StringFieldUpdateOperationsInput | string;
    approverId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalCreateManyInput = {
    id?: string;
    leaveRequestId: string;
    approverId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leaveRequestId?: Prisma.StringFieldUpdateOperationsInput | string;
    approverId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalListRelationFilter = {
    every?: Prisma.LeaveApprovalWhereInput;
    some?: Prisma.LeaveApprovalWhereInput;
    none?: Prisma.LeaveApprovalWhereInput;
};
export type LeaveApprovalOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LeaveApprovalLeaveRequestIdApprovalLevelCompoundUniqueInput = {
    leaveRequestId: string;
    approvalLevel: number;
};
export type LeaveApprovalCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    approverId?: Prisma.SortOrder;
    approvalLevel?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    actionedAt?: Prisma.SortOrder;
    comments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveApprovalAvgOrderByAggregateInput = {
    approvalLevel?: Prisma.SortOrder;
};
export type LeaveApprovalMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    approverId?: Prisma.SortOrder;
    approvalLevel?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    actionedAt?: Prisma.SortOrder;
    comments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveApprovalMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    approverId?: Prisma.SortOrder;
    approvalLevel?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    actionedAt?: Prisma.SortOrder;
    comments?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveApprovalSumOrderByAggregateInput = {
    approvalLevel?: Prisma.SortOrder;
};
export type LeaveApprovalCreateNestedManyWithoutApproverInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput> | Prisma.LeaveApprovalCreateWithoutApproverInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput | Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput[];
    createMany?: Prisma.LeaveApprovalCreateManyApproverInputEnvelope;
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
};
export type LeaveApprovalUncheckedCreateNestedManyWithoutApproverInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput> | Prisma.LeaveApprovalCreateWithoutApproverInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput | Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput[];
    createMany?: Prisma.LeaveApprovalCreateManyApproverInputEnvelope;
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
};
export type LeaveApprovalUpdateManyWithoutApproverNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput> | Prisma.LeaveApprovalCreateWithoutApproverInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput | Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput[];
    upsert?: Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutApproverInput | Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutApproverInput[];
    createMany?: Prisma.LeaveApprovalCreateManyApproverInputEnvelope;
    set?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    disconnect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    delete?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    update?: Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutApproverInput | Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutApproverInput[];
    updateMany?: Prisma.LeaveApprovalUpdateManyWithWhereWithoutApproverInput | Prisma.LeaveApprovalUpdateManyWithWhereWithoutApproverInput[];
    deleteMany?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
};
export type LeaveApprovalUncheckedUpdateManyWithoutApproverNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput> | Prisma.LeaveApprovalCreateWithoutApproverInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput | Prisma.LeaveApprovalCreateOrConnectWithoutApproverInput[];
    upsert?: Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutApproverInput | Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutApproverInput[];
    createMany?: Prisma.LeaveApprovalCreateManyApproverInputEnvelope;
    set?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    disconnect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    delete?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    update?: Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutApproverInput | Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutApproverInput[];
    updateMany?: Prisma.LeaveApprovalUpdateManyWithWhereWithoutApproverInput | Prisma.LeaveApprovalUpdateManyWithWhereWithoutApproverInput[];
    deleteMany?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
};
export type LeaveApprovalCreateNestedManyWithoutLeaveRequestInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput> | Prisma.LeaveApprovalCreateWithoutLeaveRequestInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput | Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput[];
    createMany?: Prisma.LeaveApprovalCreateManyLeaveRequestInputEnvelope;
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
};
export type LeaveApprovalUncheckedCreateNestedManyWithoutLeaveRequestInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput> | Prisma.LeaveApprovalCreateWithoutLeaveRequestInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput | Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput[];
    createMany?: Prisma.LeaveApprovalCreateManyLeaveRequestInputEnvelope;
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
};
export type LeaveApprovalUpdateManyWithoutLeaveRequestNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput> | Prisma.LeaveApprovalCreateWithoutLeaveRequestInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput | Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput[];
    upsert?: Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutLeaveRequestInput | Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutLeaveRequestInput[];
    createMany?: Prisma.LeaveApprovalCreateManyLeaveRequestInputEnvelope;
    set?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    disconnect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    delete?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    update?: Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutLeaveRequestInput | Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutLeaveRequestInput[];
    updateMany?: Prisma.LeaveApprovalUpdateManyWithWhereWithoutLeaveRequestInput | Prisma.LeaveApprovalUpdateManyWithWhereWithoutLeaveRequestInput[];
    deleteMany?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
};
export type LeaveApprovalUncheckedUpdateManyWithoutLeaveRequestNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput> | Prisma.LeaveApprovalCreateWithoutLeaveRequestInput[] | Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput | Prisma.LeaveApprovalCreateOrConnectWithoutLeaveRequestInput[];
    upsert?: Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutLeaveRequestInput | Prisma.LeaveApprovalUpsertWithWhereUniqueWithoutLeaveRequestInput[];
    createMany?: Prisma.LeaveApprovalCreateManyLeaveRequestInputEnvelope;
    set?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    disconnect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    delete?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    connect?: Prisma.LeaveApprovalWhereUniqueInput | Prisma.LeaveApprovalWhereUniqueInput[];
    update?: Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutLeaveRequestInput | Prisma.LeaveApprovalUpdateWithWhereUniqueWithoutLeaveRequestInput[];
    updateMany?: Prisma.LeaveApprovalUpdateManyWithWhereWithoutLeaveRequestInput | Prisma.LeaveApprovalUpdateManyWithWhereWithoutLeaveRequestInput[];
    deleteMany?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
};
export type LeaveApprovalCreateWithoutApproverInput = {
    id?: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequest: Prisma.LeaveRequestCreateNestedOneWithoutApprovalsInput;
};
export type LeaveApprovalUncheckedCreateWithoutApproverInput = {
    id?: string;
    leaveRequestId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalCreateOrConnectWithoutApproverInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput>;
};
export type LeaveApprovalCreateManyApproverInputEnvelope = {
    data: Prisma.LeaveApprovalCreateManyApproverInput | Prisma.LeaveApprovalCreateManyApproverInput[];
    skipDuplicates?: boolean;
};
export type LeaveApprovalUpsertWithWhereUniqueWithoutApproverInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    update: Prisma.XOR<Prisma.LeaveApprovalUpdateWithoutApproverInput, Prisma.LeaveApprovalUncheckedUpdateWithoutApproverInput>;
    create: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutApproverInput, Prisma.LeaveApprovalUncheckedCreateWithoutApproverInput>;
};
export type LeaveApprovalUpdateWithWhereUniqueWithoutApproverInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateWithoutApproverInput, Prisma.LeaveApprovalUncheckedUpdateWithoutApproverInput>;
};
export type LeaveApprovalUpdateManyWithWhereWithoutApproverInput = {
    where: Prisma.LeaveApprovalScalarWhereInput;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateManyMutationInput, Prisma.LeaveApprovalUncheckedUpdateManyWithoutApproverInput>;
};
export type LeaveApprovalScalarWhereInput = {
    AND?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
    OR?: Prisma.LeaveApprovalScalarWhereInput[];
    NOT?: Prisma.LeaveApprovalScalarWhereInput | Prisma.LeaveApprovalScalarWhereInput[];
    id?: Prisma.UuidFilter<"LeaveApproval"> | string;
    leaveRequestId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approverId?: Prisma.UuidFilter<"LeaveApproval"> | string;
    approvalLevel?: Prisma.IntFilter<"LeaveApproval"> | number;
    status?: Prisma.EnumLeaveStatusFilter<"LeaveApproval"> | $Enums.LeaveStatus;
    actionedAt?: Prisma.DateTimeNullableFilter<"LeaveApproval"> | Date | string | null;
    comments?: Prisma.StringNullableFilter<"LeaveApproval"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveApproval"> | Date | string;
};
export type LeaveApprovalCreateWithoutLeaveRequestInput = {
    id?: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    approver: Prisma.EmployeeCreateNestedOneWithoutLeaveApprovalsInput;
};
export type LeaveApprovalUncheckedCreateWithoutLeaveRequestInput = {
    id?: string;
    approverId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalCreateOrConnectWithoutLeaveRequestInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput>;
};
export type LeaveApprovalCreateManyLeaveRequestInputEnvelope = {
    data: Prisma.LeaveApprovalCreateManyLeaveRequestInput | Prisma.LeaveApprovalCreateManyLeaveRequestInput[];
    skipDuplicates?: boolean;
};
export type LeaveApprovalUpsertWithWhereUniqueWithoutLeaveRequestInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    update: Prisma.XOR<Prisma.LeaveApprovalUpdateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedUpdateWithoutLeaveRequestInput>;
    create: Prisma.XOR<Prisma.LeaveApprovalCreateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedCreateWithoutLeaveRequestInput>;
};
export type LeaveApprovalUpdateWithWhereUniqueWithoutLeaveRequestInput = {
    where: Prisma.LeaveApprovalWhereUniqueInput;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateWithoutLeaveRequestInput, Prisma.LeaveApprovalUncheckedUpdateWithoutLeaveRequestInput>;
};
export type LeaveApprovalUpdateManyWithWhereWithoutLeaveRequestInput = {
    where: Prisma.LeaveApprovalScalarWhereInput;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateManyMutationInput, Prisma.LeaveApprovalUncheckedUpdateManyWithoutLeaveRequestInput>;
};
export type LeaveApprovalCreateManyApproverInput = {
    id?: string;
    leaveRequestId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalUpdateWithoutApproverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequest?: Prisma.LeaveRequestUpdateOneRequiredWithoutApprovalsNestedInput;
};
export type LeaveApprovalUncheckedUpdateWithoutApproverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leaveRequestId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalUncheckedUpdateManyWithoutApproverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    leaveRequestId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalCreateManyLeaveRequestInput = {
    id?: string;
    approverId: string;
    approvalLevel: number;
    status: $Enums.LeaveStatus;
    actionedAt?: Date | string | null;
    comments?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveApprovalUpdateWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    approver?: Prisma.EmployeeUpdateOneRequiredWithoutLeaveApprovalsNestedInput;
};
export type LeaveApprovalUncheckedUpdateWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approverId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalUncheckedUpdateManyWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approverId?: Prisma.StringFieldUpdateOperationsInput | string;
    approvalLevel?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.EnumLeaveStatusFieldUpdateOperationsInput | $Enums.LeaveStatus;
    actionedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    comments?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveApprovalSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leaveRequestId?: boolean;
    approverId?: boolean;
    approvalLevel?: boolean;
    status?: boolean;
    actionedAt?: boolean;
    comments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveApproval"]>;
export type LeaveApprovalSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leaveRequestId?: boolean;
    approverId?: boolean;
    approvalLevel?: boolean;
    status?: boolean;
    actionedAt?: boolean;
    comments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveApproval"]>;
export type LeaveApprovalSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    leaveRequestId?: boolean;
    approverId?: boolean;
    approvalLevel?: boolean;
    status?: boolean;
    actionedAt?: boolean;
    comments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveApproval"]>;
export type LeaveApprovalSelectScalar = {
    id?: boolean;
    leaveRequestId?: boolean;
    approverId?: boolean;
    approvalLevel?: boolean;
    status?: boolean;
    actionedAt?: boolean;
    comments?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type LeaveApprovalOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "leaveRequestId" | "approverId" | "approvalLevel" | "status" | "actionedAt" | "comments" | "createdAt" | "updatedAt", ExtArgs["result"]["leaveApproval"]>;
export type LeaveApprovalInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type LeaveApprovalIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type LeaveApprovalIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    leaveRequest?: boolean | Prisma.LeaveRequestDefaultArgs<ExtArgs>;
    approver?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type $LeaveApprovalPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LeaveApproval";
    objects: {
        leaveRequest: Prisma.$LeaveRequestPayload<ExtArgs>;
        approver: Prisma.$EmployeePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        leaveRequestId: string;
        approverId: string;
        approvalLevel: number;
        status: $Enums.LeaveStatus;
        actionedAt: Date | null;
        comments: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["leaveApproval"]>;
    composites: {};
};
export type LeaveApprovalGetPayload<S extends boolean | null | undefined | LeaveApprovalDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload, S>;
export type LeaveApprovalCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LeaveApprovalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeaveApprovalCountAggregateInputType | true;
};
export interface LeaveApprovalDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LeaveApproval'];
        meta: {
            name: 'LeaveApproval';
        };
    };
    findUnique<T extends LeaveApprovalFindUniqueArgs>(args: Prisma.SelectSubset<T, LeaveApprovalFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LeaveApprovalFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LeaveApprovalFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LeaveApprovalFindFirstArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalFindFirstArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LeaveApprovalFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LeaveApprovalFindManyArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LeaveApprovalCreateArgs>(args: Prisma.SelectSubset<T, LeaveApprovalCreateArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LeaveApprovalCreateManyArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LeaveApprovalCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LeaveApprovalDeleteArgs>(args: Prisma.SelectSubset<T, LeaveApprovalDeleteArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LeaveApprovalUpdateArgs>(args: Prisma.SelectSubset<T, LeaveApprovalUpdateArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LeaveApprovalDeleteManyArgs>(args?: Prisma.SelectSubset<T, LeaveApprovalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LeaveApprovalUpdateManyArgs>(args: Prisma.SelectSubset<T, LeaveApprovalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LeaveApprovalUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LeaveApprovalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LeaveApprovalUpsertArgs>(args: Prisma.SelectSubset<T, LeaveApprovalUpsertArgs<ExtArgs>>): Prisma.Prisma__LeaveApprovalClient<runtime.Types.Result.GetResult<Prisma.$LeaveApprovalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LeaveApprovalCountArgs>(args?: Prisma.Subset<T, LeaveApprovalCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeaveApprovalCountAggregateOutputType> : number>;
    aggregate<T extends LeaveApprovalAggregateArgs>(args: Prisma.Subset<T, LeaveApprovalAggregateArgs>): Prisma.PrismaPromise<GetLeaveApprovalAggregateType<T>>;
    groupBy<T extends LeaveApprovalGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LeaveApprovalGroupByArgs['orderBy'];
    } : {
        orderBy?: LeaveApprovalGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LeaveApprovalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaveApprovalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LeaveApprovalFieldRefs;
}
export interface Prisma__LeaveApprovalClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    leaveRequest<T extends Prisma.LeaveRequestDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveRequestDefaultArgs<ExtArgs>>): Prisma.Prisma__LeaveRequestClient<runtime.Types.Result.GetResult<Prisma.$LeaveRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    approver<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LeaveApprovalFieldRefs {
    readonly id: Prisma.FieldRef<"LeaveApproval", 'String'>;
    readonly leaveRequestId: Prisma.FieldRef<"LeaveApproval", 'String'>;
    readonly approverId: Prisma.FieldRef<"LeaveApproval", 'String'>;
    readonly approvalLevel: Prisma.FieldRef<"LeaveApproval", 'Int'>;
    readonly status: Prisma.FieldRef<"LeaveApproval", 'LeaveStatus'>;
    readonly actionedAt: Prisma.FieldRef<"LeaveApproval", 'DateTime'>;
    readonly comments: Prisma.FieldRef<"LeaveApproval", 'String'>;
    readonly createdAt: Prisma.FieldRef<"LeaveApproval", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LeaveApproval", 'DateTime'>;
}
export type LeaveApprovalFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where: Prisma.LeaveApprovalWhereUniqueInput;
};
export type LeaveApprovalFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where: Prisma.LeaveApprovalWhereUniqueInput;
};
export type LeaveApprovalFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where?: Prisma.LeaveApprovalWhereInput;
    orderBy?: Prisma.LeaveApprovalOrderByWithRelationInput | Prisma.LeaveApprovalOrderByWithRelationInput[];
    cursor?: Prisma.LeaveApprovalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveApprovalScalarFieldEnum | Prisma.LeaveApprovalScalarFieldEnum[];
};
export type LeaveApprovalFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where?: Prisma.LeaveApprovalWhereInput;
    orderBy?: Prisma.LeaveApprovalOrderByWithRelationInput | Prisma.LeaveApprovalOrderByWithRelationInput[];
    cursor?: Prisma.LeaveApprovalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveApprovalScalarFieldEnum | Prisma.LeaveApprovalScalarFieldEnum[];
};
export type LeaveApprovalFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where?: Prisma.LeaveApprovalWhereInput;
    orderBy?: Prisma.LeaveApprovalOrderByWithRelationInput | Prisma.LeaveApprovalOrderByWithRelationInput[];
    cursor?: Prisma.LeaveApprovalWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveApprovalScalarFieldEnum | Prisma.LeaveApprovalScalarFieldEnum[];
};
export type LeaveApprovalCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveApprovalCreateInput, Prisma.LeaveApprovalUncheckedCreateInput>;
};
export type LeaveApprovalCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LeaveApprovalCreateManyInput | Prisma.LeaveApprovalCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LeaveApprovalCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    data: Prisma.LeaveApprovalCreateManyInput | Prisma.LeaveApprovalCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LeaveApprovalIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LeaveApprovalUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateInput, Prisma.LeaveApprovalUncheckedUpdateInput>;
    where: Prisma.LeaveApprovalWhereUniqueInput;
};
export type LeaveApprovalUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateManyMutationInput, Prisma.LeaveApprovalUncheckedUpdateManyInput>;
    where?: Prisma.LeaveApprovalWhereInput;
    limit?: number;
};
export type LeaveApprovalUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveApprovalUpdateManyMutationInput, Prisma.LeaveApprovalUncheckedUpdateManyInput>;
    where?: Prisma.LeaveApprovalWhereInput;
    limit?: number;
    include?: Prisma.LeaveApprovalIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LeaveApprovalUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where: Prisma.LeaveApprovalWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveApprovalCreateInput, Prisma.LeaveApprovalUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LeaveApprovalUpdateInput, Prisma.LeaveApprovalUncheckedUpdateInput>;
};
export type LeaveApprovalDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
    where: Prisma.LeaveApprovalWhereUniqueInput;
};
export type LeaveApprovalDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveApprovalWhereInput;
    limit?: number;
};
export type LeaveApprovalDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveApprovalSelect<ExtArgs> | null;
    omit?: Prisma.LeaveApprovalOmit<ExtArgs> | null;
    include?: Prisma.LeaveApprovalInclude<ExtArgs> | null;
};
