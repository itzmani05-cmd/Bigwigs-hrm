import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BoardGroupModel = runtime.Types.Result.DefaultSelection<Prisma.$BoardGroupPayload>;
export type AggregateBoardGroup = {
    _count: BoardGroupCountAggregateOutputType | null;
    _avg: BoardGroupAvgAggregateOutputType | null;
    _sum: BoardGroupSumAggregateOutputType | null;
    _min: BoardGroupMinAggregateOutputType | null;
    _max: BoardGroupMaxAggregateOutputType | null;
};
export type BoardGroupAvgAggregateOutputType = {
    position: number | null;
};
export type BoardGroupSumAggregateOutputType = {
    position: number | null;
};
export type BoardGroupMinAggregateOutputType = {
    id: string | null;
    boardId: string | null;
    name: string | null;
    position: number | null;
    color: string | null;
    isDone: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BoardGroupMaxAggregateOutputType = {
    id: string | null;
    boardId: string | null;
    name: string | null;
    position: number | null;
    color: string | null;
    isDone: boolean | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BoardGroupCountAggregateOutputType = {
    id: number;
    boardId: number;
    name: number;
    position: number;
    color: number;
    isDone: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BoardGroupAvgAggregateInputType = {
    position?: true;
};
export type BoardGroupSumAggregateInputType = {
    position?: true;
};
export type BoardGroupMinAggregateInputType = {
    id?: true;
    boardId?: true;
    name?: true;
    position?: true;
    color?: true;
    isDone?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BoardGroupMaxAggregateInputType = {
    id?: true;
    boardId?: true;
    name?: true;
    position?: true;
    color?: true;
    isDone?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BoardGroupCountAggregateInputType = {
    id?: true;
    boardId?: true;
    name?: true;
    position?: true;
    color?: true;
    isDone?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BoardGroupAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardGroupWhereInput;
    orderBy?: Prisma.BoardGroupOrderByWithRelationInput | Prisma.BoardGroupOrderByWithRelationInput[];
    cursor?: Prisma.BoardGroupWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BoardGroupCountAggregateInputType;
    _avg?: BoardGroupAvgAggregateInputType;
    _sum?: BoardGroupSumAggregateInputType;
    _min?: BoardGroupMinAggregateInputType;
    _max?: BoardGroupMaxAggregateInputType;
};
export type GetBoardGroupAggregateType<T extends BoardGroupAggregateArgs> = {
    [P in keyof T & keyof AggregateBoardGroup]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBoardGroup[P]> : Prisma.GetScalarType<T[P], AggregateBoardGroup[P]>;
};
export type BoardGroupGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardGroupWhereInput;
    orderBy?: Prisma.BoardGroupOrderByWithAggregationInput | Prisma.BoardGroupOrderByWithAggregationInput[];
    by: Prisma.BoardGroupScalarFieldEnum[] | Prisma.BoardGroupScalarFieldEnum;
    having?: Prisma.BoardGroupScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BoardGroupCountAggregateInputType | true;
    _avg?: BoardGroupAvgAggregateInputType;
    _sum?: BoardGroupSumAggregateInputType;
    _min?: BoardGroupMinAggregateInputType;
    _max?: BoardGroupMaxAggregateInputType;
};
export type BoardGroupGroupByOutputType = {
    id: string;
    boardId: string;
    name: string;
    position: number;
    color: string | null;
    isDone: boolean;
    createdAt: Date;
    updatedAt: Date;
    _count: BoardGroupCountAggregateOutputType | null;
    _avg: BoardGroupAvgAggregateOutputType | null;
    _sum: BoardGroupSumAggregateOutputType | null;
    _min: BoardGroupMinAggregateOutputType | null;
    _max: BoardGroupMaxAggregateOutputType | null;
};
export type GetBoardGroupGroupByPayload<T extends BoardGroupGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BoardGroupGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BoardGroupGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BoardGroupGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BoardGroupGroupByOutputType[P]>;
}>>;
export type BoardGroupWhereInput = {
    AND?: Prisma.BoardGroupWhereInput | Prisma.BoardGroupWhereInput[];
    OR?: Prisma.BoardGroupWhereInput[];
    NOT?: Prisma.BoardGroupWhereInput | Prisma.BoardGroupWhereInput[];
    id?: Prisma.UuidFilter<"BoardGroup"> | string;
    boardId?: Prisma.UuidFilter<"BoardGroup"> | string;
    name?: Prisma.StringFilter<"BoardGroup"> | string;
    position?: Prisma.IntFilter<"BoardGroup"> | number;
    color?: Prisma.StringNullableFilter<"BoardGroup"> | string | null;
    isDone?: Prisma.BoolFilter<"BoardGroup"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
    board?: Prisma.XOR<Prisma.BoardScalarRelationFilter, Prisma.BoardWhereInput>;
    tasks?: Prisma.TaskListRelationFilter;
};
export type BoardGroupOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    boardId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    color?: Prisma.SortOrderInput | Prisma.SortOrder;
    isDone?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    board?: Prisma.BoardOrderByWithRelationInput;
    tasks?: Prisma.TaskOrderByRelationAggregateInput;
};
export type BoardGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BoardGroupWhereInput | Prisma.BoardGroupWhereInput[];
    OR?: Prisma.BoardGroupWhereInput[];
    NOT?: Prisma.BoardGroupWhereInput | Prisma.BoardGroupWhereInput[];
    boardId?: Prisma.UuidFilter<"BoardGroup"> | string;
    name?: Prisma.StringFilter<"BoardGroup"> | string;
    position?: Prisma.IntFilter<"BoardGroup"> | number;
    color?: Prisma.StringNullableFilter<"BoardGroup"> | string | null;
    isDone?: Prisma.BoolFilter<"BoardGroup"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
    board?: Prisma.XOR<Prisma.BoardScalarRelationFilter, Prisma.BoardWhereInput>;
    tasks?: Prisma.TaskListRelationFilter;
}, "id">;
export type BoardGroupOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    boardId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    color?: Prisma.SortOrderInput | Prisma.SortOrder;
    isDone?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BoardGroupCountOrderByAggregateInput;
    _avg?: Prisma.BoardGroupAvgOrderByAggregateInput;
    _max?: Prisma.BoardGroupMaxOrderByAggregateInput;
    _min?: Prisma.BoardGroupMinOrderByAggregateInput;
    _sum?: Prisma.BoardGroupSumOrderByAggregateInput;
};
export type BoardGroupScalarWhereWithAggregatesInput = {
    AND?: Prisma.BoardGroupScalarWhereWithAggregatesInput | Prisma.BoardGroupScalarWhereWithAggregatesInput[];
    OR?: Prisma.BoardGroupScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BoardGroupScalarWhereWithAggregatesInput | Prisma.BoardGroupScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"BoardGroup"> | string;
    boardId?: Prisma.UuidWithAggregatesFilter<"BoardGroup"> | string;
    name?: Prisma.StringWithAggregatesFilter<"BoardGroup"> | string;
    position?: Prisma.IntWithAggregatesFilter<"BoardGroup"> | number;
    color?: Prisma.StringNullableWithAggregatesFilter<"BoardGroup"> | string | null;
    isDone?: Prisma.BoolWithAggregatesFilter<"BoardGroup"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"BoardGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"BoardGroup"> | Date | string;
};
export type BoardGroupCreateInput = {
    id?: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    board: Prisma.BoardCreateNestedOneWithoutGroupsInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutGroupInput;
};
export type BoardGroupUncheckedCreateInput = {
    id?: string;
    boardId: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutGroupInput;
};
export type BoardGroupUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    board?: Prisma.BoardUpdateOneRequiredWithoutGroupsNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutGroupNestedInput;
};
export type BoardGroupUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    boardId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutGroupNestedInput;
};
export type BoardGroupCreateManyInput = {
    id?: string;
    boardId: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BoardGroupUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardGroupUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    boardId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardGroupListRelationFilter = {
    every?: Prisma.BoardGroupWhereInput;
    some?: Prisma.BoardGroupWhereInput;
    none?: Prisma.BoardGroupWhereInput;
};
export type BoardGroupOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BoardGroupCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    boardId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    color?: Prisma.SortOrder;
    isDone?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardGroupAvgOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type BoardGroupMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    boardId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    color?: Prisma.SortOrder;
    isDone?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardGroupMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    boardId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    color?: Prisma.SortOrder;
    isDone?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BoardGroupSumOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type BoardGroupScalarRelationFilter = {
    is?: Prisma.BoardGroupWhereInput;
    isNot?: Prisma.BoardGroupWhereInput;
};
export type BoardGroupCreateNestedManyWithoutBoardInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput> | Prisma.BoardGroupCreateWithoutBoardInput[] | Prisma.BoardGroupUncheckedCreateWithoutBoardInput[];
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutBoardInput | Prisma.BoardGroupCreateOrConnectWithoutBoardInput[];
    createMany?: Prisma.BoardGroupCreateManyBoardInputEnvelope;
    connect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
};
export type BoardGroupUncheckedCreateNestedManyWithoutBoardInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput> | Prisma.BoardGroupCreateWithoutBoardInput[] | Prisma.BoardGroupUncheckedCreateWithoutBoardInput[];
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutBoardInput | Prisma.BoardGroupCreateOrConnectWithoutBoardInput[];
    createMany?: Prisma.BoardGroupCreateManyBoardInputEnvelope;
    connect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
};
export type BoardGroupUpdateManyWithoutBoardNestedInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput> | Prisma.BoardGroupCreateWithoutBoardInput[] | Prisma.BoardGroupUncheckedCreateWithoutBoardInput[];
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutBoardInput | Prisma.BoardGroupCreateOrConnectWithoutBoardInput[];
    upsert?: Prisma.BoardGroupUpsertWithWhereUniqueWithoutBoardInput | Prisma.BoardGroupUpsertWithWhereUniqueWithoutBoardInput[];
    createMany?: Prisma.BoardGroupCreateManyBoardInputEnvelope;
    set?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    disconnect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    delete?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    connect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    update?: Prisma.BoardGroupUpdateWithWhereUniqueWithoutBoardInput | Prisma.BoardGroupUpdateWithWhereUniqueWithoutBoardInput[];
    updateMany?: Prisma.BoardGroupUpdateManyWithWhereWithoutBoardInput | Prisma.BoardGroupUpdateManyWithWhereWithoutBoardInput[];
    deleteMany?: Prisma.BoardGroupScalarWhereInput | Prisma.BoardGroupScalarWhereInput[];
};
export type BoardGroupUncheckedUpdateManyWithoutBoardNestedInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput> | Prisma.BoardGroupCreateWithoutBoardInput[] | Prisma.BoardGroupUncheckedCreateWithoutBoardInput[];
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutBoardInput | Prisma.BoardGroupCreateOrConnectWithoutBoardInput[];
    upsert?: Prisma.BoardGroupUpsertWithWhereUniqueWithoutBoardInput | Prisma.BoardGroupUpsertWithWhereUniqueWithoutBoardInput[];
    createMany?: Prisma.BoardGroupCreateManyBoardInputEnvelope;
    set?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    disconnect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    delete?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    connect?: Prisma.BoardGroupWhereUniqueInput | Prisma.BoardGroupWhereUniqueInput[];
    update?: Prisma.BoardGroupUpdateWithWhereUniqueWithoutBoardInput | Prisma.BoardGroupUpdateWithWhereUniqueWithoutBoardInput[];
    updateMany?: Prisma.BoardGroupUpdateManyWithWhereWithoutBoardInput | Prisma.BoardGroupUpdateManyWithWhereWithoutBoardInput[];
    deleteMany?: Prisma.BoardGroupScalarWhereInput | Prisma.BoardGroupScalarWhereInput[];
};
export type BoardGroupCreateNestedOneWithoutTasksInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutTasksInput, Prisma.BoardGroupUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutTasksInput;
    connect?: Prisma.BoardGroupWhereUniqueInput;
};
export type BoardGroupUpdateOneRequiredWithoutTasksNestedInput = {
    create?: Prisma.XOR<Prisma.BoardGroupCreateWithoutTasksInput, Prisma.BoardGroupUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.BoardGroupCreateOrConnectWithoutTasksInput;
    upsert?: Prisma.BoardGroupUpsertWithoutTasksInput;
    connect?: Prisma.BoardGroupWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.BoardGroupUpdateToOneWithWhereWithoutTasksInput, Prisma.BoardGroupUpdateWithoutTasksInput>, Prisma.BoardGroupUncheckedUpdateWithoutTasksInput>;
};
export type BoardGroupCreateWithoutBoardInput = {
    id?: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tasks?: Prisma.TaskCreateNestedManyWithoutGroupInput;
};
export type BoardGroupUncheckedCreateWithoutBoardInput = {
    id?: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutGroupInput;
};
export type BoardGroupCreateOrConnectWithoutBoardInput = {
    where: Prisma.BoardGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput>;
};
export type BoardGroupCreateManyBoardInputEnvelope = {
    data: Prisma.BoardGroupCreateManyBoardInput | Prisma.BoardGroupCreateManyBoardInput[];
    skipDuplicates?: boolean;
};
export type BoardGroupUpsertWithWhereUniqueWithoutBoardInput = {
    where: Prisma.BoardGroupWhereUniqueInput;
    update: Prisma.XOR<Prisma.BoardGroupUpdateWithoutBoardInput, Prisma.BoardGroupUncheckedUpdateWithoutBoardInput>;
    create: Prisma.XOR<Prisma.BoardGroupCreateWithoutBoardInput, Prisma.BoardGroupUncheckedCreateWithoutBoardInput>;
};
export type BoardGroupUpdateWithWhereUniqueWithoutBoardInput = {
    where: Prisma.BoardGroupWhereUniqueInput;
    data: Prisma.XOR<Prisma.BoardGroupUpdateWithoutBoardInput, Prisma.BoardGroupUncheckedUpdateWithoutBoardInput>;
};
export type BoardGroupUpdateManyWithWhereWithoutBoardInput = {
    where: Prisma.BoardGroupScalarWhereInput;
    data: Prisma.XOR<Prisma.BoardGroupUpdateManyMutationInput, Prisma.BoardGroupUncheckedUpdateManyWithoutBoardInput>;
};
export type BoardGroupScalarWhereInput = {
    AND?: Prisma.BoardGroupScalarWhereInput | Prisma.BoardGroupScalarWhereInput[];
    OR?: Prisma.BoardGroupScalarWhereInput[];
    NOT?: Prisma.BoardGroupScalarWhereInput | Prisma.BoardGroupScalarWhereInput[];
    id?: Prisma.UuidFilter<"BoardGroup"> | string;
    boardId?: Prisma.UuidFilter<"BoardGroup"> | string;
    name?: Prisma.StringFilter<"BoardGroup"> | string;
    position?: Prisma.IntFilter<"BoardGroup"> | number;
    color?: Prisma.StringNullableFilter<"BoardGroup"> | string | null;
    isDone?: Prisma.BoolFilter<"BoardGroup"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"BoardGroup"> | Date | string;
};
export type BoardGroupCreateWithoutTasksInput = {
    id?: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    board: Prisma.BoardCreateNestedOneWithoutGroupsInput;
};
export type BoardGroupUncheckedCreateWithoutTasksInput = {
    id?: string;
    boardId: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BoardGroupCreateOrConnectWithoutTasksInput = {
    where: Prisma.BoardGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardGroupCreateWithoutTasksInput, Prisma.BoardGroupUncheckedCreateWithoutTasksInput>;
};
export type BoardGroupUpsertWithoutTasksInput = {
    update: Prisma.XOR<Prisma.BoardGroupUpdateWithoutTasksInput, Prisma.BoardGroupUncheckedUpdateWithoutTasksInput>;
    create: Prisma.XOR<Prisma.BoardGroupCreateWithoutTasksInput, Prisma.BoardGroupUncheckedCreateWithoutTasksInput>;
    where?: Prisma.BoardGroupWhereInput;
};
export type BoardGroupUpdateToOneWithWhereWithoutTasksInput = {
    where?: Prisma.BoardGroupWhereInput;
    data: Prisma.XOR<Prisma.BoardGroupUpdateWithoutTasksInput, Prisma.BoardGroupUncheckedUpdateWithoutTasksInput>;
};
export type BoardGroupUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    board?: Prisma.BoardUpdateOneRequiredWithoutGroupsNestedInput;
};
export type BoardGroupUncheckedUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    boardId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardGroupCreateManyBoardInput = {
    id?: string;
    name: string;
    position?: number;
    color?: string | null;
    isDone?: boolean;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BoardGroupUpdateWithoutBoardInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tasks?: Prisma.TaskUpdateManyWithoutGroupNestedInput;
};
export type BoardGroupUncheckedUpdateWithoutBoardInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutGroupNestedInput;
};
export type BoardGroupUncheckedUpdateManyWithoutBoardInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    color?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    isDone?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BoardGroupCountOutputType = {
    tasks: number;
};
export type BoardGroupCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    tasks?: boolean | BoardGroupCountOutputTypeCountTasksArgs;
};
export type BoardGroupCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupCountOutputTypeSelect<ExtArgs> | null;
};
export type BoardGroupCountOutputTypeCountTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
export type BoardGroupSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    boardId?: boolean;
    name?: boolean;
    position?: boolean;
    color?: boolean;
    isDone?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
    tasks?: boolean | Prisma.BoardGroup$tasksArgs<ExtArgs>;
    _count?: boolean | Prisma.BoardGroupCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["boardGroup"]>;
export type BoardGroupSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    boardId?: boolean;
    name?: boolean;
    position?: boolean;
    color?: boolean;
    isDone?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["boardGroup"]>;
export type BoardGroupSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    boardId?: boolean;
    name?: boolean;
    position?: boolean;
    color?: boolean;
    isDone?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["boardGroup"]>;
export type BoardGroupSelectScalar = {
    id?: boolean;
    boardId?: boolean;
    name?: boolean;
    position?: boolean;
    color?: boolean;
    isDone?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BoardGroupOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "boardId" | "name" | "position" | "color" | "isDone" | "createdAt" | "updatedAt", ExtArgs["result"]["boardGroup"]>;
export type BoardGroupInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
    tasks?: boolean | Prisma.BoardGroup$tasksArgs<ExtArgs>;
    _count?: boolean | Prisma.BoardGroupCountOutputTypeDefaultArgs<ExtArgs>;
};
export type BoardGroupIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
};
export type BoardGroupIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    board?: boolean | Prisma.BoardDefaultArgs<ExtArgs>;
};
export type $BoardGroupPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "BoardGroup";
    objects: {
        board: Prisma.$BoardPayload<ExtArgs>;
        tasks: Prisma.$TaskPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        boardId: string;
        name: string;
        position: number;
        color: string | null;
        isDone: boolean;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["boardGroup"]>;
    composites: {};
};
export type BoardGroupGetPayload<S extends boolean | null | undefined | BoardGroupDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload, S>;
export type BoardGroupCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BoardGroupFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BoardGroupCountAggregateInputType | true;
};
export interface BoardGroupDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['BoardGroup'];
        meta: {
            name: 'BoardGroup';
        };
    };
    findUnique<T extends BoardGroupFindUniqueArgs>(args: Prisma.SelectSubset<T, BoardGroupFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BoardGroupFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BoardGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BoardGroupFindFirstArgs>(args?: Prisma.SelectSubset<T, BoardGroupFindFirstArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BoardGroupFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BoardGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BoardGroupFindManyArgs>(args?: Prisma.SelectSubset<T, BoardGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BoardGroupCreateArgs>(args: Prisma.SelectSubset<T, BoardGroupCreateArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BoardGroupCreateManyArgs>(args?: Prisma.SelectSubset<T, BoardGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BoardGroupCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BoardGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BoardGroupDeleteArgs>(args: Prisma.SelectSubset<T, BoardGroupDeleteArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BoardGroupUpdateArgs>(args: Prisma.SelectSubset<T, BoardGroupUpdateArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BoardGroupDeleteManyArgs>(args?: Prisma.SelectSubset<T, BoardGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BoardGroupUpdateManyArgs>(args: Prisma.SelectSubset<T, BoardGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BoardGroupUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BoardGroupUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BoardGroupUpsertArgs>(args: Prisma.SelectSubset<T, BoardGroupUpsertArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BoardGroupCountArgs>(args?: Prisma.Subset<T, BoardGroupCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BoardGroupCountAggregateOutputType> : number>;
    aggregate<T extends BoardGroupAggregateArgs>(args: Prisma.Subset<T, BoardGroupAggregateArgs>): Prisma.PrismaPromise<GetBoardGroupAggregateType<T>>;
    groupBy<T extends BoardGroupGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BoardGroupGroupByArgs['orderBy'];
    } : {
        orderBy?: BoardGroupGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BoardGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBoardGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BoardGroupFieldRefs;
}
export interface Prisma__BoardGroupClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    board<T extends Prisma.BoardDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BoardDefaultArgs<ExtArgs>>): Prisma.Prisma__BoardClient<runtime.Types.Result.GetResult<Prisma.$BoardPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    tasks<T extends Prisma.BoardGroup$tasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BoardGroup$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BoardGroupFieldRefs {
    readonly id: Prisma.FieldRef<"BoardGroup", 'String'>;
    readonly boardId: Prisma.FieldRef<"BoardGroup", 'String'>;
    readonly name: Prisma.FieldRef<"BoardGroup", 'String'>;
    readonly position: Prisma.FieldRef<"BoardGroup", 'Int'>;
    readonly color: Prisma.FieldRef<"BoardGroup", 'String'>;
    readonly isDone: Prisma.FieldRef<"BoardGroup", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"BoardGroup", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"BoardGroup", 'DateTime'>;
}
export type BoardGroupFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    where: Prisma.BoardGroupWhereUniqueInput;
};
export type BoardGroupFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    where: Prisma.BoardGroupWhereUniqueInput;
};
export type BoardGroupFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BoardGroupFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BoardGroupFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BoardGroupCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardGroupCreateInput, Prisma.BoardGroupUncheckedCreateInput>;
};
export type BoardGroupCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BoardGroupCreateManyInput | Prisma.BoardGroupCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BoardGroupCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    data: Prisma.BoardGroupCreateManyInput | Prisma.BoardGroupCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BoardGroupIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BoardGroupUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardGroupUpdateInput, Prisma.BoardGroupUncheckedUpdateInput>;
    where: Prisma.BoardGroupWhereUniqueInput;
};
export type BoardGroupUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BoardGroupUpdateManyMutationInput, Prisma.BoardGroupUncheckedUpdateManyInput>;
    where?: Prisma.BoardGroupWhereInput;
    limit?: number;
};
export type BoardGroupUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BoardGroupUpdateManyMutationInput, Prisma.BoardGroupUncheckedUpdateManyInput>;
    where?: Prisma.BoardGroupWhereInput;
    limit?: number;
    include?: Prisma.BoardGroupIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BoardGroupUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    where: Prisma.BoardGroupWhereUniqueInput;
    create: Prisma.XOR<Prisma.BoardGroupCreateInput, Prisma.BoardGroupUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BoardGroupUpdateInput, Prisma.BoardGroupUncheckedUpdateInput>;
};
export type BoardGroupDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
    where: Prisma.BoardGroupWhereUniqueInput;
};
export type BoardGroupDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BoardGroupWhereInput;
    limit?: number;
};
export type BoardGroup$tasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BoardGroupDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BoardGroupSelect<ExtArgs> | null;
    omit?: Prisma.BoardGroupOmit<ExtArgs> | null;
    include?: Prisma.BoardGroupInclude<ExtArgs> | null;
};
