import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LeaveWorkflowModel = runtime.Types.Result.DefaultSelection<Prisma.$LeaveWorkflowPayload>;
export type AggregateLeaveWorkflow = {
    _count: LeaveWorkflowCountAggregateOutputType | null;
    _min: LeaveWorkflowMinAggregateOutputType | null;
    _max: LeaveWorkflowMaxAggregateOutputType | null;
};
export type LeaveWorkflowMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    departmentId: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveWorkflowMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    departmentId: string | null;
    isActive: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type LeaveWorkflowCountAggregateOutputType = {
    id: number;
    name: number;
    departmentId: number;
    isActive: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type LeaveWorkflowMinAggregateInputType = {
    id?: true;
    name?: true;
    departmentId?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveWorkflowMaxAggregateInputType = {
    id?: true;
    name?: true;
    departmentId?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type LeaveWorkflowCountAggregateInputType = {
    id?: true;
    name?: true;
    departmentId?: true;
    isActive?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type LeaveWorkflowAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowWhereInput;
    orderBy?: Prisma.LeaveWorkflowOrderByWithRelationInput | Prisma.LeaveWorkflowOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LeaveWorkflowCountAggregateInputType;
    _min?: LeaveWorkflowMinAggregateInputType;
    _max?: LeaveWorkflowMaxAggregateInputType;
};
export type GetLeaveWorkflowAggregateType<T extends LeaveWorkflowAggregateArgs> = {
    [P in keyof T & keyof AggregateLeaveWorkflow]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeaveWorkflow[P]> : Prisma.GetScalarType<T[P], AggregateLeaveWorkflow[P]>;
};
export type LeaveWorkflowGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowWhereInput;
    orderBy?: Prisma.LeaveWorkflowOrderByWithAggregationInput | Prisma.LeaveWorkflowOrderByWithAggregationInput[];
    by: Prisma.LeaveWorkflowScalarFieldEnum[] | Prisma.LeaveWorkflowScalarFieldEnum;
    having?: Prisma.LeaveWorkflowScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeaveWorkflowCountAggregateInputType | true;
    _min?: LeaveWorkflowMinAggregateInputType;
    _max?: LeaveWorkflowMaxAggregateInputType;
};
export type LeaveWorkflowGroupByOutputType = {
    id: string;
    name: string;
    departmentId: string | null;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: LeaveWorkflowCountAggregateOutputType | null;
    _min: LeaveWorkflowMinAggregateOutputType | null;
    _max: LeaveWorkflowMaxAggregateOutputType | null;
};
export type GetLeaveWorkflowGroupByPayload<T extends LeaveWorkflowGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeaveWorkflowGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeaveWorkflowGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeaveWorkflowGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeaveWorkflowGroupByOutputType[P]>;
}>>;
export type LeaveWorkflowWhereInput = {
    AND?: Prisma.LeaveWorkflowWhereInput | Prisma.LeaveWorkflowWhereInput[];
    OR?: Prisma.LeaveWorkflowWhereInput[];
    NOT?: Prisma.LeaveWorkflowWhereInput | Prisma.LeaveWorkflowWhereInput[];
    id?: Prisma.UuidFilter<"LeaveWorkflow"> | string;
    name?: Prisma.StringFilter<"LeaveWorkflow"> | string;
    departmentId?: Prisma.UuidNullableFilter<"LeaveWorkflow"> | string | null;
    isActive?: Prisma.BoolFilter<"LeaveWorkflow"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    steps?: Prisma.LeaveWorkflowStepListRelationFilter;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
};
export type LeaveWorkflowOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    department?: Prisma.DepartmentOrderByWithRelationInput;
    steps?: Prisma.LeaveWorkflowStepOrderByRelationAggregateInput;
    leaveRequests?: Prisma.LeaveRequestOrderByRelationAggregateInput;
};
export type LeaveWorkflowWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.LeaveWorkflowWhereInput | Prisma.LeaveWorkflowWhereInput[];
    OR?: Prisma.LeaveWorkflowWhereInput[];
    NOT?: Prisma.LeaveWorkflowWhereInput | Prisma.LeaveWorkflowWhereInput[];
    name?: Prisma.StringFilter<"LeaveWorkflow"> | string;
    departmentId?: Prisma.UuidNullableFilter<"LeaveWorkflow"> | string | null;
    isActive?: Prisma.BoolFilter<"LeaveWorkflow"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
    department?: Prisma.XOR<Prisma.DepartmentNullableScalarRelationFilter, Prisma.DepartmentWhereInput> | null;
    steps?: Prisma.LeaveWorkflowStepListRelationFilter;
    leaveRequests?: Prisma.LeaveRequestListRelationFilter;
}, "id">;
export type LeaveWorkflowOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrderInput | Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.LeaveWorkflowCountOrderByAggregateInput;
    _max?: Prisma.LeaveWorkflowMaxOrderByAggregateInput;
    _min?: Prisma.LeaveWorkflowMinOrderByAggregateInput;
};
export type LeaveWorkflowScalarWhereWithAggregatesInput = {
    AND?: Prisma.LeaveWorkflowScalarWhereWithAggregatesInput | Prisma.LeaveWorkflowScalarWhereWithAggregatesInput[];
    OR?: Prisma.LeaveWorkflowScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LeaveWorkflowScalarWhereWithAggregatesInput | Prisma.LeaveWorkflowScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"LeaveWorkflow"> | string;
    name?: Prisma.StringWithAggregatesFilter<"LeaveWorkflow"> | string;
    departmentId?: Prisma.UuidNullableWithAggregatesFilter<"LeaveWorkflow"> | string | null;
    isActive?: Prisma.BoolWithAggregatesFilter<"LeaveWorkflow"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveWorkflow"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveWorkflow"> | Date | string;
};
export type LeaveWorkflowCreateInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    department?: Prisma.DepartmentCreateNestedOneWithoutLeaveWorkflowsInput;
    steps?: Prisma.LeaveWorkflowStepCreateNestedManyWithoutWorkflowInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowUncheckedCreateInput = {
    id?: string;
    name: string;
    departmentId?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedCreateNestedManyWithoutWorkflowInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    department?: Prisma.DepartmentUpdateOneWithoutLeaveWorkflowsNestedInput;
    steps?: Prisma.LeaveWorkflowStepUpdateManyWithoutWorkflowNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowNestedInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowCreateManyInput = {
    id?: string;
    name: string;
    departmentId?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveWorkflowUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowListRelationFilter = {
    every?: Prisma.LeaveWorkflowWhereInput;
    some?: Prisma.LeaveWorkflowWhereInput;
    none?: Prisma.LeaveWorkflowWhereInput;
};
export type LeaveWorkflowOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LeaveWorkflowCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveWorkflowMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveWorkflowMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    departmentId?: Prisma.SortOrder;
    isActive?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type LeaveWorkflowScalarRelationFilter = {
    is?: Prisma.LeaveWorkflowWhereInput;
    isNot?: Prisma.LeaveWorkflowWhereInput;
};
export type LeaveWorkflowNullableScalarRelationFilter = {
    is?: Prisma.LeaveWorkflowWhereInput | null;
    isNot?: Prisma.LeaveWorkflowWhereInput | null;
};
export type LeaveWorkflowCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput> | Prisma.LeaveWorkflowCreateWithoutDepartmentInput[] | Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput | Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.LeaveWorkflowCreateManyDepartmentInputEnvelope;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
};
export type LeaveWorkflowUncheckedCreateNestedManyWithoutDepartmentInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput> | Prisma.LeaveWorkflowCreateWithoutDepartmentInput[] | Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput | Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput[];
    createMany?: Prisma.LeaveWorkflowCreateManyDepartmentInputEnvelope;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
};
export type LeaveWorkflowUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput> | Prisma.LeaveWorkflowCreateWithoutDepartmentInput[] | Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput | Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.LeaveWorkflowUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.LeaveWorkflowUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.LeaveWorkflowCreateManyDepartmentInputEnvelope;
    set?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.LeaveWorkflowUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.LeaveWorkflowUpdateManyWithWhereWithoutDepartmentInput | Prisma.LeaveWorkflowUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.LeaveWorkflowScalarWhereInput | Prisma.LeaveWorkflowScalarWhereInput[];
};
export type LeaveWorkflowUncheckedUpdateManyWithoutDepartmentNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput> | Prisma.LeaveWorkflowCreateWithoutDepartmentInput[] | Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput[];
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput | Prisma.LeaveWorkflowCreateOrConnectWithoutDepartmentInput[];
    upsert?: Prisma.LeaveWorkflowUpsertWithWhereUniqueWithoutDepartmentInput | Prisma.LeaveWorkflowUpsertWithWhereUniqueWithoutDepartmentInput[];
    createMany?: Prisma.LeaveWorkflowCreateManyDepartmentInputEnvelope;
    set?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowWhereUniqueInput | Prisma.LeaveWorkflowWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowUpdateWithWhereUniqueWithoutDepartmentInput | Prisma.LeaveWorkflowUpdateWithWhereUniqueWithoutDepartmentInput[];
    updateMany?: Prisma.LeaveWorkflowUpdateManyWithWhereWithoutDepartmentInput | Prisma.LeaveWorkflowUpdateManyWithWhereWithoutDepartmentInput[];
    deleteMany?: Prisma.LeaveWorkflowScalarWhereInput | Prisma.LeaveWorkflowScalarWhereInput[];
};
export type LeaveWorkflowCreateNestedOneWithoutStepsInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutStepsInput;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowUpdateOneRequiredWithoutStepsNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutStepsInput>;
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutStepsInput;
    upsert?: Prisma.LeaveWorkflowUpsertWithoutStepsInput;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LeaveWorkflowUpdateToOneWithWhereWithoutStepsInput, Prisma.LeaveWorkflowUpdateWithoutStepsInput>, Prisma.LeaveWorkflowUncheckedUpdateWithoutStepsInput>;
};
export type LeaveWorkflowCreateNestedOneWithoutLeaveRequestsInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutLeaveRequestsInput;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowUpdateOneWithoutLeaveRequestsNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutLeaveRequestsInput>;
    connectOrCreate?: Prisma.LeaveWorkflowCreateOrConnectWithoutLeaveRequestsInput;
    upsert?: Prisma.LeaveWorkflowUpsertWithoutLeaveRequestsInput;
    disconnect?: Prisma.LeaveWorkflowWhereInput | boolean;
    delete?: Prisma.LeaveWorkflowWhereInput | boolean;
    connect?: Prisma.LeaveWorkflowWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.LeaveWorkflowUpdateToOneWithWhereWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUpdateWithoutLeaveRequestsInput>, Prisma.LeaveWorkflowUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type LeaveWorkflowCreateWithoutDepartmentInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steps?: Prisma.LeaveWorkflowStepCreateNestedManyWithoutWorkflowInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowUncheckedCreateWithoutDepartmentInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedCreateNestedManyWithoutWorkflowInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowCreateOrConnectWithoutDepartmentInput = {
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput>;
};
export type LeaveWorkflowCreateManyDepartmentInputEnvelope = {
    data: Prisma.LeaveWorkflowCreateManyDepartmentInput | Prisma.LeaveWorkflowCreateManyDepartmentInput[];
    skipDuplicates?: boolean;
};
export type LeaveWorkflowUpsertWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    update: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutDepartmentInput>;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedCreateWithoutDepartmentInput>;
};
export type LeaveWorkflowUpdateWithWhereUniqueWithoutDepartmentInput = {
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutDepartmentInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutDepartmentInput>;
};
export type LeaveWorkflowUpdateManyWithWhereWithoutDepartmentInput = {
    where: Prisma.LeaveWorkflowScalarWhereInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateManyMutationInput, Prisma.LeaveWorkflowUncheckedUpdateManyWithoutDepartmentInput>;
};
export type LeaveWorkflowScalarWhereInput = {
    AND?: Prisma.LeaveWorkflowScalarWhereInput | Prisma.LeaveWorkflowScalarWhereInput[];
    OR?: Prisma.LeaveWorkflowScalarWhereInput[];
    NOT?: Prisma.LeaveWorkflowScalarWhereInput | Prisma.LeaveWorkflowScalarWhereInput[];
    id?: Prisma.UuidFilter<"LeaveWorkflow"> | string;
    name?: Prisma.StringFilter<"LeaveWorkflow"> | string;
    departmentId?: Prisma.UuidNullableFilter<"LeaveWorkflow"> | string | null;
    isActive?: Prisma.BoolFilter<"LeaveWorkflow"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"LeaveWorkflow"> | Date | string;
};
export type LeaveWorkflowCreateWithoutStepsInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    department?: Prisma.DepartmentCreateNestedOneWithoutLeaveWorkflowsInput;
    leaveRequests?: Prisma.LeaveRequestCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowUncheckedCreateWithoutStepsInput = {
    id?: string;
    name: string;
    departmentId?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowCreateOrConnectWithoutStepsInput = {
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutStepsInput>;
};
export type LeaveWorkflowUpsertWithoutStepsInput = {
    update: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutStepsInput>;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutStepsInput>;
    where?: Prisma.LeaveWorkflowWhereInput;
};
export type LeaveWorkflowUpdateToOneWithWhereWithoutStepsInput = {
    where?: Prisma.LeaveWorkflowWhereInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutStepsInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutStepsInput>;
};
export type LeaveWorkflowUpdateWithoutStepsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    department?: Prisma.DepartmentUpdateOneWithoutLeaveWorkflowsNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowUncheckedUpdateWithoutStepsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowCreateWithoutLeaveRequestsInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    department?: Prisma.DepartmentCreateNestedOneWithoutLeaveWorkflowsInput;
    steps?: Prisma.LeaveWorkflowStepCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowUncheckedCreateWithoutLeaveRequestsInput = {
    id?: string;
    name: string;
    departmentId?: string | null;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedCreateNestedManyWithoutWorkflowInput;
};
export type LeaveWorkflowCreateOrConnectWithoutLeaveRequestsInput = {
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutLeaveRequestsInput>;
};
export type LeaveWorkflowUpsertWithoutLeaveRequestsInput = {
    update: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutLeaveRequestsInput>;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedCreateWithoutLeaveRequestsInput>;
    where?: Prisma.LeaveWorkflowWhereInput;
};
export type LeaveWorkflowUpdateToOneWithWhereWithoutLeaveRequestsInput = {
    where?: Prisma.LeaveWorkflowWhereInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateWithoutLeaveRequestsInput, Prisma.LeaveWorkflowUncheckedUpdateWithoutLeaveRequestsInput>;
};
export type LeaveWorkflowUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    department?: Prisma.DepartmentUpdateOneWithoutLeaveWorkflowsNestedInput;
    steps?: Prisma.LeaveWorkflowStepUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowUncheckedUpdateWithoutLeaveRequestsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    departmentId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowCreateManyDepartmentInput = {
    id?: string;
    name: string;
    isActive?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type LeaveWorkflowUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.LeaveWorkflowStepUpdateManyWithoutWorkflowNestedInput;
    leaveRequests?: Prisma.LeaveRequestUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowUncheckedUpdateWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    steps?: Prisma.LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowNestedInput;
    leaveRequests?: Prisma.LeaveRequestUncheckedUpdateManyWithoutWorkflowNestedInput;
};
export type LeaveWorkflowUncheckedUpdateManyWithoutDepartmentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    isActive?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowCountOutputType = {
    steps: number;
    leaveRequests: number;
};
export type LeaveWorkflowCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    steps?: boolean | LeaveWorkflowCountOutputTypeCountStepsArgs;
    leaveRequests?: boolean | LeaveWorkflowCountOutputTypeCountLeaveRequestsArgs;
};
export type LeaveWorkflowCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowCountOutputTypeSelect<ExtArgs> | null;
};
export type LeaveWorkflowCountOutputTypeCountStepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowStepWhereInput;
};
export type LeaveWorkflowCountOutputTypeCountLeaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveRequestWhereInput;
};
export type LeaveWorkflowSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    departmentId?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
    steps?: boolean | Prisma.LeaveWorkflow$stepsArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.LeaveWorkflow$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaveWorkflowCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflow"]>;
export type LeaveWorkflowSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    departmentId?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflow"]>;
export type LeaveWorkflowSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    departmentId?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflow"]>;
export type LeaveWorkflowSelectScalar = {
    id?: boolean;
    name?: boolean;
    departmentId?: boolean;
    isActive?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type LeaveWorkflowOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "departmentId" | "isActive" | "createdAt" | "updatedAt", ExtArgs["result"]["leaveWorkflow"]>;
export type LeaveWorkflowInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
    steps?: boolean | Prisma.LeaveWorkflow$stepsArgs<ExtArgs>;
    leaveRequests?: boolean | Prisma.LeaveWorkflow$leaveRequestsArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaveWorkflowCountOutputTypeDefaultArgs<ExtArgs>;
};
export type LeaveWorkflowIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
};
export type LeaveWorkflowIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    department?: boolean | Prisma.LeaveWorkflow$departmentArgs<ExtArgs>;
};
export type $LeaveWorkflowPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LeaveWorkflow";
    objects: {
        department: Prisma.$DepartmentPayload<ExtArgs> | null;
        steps: Prisma.$LeaveWorkflowStepPayload<ExtArgs>[];
        leaveRequests: Prisma.$LeaveRequestPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        departmentId: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["leaveWorkflow"]>;
    composites: {};
};
export type LeaveWorkflowGetPayload<S extends boolean | null | undefined | LeaveWorkflowDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload, S>;
export type LeaveWorkflowCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LeaveWorkflowFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeaveWorkflowCountAggregateInputType | true;
};
export interface LeaveWorkflowDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LeaveWorkflow'];
        meta: {
            name: 'LeaveWorkflow';
        };
    };
    findUnique<T extends LeaveWorkflowFindUniqueArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LeaveWorkflowFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LeaveWorkflowFindFirstArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowFindFirstArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LeaveWorkflowFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LeaveWorkflowFindManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LeaveWorkflowCreateArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowCreateArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LeaveWorkflowCreateManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LeaveWorkflowCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LeaveWorkflowDeleteArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowDeleteArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LeaveWorkflowUpdateArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowUpdateArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LeaveWorkflowDeleteManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LeaveWorkflowUpdateManyArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LeaveWorkflowUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LeaveWorkflowUpsertArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowUpsertArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LeaveWorkflowCountArgs>(args?: Prisma.Subset<T, LeaveWorkflowCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeaveWorkflowCountAggregateOutputType> : number>;
    aggregate<T extends LeaveWorkflowAggregateArgs>(args: Prisma.Subset<T, LeaveWorkflowAggregateArgs>): Prisma.PrismaPromise<GetLeaveWorkflowAggregateType<T>>;
    groupBy<T extends LeaveWorkflowGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LeaveWorkflowGroupByArgs['orderBy'];
    } : {
        orderBy?: LeaveWorkflowGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LeaveWorkflowGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaveWorkflowGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LeaveWorkflowFieldRefs;
}
export interface Prisma__LeaveWorkflowClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    department<T extends Prisma.LeaveWorkflow$departmentArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveWorkflow$departmentArgs<ExtArgs>>): Prisma.Prisma__DepartmentClient<runtime.Types.Result.GetResult<Prisma.$DepartmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    steps<T extends Prisma.LeaveWorkflow$stepsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveWorkflow$stepsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    leaveRequests<T extends Prisma.LeaveWorkflow$leaveRequestsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveWorkflow$leaveRequestsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LeaveWorkflowFieldRefs {
    readonly id: Prisma.FieldRef<"LeaveWorkflow", 'String'>;
    readonly name: Prisma.FieldRef<"LeaveWorkflow", 'String'>;
    readonly departmentId: Prisma.FieldRef<"LeaveWorkflow", 'String'>;
    readonly isActive: Prisma.FieldRef<"LeaveWorkflow", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"LeaveWorkflow", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"LeaveWorkflow", 'DateTime'>;
}
export type LeaveWorkflowFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where?: Prisma.LeaveWorkflowWhereInput;
    orderBy?: Prisma.LeaveWorkflowOrderByWithRelationInput | Prisma.LeaveWorkflowOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveWorkflowScalarFieldEnum | Prisma.LeaveWorkflowScalarFieldEnum[];
};
export type LeaveWorkflowFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where?: Prisma.LeaveWorkflowWhereInput;
    orderBy?: Prisma.LeaveWorkflowOrderByWithRelationInput | Prisma.LeaveWorkflowOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveWorkflowScalarFieldEnum | Prisma.LeaveWorkflowScalarFieldEnum[];
};
export type LeaveWorkflowFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where?: Prisma.LeaveWorkflowWhereInput;
    orderBy?: Prisma.LeaveWorkflowOrderByWithRelationInput | Prisma.LeaveWorkflowOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveWorkflowScalarFieldEnum | Prisma.LeaveWorkflowScalarFieldEnum[];
};
export type LeaveWorkflowCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowCreateInput, Prisma.LeaveWorkflowUncheckedCreateInput>;
};
export type LeaveWorkflowCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LeaveWorkflowCreateManyInput | Prisma.LeaveWorkflowCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LeaveWorkflowCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    data: Prisma.LeaveWorkflowCreateManyInput | Prisma.LeaveWorkflowCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LeaveWorkflowIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LeaveWorkflowUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateInput, Prisma.LeaveWorkflowUncheckedUpdateInput>;
    where: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateManyMutationInput, Prisma.LeaveWorkflowUncheckedUpdateManyInput>;
    where?: Prisma.LeaveWorkflowWhereInput;
    limit?: number;
};
export type LeaveWorkflowUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowUpdateManyMutationInput, Prisma.LeaveWorkflowUncheckedUpdateManyInput>;
    where?: Prisma.LeaveWorkflowWhereInput;
    limit?: number;
    include?: Prisma.LeaveWorkflowIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LeaveWorkflowUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowCreateInput, Prisma.LeaveWorkflowUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LeaveWorkflowUpdateInput, Prisma.LeaveWorkflowUncheckedUpdateInput>;
};
export type LeaveWorkflowDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowWhereUniqueInput;
};
export type LeaveWorkflowDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowWhereInput;
    limit?: number;
};
export type LeaveWorkflow$departmentArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DepartmentSelect<ExtArgs> | null;
    omit?: Prisma.DepartmentOmit<ExtArgs> | null;
    include?: Prisma.DepartmentInclude<ExtArgs> | null;
    where?: Prisma.DepartmentWhereInput;
};
export type LeaveWorkflow$stepsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    where?: Prisma.LeaveWorkflowStepWhereInput;
    orderBy?: Prisma.LeaveWorkflowStepOrderByWithRelationInput | Prisma.LeaveWorkflowStepOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowStepWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaveWorkflowStepScalarFieldEnum | Prisma.LeaveWorkflowStepScalarFieldEnum[];
};
export type LeaveWorkflow$leaveRequestsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LeaveWorkflowDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowInclude<ExtArgs> | null;
};
