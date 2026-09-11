import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BoardModel = runtime.Types.Result.DefaultSelection<Prisma.$BoardPayload>;
export type AggregateBoard = {
    _count: BoardCountAggregateOutputType | null;
    _avg: BoardAvgAggregateOutputType | null;
    _sum: BoardSumAggregateOutputType | null;
    _min: BoardMinAggregateOutputType | null;
    _max: BoardMaxAggregateOutputType | null;
};
export type BoardAvgAggregateOutputType = {
    position: number | null;
};
export type BoardSumAggregateOutputType = {
    position: number | null;
};
export type BoardMinAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    name: string | null;
    description: string | null;
    boardType: string | null;
    position: number | null;
    isArchived: boolean | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BoardMaxAggregateOutputType = {
    id: string | null;
    projectId: string | null;
    name: string | null;
    description: string | null;
    boardType: string | null;
    position: number | null;
    isArchived: boolean | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BoardCountAggregateOutputType = {
    id: number;
    projectId: number;
    name: number;
    description: number;
    boardType: number;
    position: number;
    isArchived: number;
    createdBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BoardAvgAggregateInputType = {
    position?: true;
};
export type BoardSumAggregateInputType = {
    position?: true;
};
export type BoardMinAggregateInputType = {
    id?: true;
    projectId?: true;
    name?: true;
    description?: true;
    boardType?: true;
    position?: true;
    isArchived?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BoardMaxAggregateInputType = {
    id?: true;
    projectId?: true;
    name?: true;
    description?: true;
    boardType?: true;
    position?: true;
    isArchived?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BoardCountAggregateInputType = {
    id?: true;
    projectId?: true;
    name?: true;
    description?: true;
    boardType?: true;
    position?: true;
    isArchived?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BoardAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardWhereInput;
    orderBy?: Prisma.BoardOrderByWithRelationInput | Prisma.BoardOrderByWithRelationInput[];
    cursor?: Prisma.BoardWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BoardCountAggregateInputType;
    _avg?: BoardAvgAggregateInputType;
    _sum?: BoardSumAggregateInputType;
    _min?: BoardMinAggregateInputType;
    _max?: BoardMaxAggregateInputType;
};
export type GetBoardAggregateType<T extends BoardAggregateArgs> = {
    [P in keyof T & keyof AggregateBoard]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBoard[P]> : Prisma.GetScalarType<T[P], AggregateBoard[P]>;
};
export type BoardGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardWhereInput;
    orderBy?: Prisma.BoardOrderByWithAggregationInput | Prisma.BoardOrderByWithAggregationInput[];
    by: Prisma.BoardScalarFieldEnum[] | Prisma.BoardScalarFieldEnum;
    having?: Prisma.BoardScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BoardCountAggregateInputType | true;
    _avg?: BoardAvgAggregateInputType;
    _sum?: BoardSumAggregateInputType;
    _min?: BoardMinAggregateInputType;
    _max?: BoardMaxAggregateInputType;
};
export type BoardGroupByOutputType = {
    id: string;
    projectId: string;
    name: string;
    description: string | null;
    boardType: string | null;
    position: number;
    isArchived: boolean;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    _count: BoardCountAggregateOutputType | null;
    _avg: BoardAvgAggregateOutputType | null;
    _sum: BoardSumAggregateOutputType | null;
    _min: BoardMinAggregateOutputType | null;
    _max: BoardMaxAggregateOutputType | null;
};
export type GetBoardGroupByPayload<T extends BoardGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BoardGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BoardGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BoardGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BoardGroupByOutputType[P]>;
}>>;
export type BoardWhereInput = {
    AND?: Prisma.BoardWhereInput | Prisma.BoardWhereInput[];
    OR?: Prisma.BoardWhereInput[];
    NOT?: Prisma.BoardWhereInput | Prisma.BoardWhereInput[];
    id?: Prisma.UuidFilter<"Board"> | string;
    projectId?: Prisma.UuidFilter<"Board"> | string;
    name?: Prisma.StringFilter<"Board"> | string;
    description?: Prisma.StringNullableFilter<"Board"> | string | null;
    boardType?: Prisma.StringNullableFilter<"Board"> | string | null;
    position?: Prisma.IntFilter<"Board"> | number;
    isArchived?: Prisma.BoolFilter<"Board"> | boolean;
    createdBy?: Prisma.UuidFilter<"Board"> | string;
    createdAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    groups?: Prisma.BoardGroupListRelationFilter;
    tasks?: Prisma.TaskListRelationFilter;
};
export type BoardOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    boardType?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    groups?: Prisma.BoardGroupOrderByRelationAggregateInput;
    tasks?: Prisma.TaskOrderByRelationAggregateInput;
};
export type BoardWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BoardWhereInput | Prisma.BoardWhereInput[];
    OR?: Prisma.BoardWhereInput[];
    NOT?: Prisma.BoardWhereInput | Prisma.BoardWhereInput[];
    projectId?: Prisma.UuidFilter<"Board"> | string;
    name?: Prisma.StringFilter<"Board"> | string;
    description?: Prisma.StringNullableFilter<"Board"> | string | null;
    boardType?: Prisma.StringNullableFilter<"Board"> | string | null;
    position?: Prisma.IntFilter<"Board"> | number;
    isArchived?: Prisma.BoolFilter<"Board"> | boolean;
    createdBy?: Prisma.UuidFilter<"Board"> | string;
    createdAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectScalarRelationFilter, Prisma.ProjectWhereInput>;
    groups?: Prisma.BoardGroupListRelationFilter;
    tasks?: Prisma.TaskListRelationFilter;
}, "id">;
export type BoardOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    boardType?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BoardCountOrderByAggregateInput;
    _avg?: Prisma.BoardAvgOrderByAggregateInput;
    _max?: Prisma.BoardMaxOrderByAggregateInput;
    _min?: Prisma.BoardMinOrderByAggregateInput;
    _sum?: Prisma.BoardSumOrderByAggregateInput;
};
export type BoardScalarWhereWithAggregatesInput = {
    AND?: Prisma.BoardScalarWhereWithAggregatesInput | Prisma.BoardScalarWhereWithAggregatesInput[];
    OR?: Prisma.BoardScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BoardScalarWhereWithAggregatesInput | Prisma.BoardScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Board"> | string;
    projectId?: Prisma.UuidWithAggregatesFilter<"Board"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Board"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Board"> | string | null;
    boardType?: Prisma.StringNullableWithAggregatesFilter<"Board"> | string | null;
    position?: Prisma.IntWithAggregatesFilter<"Board"> | number;
    isArchived?: Prisma.BoolWithAggregatesFilter<"Board"> | boolean;
    createdBy?: Prisma.UuidWithAggregatesFilter<"Board"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Board"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Board"> | Date | string;
};
export type BoardCreateInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutBoardsInput;
    groups?: Prisma.BoardGroupCreateNestedManyWithoutBoardInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutBoardInput;
};
export type BoardUncheckedCreateInput = {
    id?: string;
    projectId: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    groups?: Prisma.BoardGroupUncheckedCreateNestedManyWithoutBoardInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutBoardInput;
};
export type BoardUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutBoardsNestedInput;
    groups?: Prisma.BoardGroupUpdateManyWithoutBoardNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutBoardNestedInput;
};
export type BoardUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    groups?: Prisma.BoardGroupUncheckedUpdateManyWithoutBoardNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutBoardNestedInput;
};
export type BoardCreateManyInput = {
    id?: string;
    projectId: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BoardUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardListRelationFilter = {
    every?: Prisma.BoardWhereInput;
    some?: Prisma.BoardWhereInput;
    none?: Prisma.BoardWhereInput;
};
export type BoardOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BoardCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    boardType?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardAvgOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type BoardMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    boardType?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    boardType?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardSumOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type BoardScalarRelationFilter = {
    is?: Prisma.BoardWhereInput;
    isNot?: Prisma.BoardWhereInput;
};
export type BoardCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput> | Prisma.BoardCreateWithoutProjectInput[] | Prisma.BoardUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutProjectInput | Prisma.BoardCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.BoardCreateManyProjectInputEnvelope;
    connect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
};
export type BoardUncheckedCreateNestedManyWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput> | Prisma.BoardCreateWithoutProjectInput[] | Prisma.BoardUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutProjectInput | Prisma.BoardCreateOrConnectWithoutProjectInput[];
    createMany?: Prisma.BoardCreateManyProjectInputEnvelope;
    connect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
};
export type BoardUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput> | Prisma.BoardCreateWithoutProjectInput[] | Prisma.BoardUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutProjectInput | Prisma.BoardCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.BoardUpsertWithWhereUniqueWithoutProjectInput | Prisma.BoardUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.BoardCreateManyProjectInputEnvelope;
    set?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    disconnect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    delete?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    connect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    update?: Prisma.BoardUpdateWithWhereUniqueWithoutProjectInput | Prisma.BoardUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.BoardUpdateManyWithWhereWithoutProjectInput | Prisma.BoardUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.BoardScalarWhereInput | Prisma.BoardScalarWhereInput[];
};
export type BoardUncheckedUpdateManyWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput> | Prisma.BoardCreateWithoutProjectInput[] | Prisma.BoardUncheckedCreateWithoutProjectInput[];
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutProjectInput | Prisma.BoardCreateOrConnectWithoutProjectInput[];
    upsert?: Prisma.BoardUpsertWithWhereUniqueWithoutProjectInput | Prisma.BoardUpsertWithWhereUniqueWithoutProjectInput[];
    createMany?: Prisma.BoardCreateManyProjectInputEnvelope;
    set?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    disconnect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    delete?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    connect?: Prisma.BoardWhereUniqueInput | Prisma.BoardWhereUniqueInput[];
    update?: Prisma.BoardUpdateWithWhereUniqueWithoutProjectInput | Prisma.BoardUpdateWithWhereUniqueWithoutProjectInput[];
    updateMany?: Prisma.BoardUpdateManyWithWhereWithoutProjectInput | Prisma.BoardUpdateManyWithWhereWithoutProjectInput[];
    deleteMany?: Prisma.BoardScalarWhereInput | Prisma.BoardScalarWhereInput[];
};
export type BoardCreateNestedOneWithoutGroupsInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutGroupsInput, Prisma.BoardUncheckedCreateWithoutGroupsInput>;
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutGroupsInput;
    connect?: Prisma.BoardWhereUniqueInput;
};
export type BoardUpdateOneRequiredWithoutGroupsNestedInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutGroupsInput, Prisma.BoardUncheckedCreateWithoutGroupsInput>;
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutGroupsInput;
    upsert?: Prisma.BoardUpsertWithoutGroupsInput;
    connect?: Prisma.BoardWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BoardUpdateToOneWithWhereWithoutGroupsInput, Prisma.BoardUpdateWithoutGroupsInput>, Prisma.BoardUncheckedUpdateWithoutGroupsInput>;
};
export type BoardCreateNestedOneWithoutTasksInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutTasksInput, Prisma.BoardUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutTasksInput;
    connect?: Prisma.BoardWhereUniqueInput;
};
export type BoardUpdateOneRequiredWithoutTasksNestedInput = {
    create?: Prisma.XOR<Prisma.BoardCreateWithoutTasksInput, Prisma.BoardUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.BoardCreateOrConnectWithoutTasksInput;
    upsert?: Prisma.BoardUpsertWithoutTasksInput;
    connect?: Prisma.BoardWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BoardUpdateToOneWithWhereWithoutTasksInput, Prisma.BoardUpdateWithoutTasksInput>, Prisma.BoardUncheckedUpdateWithoutTasksInput>;
};
export type BoardCreateWithoutProjectInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    groups?: Prisma.BoardGroupCreateNestedManyWithoutBoardInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutBoardInput;
};
export type BoardUncheckedCreateWithoutProjectInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    groups?: Prisma.BoardGroupUncheckedCreateNestedManyWithoutBoardInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutBoardInput;
};
export type BoardCreateOrConnectWithoutProjectInput = {
    where: Prisma.BoardWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput>;
};
export type BoardCreateManyProjectInputEnvelope = {
    data: Prisma.BoardCreateManyProjectInput | Prisma.BoardCreateManyProjectInput[];
    skipDuplicates?: boolean;
};
export type BoardUpsertWithWhereUniqueWithoutProjectInput = {
    where: Prisma.BoardWhereUniqueInput;
    update: Prisma.XOR<Prisma.BoardUpdateWithoutProjectInput, Prisma.BoardUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.BoardCreateWithoutProjectInput, Prisma.BoardUncheckedCreateWithoutProjectInput>;
};
export type BoardUpdateWithWhereUniqueWithoutProjectInput = {
    where: Prisma.BoardWhereUniqueInput;
    data: Prisma.XOR<Prisma.BoardUpdateWithoutProjectInput, Prisma.BoardUncheckedUpdateWithoutProjectInput>;
};
export type BoardUpdateManyWithWhereWithoutProjectInput = {
    where: Prisma.BoardScalarWhereInput;
    data: Prisma.XOR<Prisma.BoardUpdateManyMutationInput, Prisma.BoardUncheckedUpdateManyWithoutProjectInput>;
};
export type BoardScalarWhereInput = {
    AND?: Prisma.BoardScalarWhereInput | Prisma.BoardScalarWhereInput[];
    OR?: Prisma.BoardScalarWhereInput[];
    NOT?: Prisma.BoardScalarWhereInput | Prisma.BoardScalarWhereInput[];
    id?: Prisma.UuidFilter<"Board"> | string;
    projectId?: Prisma.UuidFilter<"Board"> | string;
    name?: Prisma.StringFilter<"Board"> | string;
    description?: Prisma.StringNullableFilter<"Board"> | string | null;
    boardType?: Prisma.StringNullableFilter<"Board"> | string | null;
    position?: Prisma.IntFilter<"Board"> | number;
    isArchived?: Prisma.BoolFilter<"Board"> | boolean;
    createdBy?: Prisma.UuidFilter<"Board"> | string;
    createdAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Board"> | Date | string;
};
export type BoardCreateWithoutGroupsInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutBoardsInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutBoardInput;
};
export type BoardUncheckedCreateWithoutGroupsInput = {
    id?: string;
    projectId: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutBoardInput;
};
export type BoardCreateOrConnectWithoutGroupsInput = {
    where: Prisma.BoardWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardCreateWithoutGroupsInput, Prisma.BoardUncheckedCreateWithoutGroupsInput>;
};
export type BoardUpsertWithoutGroupsInput = {
    update: Prisma.XOR<Prisma.BoardUpdateWithoutGroupsInput, Prisma.BoardUncheckedUpdateWithoutGroupsInput>;
    create: Prisma.XOR<Prisma.BoardCreateWithoutGroupsInput, Prisma.BoardUncheckedCreateWithoutGroupsInput>;
    where?: Prisma.BoardWhereInput;
};
export type BoardUpdateToOneWithWhereWithoutGroupsInput = {
    where?: Prisma.BoardWhereInput;
    data: Prisma.XOR<Prisma.BoardUpdateWithoutGroupsInput, Prisma.BoardUncheckedUpdateWithoutGroupsInput>;
};
export type BoardUpdateWithoutGroupsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutBoardsNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutBoardNestedInput;
};
export type BoardUncheckedUpdateWithoutGroupsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutBoardNestedInput;
};
export type BoardCreateWithoutTasksInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project: Prisma.ProjectCreateNestedOneWithoutBoardsInput;
    groups?: Prisma.BoardGroupCreateNestedManyWithoutBoardInput;
};
export type BoardUncheckedCreateWithoutTasksInput = {
    id?: string;
    projectId: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    groups?: Prisma.BoardGroupUncheckedCreateNestedManyWithoutBoardInput;
};
export type BoardCreateOrConnectWithoutTasksInput = {
    where: Prisma.BoardWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardCreateWithoutTasksInput, Prisma.BoardUncheckedCreateWithoutTasksInput>;
};
export type BoardUpsertWithoutTasksInput = {
    update: Prisma.XOR<Prisma.BoardUpdateWithoutTasksInput, Prisma.BoardUncheckedUpdateWithoutTasksInput>;
    create: Prisma.XOR<Prisma.BoardCreateWithoutTasksInput, Prisma.BoardUncheckedCreateWithoutTasksInput>;
    where?: Prisma.BoardWhereInput;
};
export type BoardUpdateToOneWithWhereWithoutTasksInput = {
    where?: Prisma.BoardWhereInput;
    data: Prisma.XOR<Prisma.BoardUpdateWithoutTasksInput, Prisma.BoardUncheckedUpdateWithoutTasksInput>;
};
export type BoardUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneRequiredWithoutBoardsNestedInput;
    groups?: Prisma.BoardGroupUpdateManyWithoutBoardNestedInput;
};
export type BoardUncheckedUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    projectId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    groups?: Prisma.BoardGroupUncheckedUpdateManyWithoutBoardNestedInput;
};
export type BoardCreateManyProjectInput = {
    id?: string;
    name: string;
    description?: string | null;
    boardType?: string | null;
    position?: number;
    isArchived?: boolean;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BoardUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    groups?: Prisma.BoardGroupUpdateManyWithoutBoardNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutBoardNestedInput;
};
export type BoardUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    groups?: Prisma.BoardGroupUncheckedUpdateManyWithoutBoardNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutBoardNestedInput;
};
export type BoardUncheckedUpdateManyWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    boardType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardCountOutputType = {
    groups: number;
    tasks: number;
};
export type BoardCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    groups?: boolean | BoardCountOutputTypeCountGroupsArgs;
    tasks?: boolean | BoardCountOutputTypeCountTasksArgs;
};
export type BoardCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardCountOutputTypeSelect<ExtArgs> | null;
};
export type BoardCountOutputTypeCountGroupsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardGroupWhereInput;
};
export type BoardCountOutputTypeCountTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
export type BoardSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    name?: boolean;
    description?: boolean;
    boardType?: boolean;
    position?: boolean;
    isArchived?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    groups?: boolean | Prisma.Board$groupsArgs<ExtArgs>;
    tasks?: boolean | Prisma.Board$tasksArgs<ExtArgs>;
    _count?: boolean | Prisma.BoardCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["board"]>;
export type BoardSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    name?: boolean;
    description?: boolean;
    boardType?: boolean;
    position?: boolean;
    isArchived?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["board"]>;
export type BoardSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    projectId?: boolean;
    name?: boolean;
    description?: boolean;
    boardType?: boolean;
    position?: boolean;
    isArchived?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["board"]>;
export type BoardSelectScalar = {
    id?: boolean;
    projectId?: boolean;
    name?: boolean;
    description?: boolean;
    boardType?: boolean;
    position?: boolean;
    isArchived?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BoardOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "projectId" | "name" | "description" | "boardType" | "position" | "isArchived" | "createdBy" | "createdAt" | "updatedAt", ExtArgs["result"]["board"]>;
export type BoardInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
    groups?: boolean | Prisma.Board$groupsArgs<ExtArgs>;
    tasks?: boolean | Prisma.Board$tasksArgs<ExtArgs>;
    _count?: boolean | Prisma.BoardCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BoardIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type BoardIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ProjectDefaultArgs<ExtArgs>;
};
export type $BoardPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Board";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs>;
        groups: Prisma.$BoardGroupPayload<ExtArgs>[];
        tasks: Prisma.$TaskPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        projectId: string;
        name: string;
        description: string | null;
        boardType: string | null;
        position: number;
        isArchived: boolean;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["board"]>;
    composites: {};
};
export type BoardGetPayload<S extends boolean | null | undefined | BoardDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BoardPayload, S>;
export type BoardCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BoardFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BoardCountAggregateInputType | true;
};
export interface BoardDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Board'];
        meta: {
            name: 'Board';
        };
    };
    findUnique<T extends BoardFindUniqueArgs>(args: Prisma.SelectSubset<T, BoardFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BoardFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BoardFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BoardFindFirstArgs>(args?: Prisma.SelectSubset<T, BoardFindFirstArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BoardFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BoardFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BoardFindManyArgs>(args?: Prisma.SelectSubset<T, BoardFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BoardCreateArgs>(args: Prisma.SelectSubset<T, BoardCreateArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BoardCreateManyArgs>(args?: Prisma.SelectSubset<T, BoardCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BoardCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BoardCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BoardDeleteArgs>(args: Prisma.SelectSubset<T, BoardDeleteArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BoardUpdateArgs>(args: Prisma.SelectSubset<T, BoardUpdateArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BoardDeleteManyArgs>(args?: Prisma.SelectSubset<T, BoardDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BoardUpdateManyArgs>(args: Prisma.SelectSubset<T, BoardUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BoardUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BoardUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BoardUpsertArgs>(args: Prisma.SelectSubset<T, BoardUpsertArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BoardCountArgs>(args?: Prisma.Subset<T, BoardCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BoardCountAggregateOutputType> : number>;
    aggregate<T extends BoardAggregateArgs>(args: Prisma.Subset<T, BoardAggregateArgs>): Prisma.PrismaPromise<GetBoardAggregateType<T>>;
    groupBy<T extends BoardGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BoardGroupByArgs['orderBy'];
    } : {
        orderBy?: BoardGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BoardGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBoardGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BoardFieldRefs;
}
export interface Prisma__BoardClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ProjectDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ProjectDefaultArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    groups<T extends Prisma.Board$groupsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Board$groupsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tasks<T extends Prisma.Board$tasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Board$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BoardFieldRefs {
    readonly id: Prisma.FieldRef<"Board", 'String'>;
    readonly projectId: Prisma.FieldRef<"Board", 'String'>;
    readonly name: Prisma.FieldRef<"Board", 'String'>;
    readonly description: Prisma.FieldRef<"Board", 'String'>;
    readonly boardType: Prisma.FieldRef<"Board", 'String'>;
    readonly position: Prisma.FieldRef<"Board", 'Int'>;
    readonly isArchived: Prisma.FieldRef<"Board", 'Boolean'>;
    readonly createdBy: Prisma.FieldRef<"Board", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Board", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Board", 'DateTime'>;
}
export type BoardFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where: Prisma.BoardWhereUniqueInput;
};
export type BoardFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where: Prisma.BoardWhereUniqueInput;
};
export type BoardFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where?: Prisma.BoardWhereInput;
    orderBy?: Prisma.BoardOrderByWithRelationInput | Prisma.BoardOrderByWithRelationInput[];
    cursor?: Prisma.BoardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BoardScalarFieldEnum | Prisma.BoardScalarFieldEnum[];
};
export type BoardFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where?: Prisma.BoardWhereInput;
    orderBy?: Prisma.BoardOrderByWithRelationInput | Prisma.BoardOrderByWithRelationInput[];
    cursor?: Prisma.BoardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BoardScalarFieldEnum | Prisma.BoardScalarFieldEnum[];
};
export type BoardFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where?: Prisma.BoardWhereInput;
    orderBy?: Prisma.BoardOrderByWithRelationInput | Prisma.BoardOrderByWithRelationInput[];
    cursor?: Prisma.BoardWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BoardScalarFieldEnum | Prisma.BoardScalarFieldEnum[];
};
export type BoardCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardCreateInput, Prisma.BoardUncheckedCreateInput>;
};
export type BoardCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BoardCreateManyInput | Prisma.BoardCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BoardCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    data: Prisma.BoardCreateManyInput | Prisma.BoardCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BoardIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BoardUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardUpdateInput, Prisma.BoardUncheckedUpdateInput>;
    where: Prisma.BoardWhereUniqueInput;
};
export type BoardUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BoardUpdateManyMutationInput, Prisma.BoardUncheckedUpdateManyInput>;
    where?: Prisma.BoardWhereInput;
    limit?: number;
};
export type BoardUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardUpdateManyMutationInput, Prisma.BoardUncheckedUpdateManyInput>;
    where?: Prisma.BoardWhereInput;
    limit?: number;
    include?: Prisma.BoardIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BoardUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where: Prisma.BoardWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardCreateInput, Prisma.BoardUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BoardUpdateInput, Prisma.BoardUncheckedUpdateInput>;
};
export type BoardDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
    where: Prisma.BoardWhereUniqueInput;
};
export type BoardDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardWhereInput;
    limit?: number;
};
export type Board$groupsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    where?: Prisma.BoardGroupWhereInput;
    orderBy?: Prisma.BoardGroupOrderByWithRelationInput | Prisma.BoardGroupOrderByWithRelationInput[];
    cursor?: Prisma.BoardGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BoardGroupScalarFieldEnum | Prisma.BoardGroupScalarFieldEnum[];
};
export type Board$tasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    cursor?: Prisma.TaskWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
export type BoardDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardSelect<ExtArgs> | null;
    omit?: Prisma.BoardOmit<ExtArgs> | null;
    include?: Prisma.BoardInclude<ExtArgs> | null;
};
