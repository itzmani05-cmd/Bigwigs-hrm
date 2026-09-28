import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ProjectTargetModel = runtime.Types.Result.DefaultSelection<Prisma.$ProjectTargetPayload>;
export type AggregateProjectTarget = {
    _count: ProjectTargetCountAggregateOutputType | null;
    _avg: ProjectTargetAvgAggregateOutputType | null;
    _sum: ProjectTargetSumAggregateOutputType | null;
    _min: ProjectTargetMinAggregateOutputType | null;
    _max: ProjectTargetMaxAggregateOutputType | null;
};
export type ProjectTargetAvgAggregateOutputType = {
    targetValue: runtime.Decimal | null;
    currentValue: runtime.Decimal | null;
};
export type ProjectTargetSumAggregateOutputType = {
    targetValue: runtime.Decimal | null;
    currentValue: runtime.Decimal | null;
};
export type ProjectTargetMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    title: string | null;
    description: string | null;
    targetValue: runtime.Decimal | null;
    currentValue: runtime.Decimal | null;
    unit: string | null;
    startDate: Date | null;
    dueDate: Date | null;
    status: $Enums.ProjectTargetStatus | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProjectTargetMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    title: string | null;
    description: string | null;
    targetValue: runtime.Decimal | null;
    currentValue: runtime.Decimal | null;
    unit: string | null;
    startDate: Date | null;
    dueDate: Date | null;
    status: $Enums.ProjectTargetStatus | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ProjectTargetCountAggregateOutputType = {
    id: number;
    projectId: number;
    title: number;
    description: number;
    targetValue: number;
    currentValue: number;
    unit: number;
    startDate: number;
    dueDate: number;
    status: number;
    createdBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ProjectTargetAvgAggregateInputType = {
    targetValue?: true;
    currentValue?: true;
};
export type ProjectTargetSumAggregateInputType = {
    targetValue?: true;
    currentValue?: true;
};
export type ProjectTargetMinAggregateInputType = {
    id?: true;
    projectId?: true;
    title?: true;
    description?: true;
    targetValue?: true;
    currentValue?: true;
    unit?: true;
    startDate?: true;
    dueDate?: true;
    status?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProjectTargetMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    title?: true;
    description?: true;
    targetValue?: true;
    currentValue?: true;
    unit?: true;
    startDate?: true;
    dueDate?: true;
    status?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ProjectTargetCountAggregateInputType = {
    id?: true;
    projectId?: true;
    title?: true;
    description?: true;
    targetValue?: true;
    currentValue?: true;
    unit?: true;
    startDate?: true;
    dueDate?: true;
    status?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ProjectTargetAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectTargetWhereInput;
    orderBy?: Prisma.ProjectTargetOrderByWithRelationInput | Prisma.ProjectTargetOrderByWithRelationInput[];
    cursor?: Prisma.ProjectTargetWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ProjectTargetCountAggregateInputType;
    _avg?: ProjectTargetAvgAggregateInputType;
    _sum?: ProjectTargetSumAggregateInputType;
    _min?: ProjectTargetMinAggregateInputType;
    _max?: ProjectTargetMaxAggregateInputType;
};
export type GetProjectTargetAggregateType<T extends ProjectTargetAggregateArgs> = {
    [P in keyof T & keyof AggregateProjectTarget]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateProjectTarget[P]> : Prisma.GetScalarType<T[P], AggregateProjectTarget[P]>;
};
export type ProjectTargetGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectTargetWhereInput;
    orderBy?: Prisma.ProjectTargetOrderByWithAggregationInput | Prisma.ProjectTargetOrderByWithAggregationInput[];
    by: Prisma.ProjectTargetScalarFieldEnum[] | Prisma.ProjectTargetScalarFieldEnum;
    having?: Prisma.ProjectTargetScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ProjectTargetCountAggregateInputType | true;
    _avg?: ProjectTargetAvgAggregateInputType;
    _sum?: ProjectTargetSumAggregateInputType;
    _min?: ProjectTargetMinAggregateInputType;
    _max?: ProjectTargetMaxAggregateInputType;
};
export type ProjectTargetGroupByOutputType = {
    id: string;
    projectId: string;
    title: string;
    description: string | null;
    targetValue: runtime.Decimal;
    currentValue: runtime.Decimal;
    unit: string | null;
    startDate: Date | null;
    dueDate: Date | null;
    status: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    _count: ProjectTargetCountAggregateOutputType | null;
    _avg: ProjectTargetAvgAggregateOutputType | null;
    _sum: ProjectTargetSumAggregateOutputType | null;
    _min: ProjectTargetMinAggregateOutputType | null;
    _max: ProjectTargetMaxAggregateOutputType | null;
};
export type GetProjectTargetGroupByPayload<T extends ProjectTargetGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ProjectTargetGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ProjectTargetGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ProjectTargetGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ProjectTargetGroupByOutputType[P]>;
}>>;
export type ProjectTargetWhereInput = {
    AND?: Prisma.ProjectTargetWhereInput | Prisma.ProjectTargetWhereInput[];
    OR?: Prisma.ProjectTargetWhereInput[];
    NOT?: Prisma.ProjectTargetWhereInput | Prisma.ProjectTargetWhereInput[];
    id?: Prisma.UuidFilter<"ProjectTarget"> | string;
    projectId?: Prisma.UuidFilter<"ProjectTarget"> | string;
    title?: Prisma.StringFilter<"ProjectTarget"> | string;
    description?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    targetValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    startDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFilter<"ProjectTarget"> | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.UuidFilter<"ProjectTarget"> | string;
    createdAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
};
export type ProjectTargetOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrderInput | Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
};
export type ProjectTargetWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ProjectTargetWhereInput | Prisma.ProjectTargetWhereInput[];
    OR?: Prisma.ProjectTargetWhereInput[];
    NOT?: Prisma.ProjectTargetWhereInput | Prisma.ProjectTargetWhereInput[];
    projectId?: Prisma.UuidFilter<"ProjectTarget"> | string;
    title?: Prisma.StringFilter<"ProjectTarget"> | string;
    description?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    targetValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    startDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFilter<"ProjectTarget"> | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.UuidFilter<"ProjectTarget"> | string;
    createdAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
}, "id">;
export type ProjectTargetOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrderInput | Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ProjectTargetCountOrderByAggregateInput;
    _avg?: Prisma.ProjectTargetAvgOrderByAggregateInput;
    _max?: Prisma.ProjectTargetMaxOrderByAggregateInput;
    _min?: Prisma.ProjectTargetMinOrderByAggregateInput;
    _sum?: Prisma.ProjectTargetSumOrderByAggregateInput;
};
export type ProjectTargetScalarWhereWithAggregatesInput = {
    AND?: Prisma.ProjectTargetScalarWhereWithAggregatesInput | Prisma.ProjectTargetScalarWhereWithAggregatesInput[];
    OR?: Prisma.ProjectTargetScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ProjectTargetScalarWhereWithAggregatesInput | Prisma.ProjectTargetScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ProjectTarget"> | string;
    projectId?: Prisma.UuidWithAggregatesFilter<"ProjectTarget"> | string;
    title?: Prisma.StringWithAggregatesFilter<"ProjectTarget"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"ProjectTarget"> | string | null;
    targetValue?: Prisma.DecimalWithAggregatesFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalWithAggregatesFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.StringNullableWithAggregatesFilter<"ProjectTarget"> | string | null;
    startDate?: Prisma.DateTimeNullableWithAggregatesFilter<"ProjectTarget"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableWithAggregatesFilter<"ProjectTarget"> | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusWithAggregatesFilter<"ProjectTarget"> | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.UuidWithAggregatesFilter<"ProjectTarget"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ProjectTarget"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ProjectTarget"> | Date | string;
};
export type ProjectTargetCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutTargetsInput;
};
export type ProjectTargetUncheckedCreateInput = {
    id?: string;
    projectId: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectTargetUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutTargetsNestedInput;
};
export type ProjectTargetUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetCreateManyInput = {
    id?: string;
    projectId: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectTargetUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetListRelationFilter = {
    every?: Prisma.ProjectTargetWhereInput;
    some?: Prisma.ProjectTargetWhereInput;
    none?: Prisma.ProjectTargetWhereInput;
};
export type ProjectTargetOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ProjectTargetCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectTargetAvgOrderByAggregateInput = {
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
};
export type ProjectTargetMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectTargetMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
    unit?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ProjectTargetSumOrderByAggregateInput = {
    targetValue?: Prisma.SortOrder;
    currentValue?: Prisma.SortOrder;
};
export type ProjectTargetCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput> | Prisma.ProjectTargetCreateWithoutProjectInput[] | Prisma.ProjectTargetUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectTargetCreateOrConnectWithoutProjectInput | Prisma.ProjectTargetCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.ProjectTargetCreateManyProjectInputEnvelope;
    connect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
};
export type ProjectTargetUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput> | Prisma.ProjectTargetCreateWithoutProjectInput[] | Prisma.ProjectTargetUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectTargetCreateOrConnectWithoutProjectInput | Prisma.ProjectTargetCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.ProjectTargetCreateManyProjectInputEnvelope;
    connect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
};
export type ProjectTargetUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput> | Prisma.ProjectTargetCreateWithoutProjectInput[] | Prisma.ProjectTargetUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectTargetCreateOrConnectWithoutProjectInput | Prisma.ProjectTargetCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.ProjectTargetUpsertWithWhereUniqueWithoutProjectInput | Prisma.ProjectTargetUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.ProjectTargetCreateManyProjectInputEnvelope;
    set?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    disconnect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    delete?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    connect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    update?: Prisma.ProjectTargetUpdateWithWhereUniqueWithoutProjectInput | Prisma.ProjectTargetUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.ProjectTargetUpdateManyWithWhereWithoutProjectInput | Prisma.ProjectTargetUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.ProjectTargetScalarWhereInput | Prisma.ProjectTargetScalarWhereInput[];
};
export type ProjectTargetUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput> | Prisma.ProjectTargetCreateWithoutProjectInput[] | Prisma.ProjectTargetUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.ProjectTargetCreateOrConnectWithoutProjectInput | Prisma.ProjectTargetCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.ProjectTargetUpsertWithWhereUniqueWithoutProjectInput | Prisma.ProjectTargetUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.ProjectTargetCreateManyProjectInputEnvelope;
    set?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    disconnect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    delete?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    connect?: Prisma.ProjectTargetWhereUniqueInput | Prisma.ProjectTargetWhereUniqueInput[];
    update?: Prisma.ProjectTargetUpdateWithWhereUniqueWithoutProjectInput | Prisma.ProjectTargetUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.ProjectTargetUpdateManyWithWhereWithoutProjectInput | Prisma.ProjectTargetUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.ProjectTargetScalarWhereInput | Prisma.ProjectTargetScalarWhereInput[];
};
export type EnumProjectTargetStatusFieldUpdateOperationsInput = {
    set?: $Enums.ProjectTargetStatus;
};
export type ProjectTargetCreateWithoutProjectInput = {
    id?: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectTargetUncheckedCreateWithoutProjectInput = {
    id?: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectTargetCreateOrConnectWithoutProjectInput = {
    where: Prisma.ProjectTargetWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput>;
};
export type ProjectTargetCreateManyProjectInputEnvelope = {
    data: Prisma.ProjectTargetCreateManyProjectInput | Prisma.ProjectTargetCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type ProjectTargetUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.ProjectTargetWhereUniqueInput;
    update: Prisma.XOR<Prisma.ProjectTargetUpdateWithoutProjectInput, Prisma.ProjectTargetUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.ProjectTargetCreateWithoutProjectInput, Prisma.ProjectTargetUncheckedCreateWithoutProjectInput>;
};
export type ProjectTargetUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.ProjectTargetWhereUniqueInput;
    data: Prisma.XOR<Prisma.ProjectTargetUpdateWithoutProjectInput, Prisma.ProjectTargetUncheckedUpdateWithoutProjectInput>;
};
export type ProjectTargetUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.ProjectTargetScalarWhereInput;
    data: Prisma.XOR<Prisma.ProjectTargetUpdateManyMutationInput, Prisma.ProjectTargetUncheckedUpdateManyWithoutProjectInput>;
};
export type ProjectTargetScalarWhereInput = {
    AND?: Prisma.ProjectTargetScalarWhereInput | Prisma.ProjectTargetScalarWhereInput[];
    OR?: Prisma.ProjectTargetScalarWhereInput[];
    NOT?: Prisma.ProjectTargetScalarWhereInput | Prisma.ProjectTargetScalarWhereInput[];
    id?: Prisma.UuidFilter<"ProjectTarget"> | string;
    projectId?: Prisma.UuidFilter<"ProjectTarget"> | string;
    title?: Prisma.StringFilter<"ProjectTarget"> | string;
    description?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    targetValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFilter<"ProjectTarget"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.StringNullableFilter<"ProjectTarget"> | string | null;
    startDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"ProjectTarget"> | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFilter<"ProjectTarget"> | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.UuidFilter<"ProjectTarget"> | string;
    createdAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ProjectTarget"> | Date | string;
};
export type ProjectTargetCreateManyProjectInput = {
    id?: string;
    title: string;
    description?: string | null;
    targetValue: runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: string | null;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    status?: $Enums.ProjectTargetStatus;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ProjectTargetUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    targetValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    currentValue?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unit?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumProjectTargetStatusFieldUpdateOperationsInput | $Enums.ProjectTargetStatus;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ProjectTargetSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    title?: boolean;
    description?: boolean;
    targetValue?: boolean;
    currentValue?: boolean;
    unit?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    status?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectTarget"]>;
export type ProjectTargetSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    title?: boolean;
    description?: boolean;
    targetValue?: boolean;
    currentValue?: boolean;
    unit?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    status?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectTarget"]>;
export type ProjectTargetSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    title?: boolean;
    description?: boolean;
    targetValue?: boolean;
    currentValue?: boolean;
    unit?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    status?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["projectTarget"]>;
export type ProjectTargetSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    title?: boolean;
    description?: boolean;
    targetValue?: boolean;
    currentValue?: boolean;
    unit?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    status?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ProjectTargetOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "title" | "description" | "targetValue" | "currentValue" | "unit" | "startDate" | "dueDate" | "status" | "createdBy" | "createdAt" | "updatedAt", ExtArgs["result"]["projectTarget"]>;
export type ProjectTargetInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type ProjectTargetIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type ProjectTargetIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $ProjectTargetPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ProjectTarget";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        title: string;
        description: string | null;
        targetValue: runtime.Decimal;
        currentValue: runtime.Decimal;
        unit: string | null;
        startDate: Date | null;
        dueDate: Date | null;
        status: $Enums.ProjectTargetStatus;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["projectTarget"]>;
    composites: {};
};
export type ProjectTargetGetPayload<S extends boolean | null | undefined | ProjectTargetDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload, S>;
export type ProjectTargetCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ProjectTargetFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ProjectTargetCountAggregateInputType | true;
};
export interface ProjectTargetDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ProjectTarget'];
        meta: {
            name: 'ProjectTarget';
        };
    };
    findUnique<T extends ProjectTargetFindUniqueArgs>(args: Prisma.SelectSubset<T, ProjectTargetFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ProjectTargetFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ProjectTargetFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ProjectTargetFindFirstArgs>(args?: Prisma.SelectSubset<T, ProjectTargetFindFirstArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ProjectTargetFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ProjectTargetFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ProjectTargetFindManyArgs>(args?: Prisma.SelectSubset<T, ProjectTargetFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ProjectTargetCreateArgs>(args: Prisma.SelectSubset<T, ProjectTargetCreateArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ProjectTargetCreateManyArgs>(args?: Prisma.SelectSubset<T, ProjectTargetCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ProjectTargetCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ProjectTargetCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ProjectTargetDeleteArgs>(args: Prisma.SelectSubset<T, ProjectTargetDeleteArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ProjectTargetUpdateArgs>(args: Prisma.SelectSubset<T, ProjectTargetUpdateArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ProjectTargetDeleteManyArgs>(args?: Prisma.SelectSubset<T, ProjectTargetDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ProjectTargetUpdateManyArgs>(args: Prisma.SelectSubset<T, ProjectTargetUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ProjectTargetUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ProjectTargetUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ProjectTargetUpsertArgs>(args: Prisma.SelectSubset<T, ProjectTargetUpsertArgs<ExtArgs>>): Prisma.Prisma__ProjectTargetClient<runtime.Types.Result.GetResult<Prisma.$ProjectTargetPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ProjectTargetCountArgs>(args?: Prisma.Subset<T, ProjectTargetCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ProjectTargetCountAggregateOutputType> : number>;
    aggregate<T extends ProjectTargetAggregateArgs>(args: Prisma.Subset<T, ProjectTargetAggregateArgs>): Prisma.PrismaPromise<GetProjectTargetAggregateType<T>>;
    groupBy<T extends ProjectTargetGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ProjectTargetGroupByArgs['orderBy'];
    } : {
        orderBy?: ProjectTargetGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ProjectTargetGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetProjectTargetGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ProjectTargetFieldRefs;
}
export interface Prisma__ProjectTargetClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ProjectTargetFieldRefs {
    readonly id: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly projectId: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly title: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly description: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly targetValue: Prisma.FieldRef<"ProjectTarget", 'Decimal'>;
    readonly currentValue: Prisma.FieldRef<"ProjectTarget", 'Decimal'>;
    readonly unit: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly startDate: Prisma.FieldRef<"ProjectTarget", 'DateTime'>;
    readonly dueDate: Prisma.FieldRef<"ProjectTarget", 'DateTime'>;
    readonly status: Prisma.FieldRef<"ProjectTarget", 'ProjectTargetStatus'>;
    readonly createdBy: Prisma.FieldRef<"ProjectTarget", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ProjectTarget", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ProjectTarget", 'DateTime'>;
}
export type ProjectTargetFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where: Prisma.ProjectTargetWhereUniqueInput;
};
export type ProjectTargetFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where: Prisma.ProjectTargetWhereUniqueInput;
};
export type ProjectTargetFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where?: Prisma.ProjectTargetWhereInput;
    orderBy?: Prisma.ProjectTargetOrderByWithRelationInput | Prisma.ProjectTargetOrderByWithRelationInput[];
    cursor?: Prisma.ProjectTargetWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectTargetScalarFieldEnum | Prisma.ProjectTargetScalarFieldEnum[];
};
export type ProjectTargetFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where?: Prisma.ProjectTargetWhereInput;
    orderBy?: Prisma.ProjectTargetOrderByWithRelationInput | Prisma.ProjectTargetOrderByWithRelationInput[];
    cursor?: Prisma.ProjectTargetWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectTargetScalarFieldEnum | Prisma.ProjectTargetScalarFieldEnum[];
};
export type ProjectTargetFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where?: Prisma.ProjectTargetWhereInput;
    orderBy?: Prisma.ProjectTargetOrderByWithRelationInput | Prisma.ProjectTargetOrderByWithRelationInput[];
    cursor?: Prisma.ProjectTargetWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProjectTargetScalarFieldEnum | Prisma.ProjectTargetScalarFieldEnum[];
};
export type ProjectTargetCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectTargetCreateInput, Prisma.ProjectTargetUncheckedCreateInput>;
};
export type ProjectTargetCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ProjectTargetCreateManyInput | Prisma.ProjectTargetCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ProjectTargetCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    data: Prisma.ProjectTargetCreateManyInput | Prisma.ProjectTargetCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ProjectTargetIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ProjectTargetUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectTargetUpdateInput, Prisma.ProjectTargetUncheckedUpdateInput>;
    where: Prisma.ProjectTargetWhereUniqueInput;
};
export type ProjectTargetUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ProjectTargetUpdateManyMutationInput, Prisma.ProjectTargetUncheckedUpdateManyInput>;
    where?: Prisma.ProjectTargetWhereInput;
    limit?: number;
};
export type ProjectTargetUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ProjectTargetUpdateManyMutationInput, Prisma.ProjectTargetUncheckedUpdateManyInput>;
    where?: Prisma.ProjectTargetWhereInput;
    limit?: number;
    include?: Prisma.ProjectTargetIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ProjectTargetUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where: Prisma.ProjectTargetWhereUniqueInput;
    create: Prisma.XOR<Prisma.ProjectTargetCreateInput, Prisma.ProjectTargetUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ProjectTargetUpdateInput, Prisma.ProjectTargetUncheckedUpdateInput>;
};
export type ProjectTargetDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
    where: Prisma.ProjectTargetWhereUniqueInput;
};
export type ProjectTargetDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProjectTargetWhereInput;
    limit?: number;
};
export type ProjectTargetDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectTargetSelect<ExtArgs> | null;
    omit?: Prisma.ProjectTargetOmit<ExtArgs> | null;
    include?: Prisma.ProjectTargetInclude<ExtArgs> | null;
};
