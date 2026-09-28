import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type LeaveWorkflowStepModel = runtime.Types.Result.DefaultSelection<Prisma.$LeaveWorkflowStepPayload>;
export type AggregateLeaveWorkflowStep = {
    _count: LeaveWorkflowStepCountAggregateOutputType | null;
    _avg: LeaveWorkflowStepAvgAggregateOutputType | null;
    _sum: LeaveWorkflowStepSumAggregateOutputType | null;
    _min: LeaveWorkflowStepMinAggregateOutputType | null;
    _max: LeaveWorkflowStepMaxAggregateOutputType | null;
};
export type LeaveWorkflowStepAvgAggregateOutputType = {
    stepOrder: number | null;
};
export type LeaveWorkflowStepSumAggregateOutputType = {
    stepOrder: number | null;
};
export type LeaveWorkflowStepMinAggregateOutputType = {
    id: string | null;
    workflowId: string | null;
    approverRoleId: string | null;
    stepOrder: number | null;
    isRequired: boolean | null;
    createdAt: Date | null;
};
export type LeaveWorkflowStepMaxAggregateOutputType = {
    id: string | null;
    workflowId: string | null;
    approverRoleId: string | null;
    stepOrder: number | null;
    isRequired: boolean | null;
    createdAt: Date | null;
};
export type LeaveWorkflowStepCountAggregateOutputType = {
    id: number;
    workflowId: number;
    approverRoleId: number;
    stepOrder: number;
    isRequired: number;
    createdAt: number;
    _all: number;
};
export type LeaveWorkflowStepAvgAggregateInputType = {
    stepOrder?: true;
};
export type LeaveWorkflowStepSumAggregateInputType = {
    stepOrder?: true;
};
export type LeaveWorkflowStepMinAggregateInputType = {
    id?: true;
    workflowId?: true;
    approverRoleId?: true;
    stepOrder?: true;
    isRequired?: true;
    createdAt?: true;
};
export type LeaveWorkflowStepMaxAggregateInputType = {
    id?: true;
    workflowId?: true;
    approverRoleId?: true;
    stepOrder?: true;
    isRequired?: true;
    createdAt?: true;
};
export type LeaveWorkflowStepCountAggregateInputType = {
    id?: true;
    workflowId?: true;
    approverRoleId?: true;
    stepOrder?: true;
    isRequired?: true;
    createdAt?: true;
    _all?: true;
};
export type LeaveWorkflowStepAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowStepWhereInput;
    orderBy?: Prisma.LeaveWorkflowStepOrderByWithRelationInput | Prisma.LeaveWorkflowStepOrderByWithRelationInput[];
    cursor?: Prisma.LeaveWorkflowStepWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LeaveWorkflowStepCountAggregateInputType;
    _avg?: LeaveWorkflowStepAvgAggregateInputType;
    _sum?: LeaveWorkflowStepSumAggregateInputType;
    _min?: LeaveWorkflowStepMinAggregateInputType;
    _max?: LeaveWorkflowStepMaxAggregateInputType;
};
export type GetLeaveWorkflowStepAggregateType<T extends LeaveWorkflowStepAggregateArgs> = {
    [P in keyof T & keyof AggregateLeaveWorkflowStep]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeaveWorkflowStep[P]> : Prisma.GetScalarType<T[P], AggregateLeaveWorkflowStep[P]>;
};
export type LeaveWorkflowStepGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowStepWhereInput;
    orderBy?: Prisma.LeaveWorkflowStepOrderByWithAggregationInput | Prisma.LeaveWorkflowStepOrderByWithAggregationInput[];
    by: Prisma.LeaveWorkflowStepScalarFieldEnum[] | Prisma.LeaveWorkflowStepScalarFieldEnum;
    having?: Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeaveWorkflowStepCountAggregateInputType | true;
    _avg?: LeaveWorkflowStepAvgAggregateInputType;
    _sum?: LeaveWorkflowStepSumAggregateInputType;
    _min?: LeaveWorkflowStepMinAggregateInputType;
    _max?: LeaveWorkflowStepMaxAggregateInputType;
};
export type LeaveWorkflowStepGroupByOutputType = {
    id: string;
    workflowId: string;
    approverRoleId: string;
    stepOrder: number;
    isRequired: boolean;
    createdAt: Date;
    _count: LeaveWorkflowStepCountAggregateOutputType | null;
    _avg: LeaveWorkflowStepAvgAggregateOutputType | null;
    _sum: LeaveWorkflowStepSumAggregateOutputType | null;
    _min: LeaveWorkflowStepMinAggregateOutputType | null;
    _max: LeaveWorkflowStepMaxAggregateOutputType | null;
};
export type GetLeaveWorkflowStepGroupByPayload<T extends LeaveWorkflowStepGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeaveWorkflowStepGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeaveWorkflowStepGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeaveWorkflowStepGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeaveWorkflowStepGroupByOutputType[P]>;
}>>;
export type LeaveWorkflowStepWhereInput = {
    AND?: Prisma.LeaveWorkflowStepWhereInput | Prisma.LeaveWorkflowStepWhereInput[];
    OR?: Prisma.LeaveWorkflowStepWhereInput[];
    NOT?: Prisma.LeaveWorkflowStepWhereInput | Prisma.LeaveWorkflowStepWhereInput[];
    id?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    workflowId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    approverRoleId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    stepOrder?: Prisma.IntFilter<"LeaveWorkflowStep"> | number;
    isRequired?: Prisma.BoolFilter<"LeaveWorkflowStep"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflowStep"> | Date | string;
    workflow?: Prisma.XOR<Prisma.LeaveWorkflowScalarRelationFilter, Prisma.LeaveWorkflowWhereInput>;
    approverRole?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
};
export type LeaveWorkflowStepOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    workflowId?: Prisma.SortOrder;
    approverRoleId?: Prisma.SortOrder;
    stepOrder?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    workflow?: Prisma.LeaveWorkflowOrderByWithRelationInput;
    approverRole?: Prisma.RoleOrderByWithRelationInput;
};
export type LeaveWorkflowStepWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    workflowId_stepOrder?: Prisma.LeaveWorkflowStepWorkflowIdStepOrderCompoundUniqueInput;
    AND?: Prisma.LeaveWorkflowStepWhereInput | Prisma.LeaveWorkflowStepWhereInput[];
    OR?: Prisma.LeaveWorkflowStepWhereInput[];
    NOT?: Prisma.LeaveWorkflowStepWhereInput | Prisma.LeaveWorkflowStepWhereInput[];
    workflowId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    approverRoleId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    stepOrder?: Prisma.IntFilter<"LeaveWorkflowStep"> | number;
    isRequired?: Prisma.BoolFilter<"LeaveWorkflowStep"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflowStep"> | Date | string;
    workflow?: Prisma.XOR<Prisma.LeaveWorkflowScalarRelationFilter, Prisma.LeaveWorkflowWhereInput>;
    approverRole?: Prisma.XOR<Prisma.RoleScalarRelationFilter, Prisma.RoleWhereInput>;
}, "id" | "workflowId_stepOrder">;
export type LeaveWorkflowStepOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    workflowId?: Prisma.SortOrder;
    approverRoleId?: Prisma.SortOrder;
    stepOrder?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.LeaveWorkflowStepCountOrderByAggregateInput;
    _avg?: Prisma.LeaveWorkflowStepAvgOrderByAggregateInput;
    _max?: Prisma.LeaveWorkflowStepMaxOrderByAggregateInput;
    _min?: Prisma.LeaveWorkflowStepMinOrderByAggregateInput;
    _sum?: Prisma.LeaveWorkflowStepSumOrderByAggregateInput;
};
export type LeaveWorkflowStepScalarWhereWithAggregatesInput = {
    AND?: Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput | Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput[];
    OR?: Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput[];
    NOT?: Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput | Prisma.LeaveWorkflowStepScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"LeaveWorkflowStep"> | string;
    workflowId?: Prisma.UuidWithAggregatesFilter<"LeaveWorkflowStep"> | string;
    approverRoleId?: Prisma.UuidWithAggregatesFilter<"LeaveWorkflowStep"> | string;
    stepOrder?: Prisma.IntWithAggregatesFilter<"LeaveWorkflowStep"> | number;
    isRequired?: Prisma.BoolWithAggregatesFilter<"LeaveWorkflowStep"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"LeaveWorkflowStep"> | Date | string;
};
export type LeaveWorkflowStepCreateInput = {
    id?: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
    workflow: Prisma.LeaveWorkflowCreateNestedOneWithoutStepsInput;
    approverRole: Prisma.RoleCreateNestedOneWithoutLeaveWorkflowStepsInput;
};
export type LeaveWorkflowStepUncheckedCreateInput = {
    id?: string;
    workflowId: string;
    approverRoleId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workflow?: Prisma.LeaveWorkflowUpdateOneRequiredWithoutStepsNestedInput;
    approverRole?: Prisma.RoleUpdateOneRequiredWithoutLeaveWorkflowStepsNestedInput;
};
export type LeaveWorkflowStepUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workflowId?: Prisma.StringFieldUpdateOperationsInput | string;
    approverRoleId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepCreateManyInput = {
    id?: string;
    workflowId: string;
    approverRoleId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workflowId?: Prisma.StringFieldUpdateOperationsInput | string;
    approverRoleId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepListRelationFilter = {
    every?: Prisma.LeaveWorkflowStepWhereInput;
    some?: Prisma.LeaveWorkflowStepWhereInput;
    none?: Prisma.LeaveWorkflowStepWhereInput;
};
export type LeaveWorkflowStepOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type LeaveWorkflowStepWorkflowIdStepOrderCompoundUniqueInput = {
    workflowId: string;
    stepOrder: number;
};
export type LeaveWorkflowStepCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    workflowId?: Prisma.SortOrder;
    approverRoleId?: Prisma.SortOrder;
    stepOrder?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeaveWorkflowStepAvgOrderByAggregateInput = {
    stepOrder?: Prisma.SortOrder;
};
export type LeaveWorkflowStepMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    workflowId?: Prisma.SortOrder;
    approverRoleId?: Prisma.SortOrder;
    stepOrder?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeaveWorkflowStepMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    workflowId?: Prisma.SortOrder;
    approverRoleId?: Prisma.SortOrder;
    stepOrder?: Prisma.SortOrder;
    isRequired?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type LeaveWorkflowStepSumOrderByAggregateInput = {
    stepOrder?: Prisma.SortOrder;
};
export type LeaveWorkflowStepCreateNestedManyWithoutApproverRoleInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput> | Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyApproverRoleInputEnvelope;
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
};
export type LeaveWorkflowStepUncheckedCreateNestedManyWithoutApproverRoleInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput> | Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyApproverRoleInputEnvelope;
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
};
export type LeaveWorkflowStepUpdateManyWithoutApproverRoleNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput> | Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput[];
    upsert?: Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutApproverRoleInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyApproverRoleInputEnvelope;
    set?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutApproverRoleInput[];
    updateMany?: Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutApproverRoleInput[];
    deleteMany?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
};
export type LeaveWorkflowStepUncheckedUpdateManyWithoutApproverRoleNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput> | Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput[];
    upsert?: Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutApproverRoleInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyApproverRoleInputEnvelope;
    set?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutApproverRoleInput[];
    updateMany?: Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutApproverRoleInput | Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutApproverRoleInput[];
    deleteMany?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
};
export type LeaveWorkflowStepCreateNestedManyWithoutWorkflowInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput> | Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyWorkflowInputEnvelope;
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
};
export type LeaveWorkflowStepUncheckedCreateNestedManyWithoutWorkflowInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput> | Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyWorkflowInputEnvelope;
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
};
export type LeaveWorkflowStepUpdateManyWithoutWorkflowNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput> | Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput[];
    upsert?: Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutWorkflowInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyWorkflowInputEnvelope;
    set?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutWorkflowInput[];
    updateMany?: Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutWorkflowInput[];
    deleteMany?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
};
export type LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowNestedInput = {
    create?: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput> | Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput[] | Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput[];
    connectOrCreate?: Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput | Prisma.LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput[];
    upsert?: Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpsertWithWhereUniqueWithoutWorkflowInput[];
    createMany?: Prisma.LeaveWorkflowStepCreateManyWorkflowInputEnvelope;
    set?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    disconnect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    delete?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    connect?: Prisma.LeaveWorkflowStepWhereUniqueInput | Prisma.LeaveWorkflowStepWhereUniqueInput[];
    update?: Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpdateWithWhereUniqueWithoutWorkflowInput[];
    updateMany?: Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutWorkflowInput | Prisma.LeaveWorkflowStepUpdateManyWithWhereWithoutWorkflowInput[];
    deleteMany?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
};
export type LeaveWorkflowStepCreateWithoutApproverRoleInput = {
    id?: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
    workflow: Prisma.LeaveWorkflowCreateNestedOneWithoutStepsInput;
};
export type LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput = {
    id?: string;
    workflowId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepCreateOrConnectWithoutApproverRoleInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput>;
};
export type LeaveWorkflowStepCreateManyApproverRoleInputEnvelope = {
    data: Prisma.LeaveWorkflowStepCreateManyApproverRoleInput | Prisma.LeaveWorkflowStepCreateManyApproverRoleInput[];
    skipDuplicates?: boolean;
};
export type LeaveWorkflowStepUpsertWithWhereUniqueWithoutApproverRoleInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    update: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedUpdateWithoutApproverRoleInput>;
    create: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutApproverRoleInput>;
};
export type LeaveWorkflowStepUpdateWithWhereUniqueWithoutApproverRoleInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateWithoutApproverRoleInput, Prisma.LeaveWorkflowStepUncheckedUpdateWithoutApproverRoleInput>;
};
export type LeaveWorkflowStepUpdateManyWithWhereWithoutApproverRoleInput = {
    where: Prisma.LeaveWorkflowStepScalarWhereInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateManyMutationInput, Prisma.LeaveWorkflowStepUncheckedUpdateManyWithoutApproverRoleInput>;
};
export type LeaveWorkflowStepScalarWhereInput = {
    AND?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
    OR?: Prisma.LeaveWorkflowStepScalarWhereInput[];
    NOT?: Prisma.LeaveWorkflowStepScalarWhereInput | Prisma.LeaveWorkflowStepScalarWhereInput[];
    id?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    workflowId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    approverRoleId?: Prisma.UuidFilter<"LeaveWorkflowStep"> | string;
    stepOrder?: Prisma.IntFilter<"LeaveWorkflowStep"> | number;
    isRequired?: Prisma.BoolFilter<"LeaveWorkflowStep"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"LeaveWorkflowStep"> | Date | string;
};
export type LeaveWorkflowStepCreateWithoutWorkflowInput = {
    id?: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
    approverRole: Prisma.RoleCreateNestedOneWithoutLeaveWorkflowStepsInput;
};
export type LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput = {
    id?: string;
    approverRoleId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepCreateOrConnectWithoutWorkflowInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput>;
};
export type LeaveWorkflowStepCreateManyWorkflowInputEnvelope = {
    data: Prisma.LeaveWorkflowStepCreateManyWorkflowInput | Prisma.LeaveWorkflowStepCreateManyWorkflowInput[];
    skipDuplicates?: boolean;
};
export type LeaveWorkflowStepUpsertWithWhereUniqueWithoutWorkflowInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    update: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedUpdateWithoutWorkflowInput>;
    create: Prisma.XOR<Prisma.LeaveWorkflowStepCreateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedCreateWithoutWorkflowInput>;
};
export type LeaveWorkflowStepUpdateWithWhereUniqueWithoutWorkflowInput = {
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateWithoutWorkflowInput, Prisma.LeaveWorkflowStepUncheckedUpdateWithoutWorkflowInput>;
};
export type LeaveWorkflowStepUpdateManyWithWhereWithoutWorkflowInput = {
    where: Prisma.LeaveWorkflowStepScalarWhereInput;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateManyMutationInput, Prisma.LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowInput>;
};
export type LeaveWorkflowStepCreateManyApproverRoleInput = {
    id?: string;
    workflowId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepUpdateWithoutApproverRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workflow?: Prisma.LeaveWorkflowUpdateOneRequiredWithoutStepsNestedInput;
};
export type LeaveWorkflowStepUncheckedUpdateWithoutApproverRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workflowId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepUncheckedUpdateManyWithoutApproverRoleInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    workflowId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepCreateManyWorkflowInput = {
    id?: string;
    approverRoleId: string;
    stepOrder: number;
    isRequired?: boolean;
    createdAt?: Date | string;
};
export type LeaveWorkflowStepUpdateWithoutWorkflowInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    approverRole?: Prisma.RoleUpdateOneRequiredWithoutLeaveWorkflowStepsNestedInput;
};
export type LeaveWorkflowStepUncheckedUpdateWithoutWorkflowInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approverRoleId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepUncheckedUpdateManyWithoutWorkflowInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    approverRoleId?: Prisma.StringFieldUpdateOperationsInput | string;
    stepOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    isRequired?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type LeaveWorkflowStepSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    workflowId?: boolean;
    approverRoleId?: boolean;
    stepOrder?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflowStep"]>;
export type LeaveWorkflowStepSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    workflowId?: boolean;
    approverRoleId?: boolean;
    stepOrder?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflowStep"]>;
export type LeaveWorkflowStepSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    workflowId?: boolean;
    approverRoleId?: boolean;
    stepOrder?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leaveWorkflowStep"]>;
export type LeaveWorkflowStepSelectScalar = {
    id?: boolean;
    workflowId?: boolean;
    approverRoleId?: boolean;
    stepOrder?: boolean;
    isRequired?: boolean;
    createdAt?: boolean;
};
export type LeaveWorkflowStepOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "workflowId" | "approverRoleId" | "stepOrder" | "isRequired" | "createdAt", ExtArgs["result"]["leaveWorkflowStep"]>;
export type LeaveWorkflowStepInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
};
export type LeaveWorkflowStepIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
};
export type LeaveWorkflowStepIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    workflow?: boolean | Prisma.LeaveWorkflowDefaultArgs<ExtArgs>;
    approverRole?: boolean | Prisma.RoleDefaultArgs<ExtArgs>;
};
export type $LeaveWorkflowStepPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "LeaveWorkflowStep";
    objects: {
        workflow: Prisma.$LeaveWorkflowPayload<ExtArgs>;
        approverRole: Prisma.$RolePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        workflowId: string;
        approverRoleId: string;
        stepOrder: number;
        isRequired: boolean;
        createdAt: Date;
    }, ExtArgs["result"]["leaveWorkflowStep"]>;
    composites: {};
};
export type LeaveWorkflowStepGetPayload<S extends boolean | null | undefined | LeaveWorkflowStepDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload, S>;
export type LeaveWorkflowStepCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<LeaveWorkflowStepFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeaveWorkflowStepCountAggregateInputType | true;
};
export interface LeaveWorkflowStepDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['LeaveWorkflowStep'];
        meta: {
            name: 'LeaveWorkflowStep';
        };
    };
    findUnique<T extends LeaveWorkflowStepFindUniqueArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepFindUniqueArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends LeaveWorkflowStepFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends LeaveWorkflowStepFindFirstArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepFindFirstArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends LeaveWorkflowStepFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends LeaveWorkflowStepFindManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends LeaveWorkflowStepCreateArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepCreateArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends LeaveWorkflowStepCreateManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends LeaveWorkflowStepCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends LeaveWorkflowStepDeleteArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepDeleteArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends LeaveWorkflowStepUpdateArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepUpdateArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends LeaveWorkflowStepDeleteManyArgs>(args?: Prisma.SelectSubset<T, LeaveWorkflowStepDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends LeaveWorkflowStepUpdateManyArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends LeaveWorkflowStepUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends LeaveWorkflowStepUpsertArgs>(args: Prisma.SelectSubset<T, LeaveWorkflowStepUpsertArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowStepClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowStepPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends LeaveWorkflowStepCountArgs>(args?: Prisma.Subset<T, LeaveWorkflowStepCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeaveWorkflowStepCountAggregateOutputType> : number>;
    aggregate<T extends LeaveWorkflowStepAggregateArgs>(args: Prisma.Subset<T, LeaveWorkflowStepAggregateArgs>): Prisma.PrismaPromise<GetLeaveWorkflowStepAggregateType<T>>;
    groupBy<T extends LeaveWorkflowStepGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: LeaveWorkflowStepGroupByArgs['orderBy'];
    } : {
        orderBy?: LeaveWorkflowStepGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, LeaveWorkflowStepGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaveWorkflowStepGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: LeaveWorkflowStepFieldRefs;
}
export interface Prisma__LeaveWorkflowStepClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    workflow<T extends Prisma.LeaveWorkflowDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.LeaveWorkflowDefaultArgs<ExtArgs>>): Prisma.Prisma__LeaveWorkflowClient<runtime.Types.Result.GetResult<Prisma.$LeaveWorkflowPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    approverRole<T extends Prisma.RoleDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RoleDefaultArgs<ExtArgs>>): Prisma.Prisma__RoleClient<runtime.Types.Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface LeaveWorkflowStepFieldRefs {
    readonly id: Prisma.FieldRef<"LeaveWorkflowStep", 'String'>;
    readonly workflowId: Prisma.FieldRef<"LeaveWorkflowStep", 'String'>;
    readonly approverRoleId: Prisma.FieldRef<"LeaveWorkflowStep", 'String'>;
    readonly stepOrder: Prisma.FieldRef<"LeaveWorkflowStep", 'Int'>;
    readonly isRequired: Prisma.FieldRef<"LeaveWorkflowStep", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"LeaveWorkflowStep", 'DateTime'>;
}
export type LeaveWorkflowStepFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
};
export type LeaveWorkflowStepFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
};
export type LeaveWorkflowStepFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LeaveWorkflowStepFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LeaveWorkflowStepFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type LeaveWorkflowStepCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepCreateInput, Prisma.LeaveWorkflowStepUncheckedCreateInput>;
};
export type LeaveWorkflowStepCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.LeaveWorkflowStepCreateManyInput | Prisma.LeaveWorkflowStepCreateManyInput[];
    skipDuplicates?: boolean;
};
export type LeaveWorkflowStepCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    data: Prisma.LeaveWorkflowStepCreateManyInput | Prisma.LeaveWorkflowStepCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.LeaveWorkflowStepIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type LeaveWorkflowStepUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateInput, Prisma.LeaveWorkflowStepUncheckedUpdateInput>;
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
};
export type LeaveWorkflowStepUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateManyMutationInput, Prisma.LeaveWorkflowStepUncheckedUpdateManyInput>;
    where?: Prisma.LeaveWorkflowStepWhereInput;
    limit?: number;
};
export type LeaveWorkflowStepUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateManyMutationInput, Prisma.LeaveWorkflowStepUncheckedUpdateManyInput>;
    where?: Prisma.LeaveWorkflowStepWhereInput;
    limit?: number;
    include?: Prisma.LeaveWorkflowStepIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type LeaveWorkflowStepUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
    create: Prisma.XOR<Prisma.LeaveWorkflowStepCreateInput, Prisma.LeaveWorkflowStepUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.LeaveWorkflowStepUpdateInput, Prisma.LeaveWorkflowStepUncheckedUpdateInput>;
};
export type LeaveWorkflowStepDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
    where: Prisma.LeaveWorkflowStepWhereUniqueInput;
};
export type LeaveWorkflowStepDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.LeaveWorkflowStepWhereInput;
    limit?: number;
};
export type LeaveWorkflowStepDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveWorkflowStepSelect<ExtArgs> | null;
    omit?: Prisma.LeaveWorkflowStepOmit<ExtArgs> | null;
    include?: Prisma.LeaveWorkflowStepInclude<ExtArgs> | null;
};
