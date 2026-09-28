import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TaskModel = runtime.Types.Result.DefaultSelection<Prisma.$TaskPayload>;
export type AggregateTask = {
    _count: TaskCountAggregateOutputType | null;
    _avg: TaskAvgAggregateOutputType | null;
    _sum: TaskSumAggregateOutputType | null;
    _min: TaskMinAggregateOutputType | null;
    _max: TaskMaxAggregateOutputType | null;
};
export type TaskAvgAggregateOutputType = {
    position: number | null;
};
export type TaskSumAggregateOutputType = {
    position: number | null;
};
export type TaskMinAggregateOutputType = {
    id: string | null;
    groupId: string | null;
    title: string | null;
    description: string | null;
    priority: $Enums.Priority | null;
    startDate: Date | null;
    dueDate: Date | null;
    position: number | null;
    isArchived: boolean | null;
    completedAt: Date | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TaskMaxAggregateOutputType = {
    id: string | null;
    groupId: string | null;
    title: string | null;
    description: string | null;
    priority: $Enums.Priority | null;
    startDate: Date | null;
    dueDate: Date | null;
    position: number | null;
    isArchived: boolean | null;
    completedAt: Date | null;
    createdBy: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type TaskCountAggregateOutputType = {
    id: number;
    groupId: number;
    title: number;
    description: number;
    priority: number;
    startDate: number;
    dueDate: number;
    position: number;
    isArchived: number;
    completedAt: number;
    createdBy: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type TaskAvgAggregateInputType = {
    position?: true;
};
export type TaskSumAggregateInputType = {
    position?: true;
};
export type TaskMinAggregateInputType = {
    id?: true;
    groupId?: true;
    title?: true;
    description?: true;
    priority?: true;
    startDate?: true;
    dueDate?: true;
    position?: true;
    isArchived?: true;
    completedAt?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TaskMaxAggregateInputType = {
    id?: true;
    groupId?: true;
    title?: true;
    description?: true;
    priority?: true;
    startDate?: true;
    dueDate?: true;
    position?: true;
    isArchived?: true;
    completedAt?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type TaskCountAggregateInputType = {
    id?: true;
    groupId?: true;
    title?: true;
    description?: true;
    priority?: true;
    startDate?: true;
    dueDate?: true;
    position?: true;
    isArchived?: true;
    completedAt?: true;
    createdBy?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type TaskAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    cursor?: Prisma.TaskWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TaskCountAggregateInputType;
    _avg?: TaskAvgAggregateInputType;
    _sum?: TaskSumAggregateInputType;
    _min?: TaskMinAggregateInputType;
    _max?: TaskMaxAggregateInputType;
};
export type GetTaskAggregateType<T extends TaskAggregateArgs> = {
    [P in keyof T & keyof AggregateTask]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTask[P]> : Prisma.GetScalarType<T[P], AggregateTask[P]>;
};
export type TaskGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithAggregationInput | Prisma.TaskOrderByWithAggregationInput[];
    by: Prisma.TaskScalarFieldEnum[] | Prisma.TaskScalarFieldEnum;
    having?: Prisma.TaskScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TaskCountAggregateInputType | true;
    _avg?: TaskAvgAggregateInputType;
    _sum?: TaskSumAggregateInputType;
    _min?: TaskMinAggregateInputType;
    _max?: TaskMaxAggregateInputType;
};
export type TaskGroupByOutputType = {
    id: string;
    groupId: string;
    title: string;
    description: string | null;
    priority: $Enums.Priority;
    startDate: Date | null;
    dueDate: Date | null;
    position: number;
    isArchived: boolean;
    completedAt: Date | null;
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
    _count: TaskCountAggregateOutputType | null;
    _avg: TaskAvgAggregateOutputType | null;
    _sum: TaskSumAggregateOutputType | null;
    _min: TaskMinAggregateOutputType | null;
    _max: TaskMaxAggregateOutputType | null;
};
export type GetTaskGroupByPayload<T extends TaskGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TaskGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TaskGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TaskGroupByOutputType[P]>;
}>>;
export type TaskWhereInput = {
    AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    OR?: Prisma.TaskWhereInput[];
    NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    id?: Prisma.UuidFilter<"Task"> | string;
    groupId?: Prisma.UuidFilter<"Task"> | string;
    title?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    startDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    position?: Prisma.IntFilter<"Task"> | number;
    isArchived?: Prisma.BoolFilter<"Task"> | boolean;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    createdBy?: Prisma.UuidFilter<"Task"> | string;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    group?: Prisma.XOR<Prisma.BoardGroupScalarRelationFilter, Prisma.BoardGroupWhereInput>;
    assignees?: Prisma.TaskAssigneeListRelationFilter;
    comments?: Prisma.TaskCommentListRelationFilter;
    attachments?: Prisma.TaskAttachmentListRelationFilter;
};
export type TaskOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    group?: Prisma.BoardGroupOrderByWithRelationInput;
    assignees?: Prisma.TaskAssigneeOrderByRelationAggregateInput;
    comments?: Prisma.TaskCommentOrderByRelationAggregateInput;
    attachments?: Prisma.TaskAttachmentOrderByRelationAggregateInput;
};
export type TaskWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    OR?: Prisma.TaskWhereInput[];
    NOT?: Prisma.TaskWhereInput | Prisma.TaskWhereInput[];
    groupId?: Prisma.UuidFilter<"Task"> | string;
    title?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    startDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    position?: Prisma.IntFilter<"Task"> | number;
    isArchived?: Prisma.BoolFilter<"Task"> | boolean;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    createdBy?: Prisma.UuidFilter<"Task"> | string;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    group?: Prisma.XOR<Prisma.BoardGroupScalarRelationFilter, Prisma.BoardGroupWhereInput>;
    assignees?: Prisma.TaskAssigneeListRelationFilter;
    comments?: Prisma.TaskCommentListRelationFilter;
    attachments?: Prisma.TaskAttachmentListRelationFilter;
}, "id">;
export type TaskOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    startDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    dueDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.TaskCountOrderByAggregateInput;
    _avg?: Prisma.TaskAvgOrderByAggregateInput;
    _max?: Prisma.TaskMaxOrderByAggregateInput;
    _min?: Prisma.TaskMinOrderByAggregateInput;
    _sum?: Prisma.TaskSumOrderByAggregateInput;
};
export type TaskScalarWhereWithAggregatesInput = {
    AND?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[];
    OR?: Prisma.TaskScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TaskScalarWhereWithAggregatesInput | Prisma.TaskScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Task"> | string;
    groupId?: Prisma.UuidWithAggregatesFilter<"Task"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Task"> | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Task"> | string | null;
    priority?: Prisma.EnumPriorityWithAggregatesFilter<"Task"> | $Enums.Priority;
    startDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null;
    position?: Prisma.IntWithAggregatesFilter<"Task"> | number;
    isArchived?: Prisma.BoolWithAggregatesFilter<"Task"> | boolean;
    completedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Task"> | Date | string | null;
    createdBy?: Prisma.UuidWithAggregatesFilter<"Task"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Task"> | Date | string;
};
export type TaskCreateInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    group: Prisma.BoardGroupCreateNestedOneWithoutTasksInput;
    assignees?: Prisma.TaskAssigneeCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateInput = {
    id?: string;
    groupId: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    group?: Prisma.BoardGroupUpdateOneRequiredWithoutTasksNestedInput;
    assignees?: Prisma.TaskAssigneeUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateManyInput = {
    id?: string;
    groupId: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskListRelationFilter = {
    every?: Prisma.TaskWhereInput;
    some?: Prisma.TaskWhereInput;
    none?: Prisma.TaskWhereInput;
};
export type TaskOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TaskCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskAvgOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type TaskMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    groupId?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    priority?: Prisma.SortOrder;
    startDate?: Prisma.SortOrder;
    dueDate?: Prisma.SortOrder;
    position?: Prisma.SortOrder;
    isArchived?: Prisma.SortOrder;
    completedAt?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type TaskSumOrderByAggregateInput = {
    position?: Prisma.SortOrder;
};
export type TaskScalarRelationFilter = {
    is?: Prisma.TaskWhereInput;
    isNot?: Prisma.TaskWhereInput;
};
export type TaskCreateNestedManyWithoutGroupInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput> | Prisma.TaskCreateWithoutGroupInput[] | Prisma.TaskUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutGroupInput | Prisma.TaskCreateOrConnectWithoutGroupInput[];
    createMany?: Prisma.TaskCreateManyGroupInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUncheckedCreateNestedManyWithoutGroupInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput> | Prisma.TaskCreateWithoutGroupInput[] | Prisma.TaskUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutGroupInput | Prisma.TaskCreateOrConnectWithoutGroupInput[];
    createMany?: Prisma.TaskCreateManyGroupInputEnvelope;
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
};
export type TaskUpdateManyWithoutGroupNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput> | Prisma.TaskCreateWithoutGroupInput[] | Prisma.TaskUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutGroupInput | Prisma.TaskCreateOrConnectWithoutGroupInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutGroupInput | Prisma.TaskUpsertWithWhereUniqueWithoutGroupInput[];
    createMany?: Prisma.TaskCreateManyGroupInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutGroupInput | Prisma.TaskUpdateWithWhereUniqueWithoutGroupInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutGroupInput | Prisma.TaskUpdateManyWithWhereWithoutGroupInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskUncheckedUpdateManyWithoutGroupNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput> | Prisma.TaskCreateWithoutGroupInput[] | Prisma.TaskUncheckedCreateWithoutGroupInput[];
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutGroupInput | Prisma.TaskCreateOrConnectWithoutGroupInput[];
    upsert?: Prisma.TaskUpsertWithWhereUniqueWithoutGroupInput | Prisma.TaskUpsertWithWhereUniqueWithoutGroupInput[];
    createMany?: Prisma.TaskCreateManyGroupInputEnvelope;
    set?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    disconnect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    delete?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    connect?: Prisma.TaskWhereUniqueInput | Prisma.TaskWhereUniqueInput[];
    update?: Prisma.TaskUpdateWithWhereUniqueWithoutGroupInput | Prisma.TaskUpdateWithWhereUniqueWithoutGroupInput[];
    updateMany?: Prisma.TaskUpdateManyWithWhereWithoutGroupInput | Prisma.TaskUpdateManyWithWhereWithoutGroupInput[];
    deleteMany?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
};
export type TaskCreateNestedOneWithoutAssigneesInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneRequiredWithoutAssigneesNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAssigneesInput;
    upsert?: Prisma.TaskUpsertWithoutAssigneesInput;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutAssigneesInput, Prisma.TaskUpdateWithoutAssigneesInput>, Prisma.TaskUncheckedUpdateWithoutAssigneesInput>;
};
export type TaskCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.TaskUpsertWithoutCommentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutCommentsInput, Prisma.TaskUpdateWithoutCommentsInput>, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
};
export type TaskCreateNestedOneWithoutAttachmentsInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAttachmentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateOneRequiredWithoutAttachmentsNestedInput = {
    create?: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    connectOrCreate?: Prisma.TaskCreateOrConnectWithoutAttachmentsInput;
    upsert?: Prisma.TaskUpsertWithoutAttachmentsInput;
    connect?: Prisma.TaskWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TaskUpdateToOneWithWhereWithoutAttachmentsInput, Prisma.TaskUpdateWithoutAttachmentsInput>, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
};
export type TaskCreateWithoutGroupInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.TaskAssigneeCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutGroupInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutGroupInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput>;
};
export type TaskCreateManyGroupInputEnvelope = {
    data: Prisma.TaskCreateManyGroupInput | Prisma.TaskCreateManyGroupInput[];
    skipDuplicates?: boolean;
};
export type TaskUpsertWithWhereUniqueWithoutGroupInput = {
    where: Prisma.TaskWhereUniqueInput;
    update: Prisma.XOR<Prisma.TaskUpdateWithoutGroupInput, Prisma.TaskUncheckedUpdateWithoutGroupInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutGroupInput, Prisma.TaskUncheckedCreateWithoutGroupInput>;
};
export type TaskUpdateWithWhereUniqueWithoutGroupInput = {
    where: Prisma.TaskWhereUniqueInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutGroupInput, Prisma.TaskUncheckedUpdateWithoutGroupInput>;
};
export type TaskUpdateManyWithWhereWithoutGroupInput = {
    where: Prisma.TaskScalarWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyWithoutGroupInput>;
};
export type TaskScalarWhereInput = {
    AND?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
    OR?: Prisma.TaskScalarWhereInput[];
    NOT?: Prisma.TaskScalarWhereInput | Prisma.TaskScalarWhereInput[];
    id?: Prisma.UuidFilter<"Task"> | string;
    groupId?: Prisma.UuidFilter<"Task"> | string;
    title?: Prisma.StringFilter<"Task"> | string;
    description?: Prisma.StringNullableFilter<"Task"> | string | null;
    priority?: Prisma.EnumPriorityFilter<"Task"> | $Enums.Priority;
    startDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    dueDate?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    position?: Prisma.IntFilter<"Task"> | number;
    isArchived?: Prisma.BoolFilter<"Task"> | boolean;
    completedAt?: Prisma.DateTimeNullableFilter<"Task"> | Date | string | null;
    createdBy?: Prisma.UuidFilter<"Task"> | string;
    createdAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Task"> | Date | string;
};
export type TaskCreateWithoutAssigneesInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    group: Prisma.BoardGroupCreateNestedOneWithoutTasksInput;
    comments?: Prisma.TaskCommentCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutAssigneesInput = {
    id?: string;
    groupId: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    comments?: Prisma.TaskCommentUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutAssigneesInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
};
export type TaskUpsertWithoutAssigneesInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutAssigneesInput, Prisma.TaskUncheckedUpdateWithoutAssigneesInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAssigneesInput, Prisma.TaskUncheckedCreateWithoutAssigneesInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutAssigneesInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutAssigneesInput, Prisma.TaskUncheckedUpdateWithoutAssigneesInput>;
};
export type TaskUpdateWithoutAssigneesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    group?: Prisma.BoardGroupUpdateOneRequiredWithoutTasksNestedInput;
    comments?: Prisma.TaskCommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutAssigneesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.TaskCommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateWithoutCommentsInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    group: Prisma.BoardGroupCreateNestedOneWithoutTasksInput;
    assignees?: Prisma.TaskAssigneeCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutCommentsInput = {
    id?: string;
    groupId: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedCreateNestedManyWithoutTaskInput;
    attachments?: Prisma.TaskAttachmentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutCommentsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
};
export type TaskUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutCommentsInput, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutCommentsInput, Prisma.TaskUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutCommentsInput, Prisma.TaskUncheckedUpdateWithoutCommentsInput>;
};
export type TaskUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    group?: Prisma.BoardGroupUpdateOneRequiredWithoutTasksNestedInput;
    assignees?: Prisma.TaskAssigneeUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateWithoutAttachmentsInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    group: Prisma.BoardGroupCreateNestedOneWithoutTasksInput;
    assignees?: Prisma.TaskAssigneeCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentCreateNestedManyWithoutTaskInput;
};
export type TaskUncheckedCreateWithoutAttachmentsInput = {
    id?: string;
    groupId: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedCreateNestedManyWithoutTaskInput;
    comments?: Prisma.TaskCommentUncheckedCreateNestedManyWithoutTaskInput;
};
export type TaskCreateOrConnectWithoutAttachmentsInput = {
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
};
export type TaskUpsertWithoutAttachmentsInput = {
    update: Prisma.XOR<Prisma.TaskUpdateWithoutAttachmentsInput, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
    create: Prisma.XOR<Prisma.TaskCreateWithoutAttachmentsInput, Prisma.TaskUncheckedCreateWithoutAttachmentsInput>;
    where?: Prisma.TaskWhereInput;
};
export type TaskUpdateToOneWithWhereWithoutAttachmentsInput = {
    where?: Prisma.TaskWhereInput;
    data: Prisma.XOR<Prisma.TaskUpdateWithoutAttachmentsInput, Prisma.TaskUncheckedUpdateWithoutAttachmentsInput>;
};
export type TaskUpdateWithoutAttachmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    group?: Prisma.BoardGroupUpdateOneRequiredWithoutTasksNestedInput;
    assignees?: Prisma.TaskAssigneeUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutAttachmentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    groupId?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskCreateManyGroupInput = {
    id?: string;
    title: string;
    description?: string | null;
    priority?: $Enums.Priority;
    startDate?: Date | string | null;
    dueDate?: Date | string | null;
    position?: number;
    isArchived?: boolean;
    completedAt?: Date | string | null;
    createdBy: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type TaskUpdateWithoutGroupInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.TaskAssigneeUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateWithoutGroupInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    assignees?: Prisma.TaskAssigneeUncheckedUpdateManyWithoutTaskNestedInput;
    comments?: Prisma.TaskCommentUncheckedUpdateManyWithoutTaskNestedInput;
    attachments?: Prisma.TaskAttachmentUncheckedUpdateManyWithoutTaskNestedInput;
};
export type TaskUncheckedUpdateManyWithoutGroupInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    priority?: Prisma.EnumPriorityFieldUpdateOperationsInput | $Enums.Priority;
    startDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    dueDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    position?: Prisma.IntFieldUpdateOperationsInput | number;
    isArchived?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    completedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TaskCountOutputType = {
    assignees: number;
    comments: number;
    attachments: number;
};
export type TaskCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    assignees?: boolean | TaskCountOutputTypeCountAssigneesArgs;
    comments?: boolean | TaskCountOutputTypeCountCommentsArgs;
    attachments?: boolean | TaskCountOutputTypeCountAttachmentsArgs;
};
export type TaskCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskCountOutputTypeSelect<ExtArgs> | null;
};
export type TaskCountOutputTypeCountAssigneesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskAssigneeWhereInput;
};
export type TaskCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskCommentWhereInput;
};
export type TaskCountOutputTypeCountAttachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskAttachmentWhereInput;
};
export type TaskSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    groupId?: boolean;
    title?: boolean;
    description?: boolean;
    priority?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    position?: boolean;
    isArchived?: boolean;
    completedAt?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
    assignees?: boolean | Prisma.Task$assigneesArgs<ExtArgs>;
    comments?: boolean | Prisma.Task$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Task$attachmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.TaskCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    groupId?: boolean;
    title?: boolean;
    description?: boolean;
    priority?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    position?: boolean;
    isArchived?: boolean;
    completedAt?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    groupId?: boolean;
    title?: boolean;
    description?: boolean;
    priority?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    position?: boolean;
    isArchived?: boolean;
    completedAt?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["task"]>;
export type TaskSelectScalar = {
    id?: boolean;
    groupId?: boolean;
    title?: boolean;
    description?: boolean;
    priority?: boolean;
    startDate?: boolean;
    dueDate?: boolean;
    position?: boolean;
    isArchived?: boolean;
    completedAt?: boolean;
    createdBy?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type TaskOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "groupId" | "title" | "description" | "priority" | "startDate" | "dueDate" | "position" | "isArchived" | "completedAt" | "createdBy" | "createdAt" | "updatedAt", ExtArgs["result"]["task"]>;
export type TaskInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
    assignees?: boolean | Prisma.Task$assigneesArgs<ExtArgs>;
    comments?: boolean | Prisma.Task$commentsArgs<ExtArgs>;
    attachments?: boolean | Prisma.Task$attachmentsArgs<ExtArgs>;
    _count?: boolean | Prisma.TaskCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TaskIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
};
export type TaskIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    group?: boolean | Prisma.BoardGroupDefaultArgs<ExtArgs>;
};
export type $TaskPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Task";
    objects: {
        group: Prisma.$BoardGroupPayload<ExtArgs>;
        assignees: Prisma.$TaskAssigneePayload<ExtArgs>[];
        comments: Prisma.$TaskCommentPayload<ExtArgs>[];
        attachments: Prisma.$TaskAttachmentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        groupId: string;
        title: string;
        description: string | null;
        priority: $Enums.Priority;
        startDate: Date | null;
        dueDate: Date | null;
        position: number;
        isArchived: boolean;
        completedAt: Date | null;
        createdBy: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["task"]>;
    composites: {};
};
export type TaskGetPayload<S extends boolean | null | undefined | TaskDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TaskPayload, S>;
export type TaskCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TaskFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TaskCountAggregateInputType | true;
};
export interface TaskDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Task'];
        meta: {
            name: 'Task';
        };
    };
    findUnique<T extends TaskFindUniqueArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TaskFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TaskFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TaskFindFirstArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TaskFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TaskFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TaskFindManyArgs>(args?: Prisma.SelectSubset<T, TaskFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TaskCreateArgs>(args: Prisma.SelectSubset<T, TaskCreateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TaskCreateManyArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TaskCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TaskCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TaskDeleteArgs>(args: Prisma.SelectSubset<T, TaskDeleteArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TaskUpdateArgs>(args: Prisma.SelectSubset<T, TaskUpdateArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TaskDeleteManyArgs>(args?: Prisma.SelectSubset<T, TaskDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TaskUpdateManyArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TaskUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TaskUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TaskUpsertArgs>(args: Prisma.SelectSubset<T, TaskUpsertArgs<ExtArgs>>): Prisma.Prisma__TaskClient<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TaskCountArgs>(args?: Prisma.Subset<T, TaskCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TaskCountAggregateOutputType> : number>;
    aggregate<T extends TaskAggregateArgs>(args: Prisma.Subset<T, TaskAggregateArgs>): Prisma.PrismaPromise<GetTaskAggregateType<T>>;
    groupBy<T extends TaskGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TaskGroupByArgs['orderBy'];
    } : {
        orderBy?: TaskGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TaskGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTaskGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TaskFieldRefs;
}
export interface Prisma__TaskClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    group<T extends Prisma.BoardGroupDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.BoardGroupDefaultArgs<ExtArgs>>): Prisma.Prisma__BoardGroupClient<runtime.Types.Result.GetResult<Prisma.$BoardGroupPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    assignees<T extends Prisma.Task$assigneesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$assigneesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskAssigneePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    comments<T extends Prisma.Task$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskCommentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attachments<T extends Prisma.Task$attachmentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Task$attachmentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskAttachmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TaskFieldRefs {
    readonly id: Prisma.FieldRef<"Task", 'String'>;
    readonly groupId: Prisma.FieldRef<"Task", 'String'>;
    readonly title: Prisma.FieldRef<"Task", 'String'>;
    readonly description: Prisma.FieldRef<"Task", 'String'>;
    readonly priority: Prisma.FieldRef<"Task", 'Priority'>;
    readonly startDate: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly dueDate: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly position: Prisma.FieldRef<"Task", 'Int'>;
    readonly isArchived: Prisma.FieldRef<"Task", 'Boolean'>;
    readonly completedAt: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly createdBy: Prisma.FieldRef<"Task", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Task", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Task", 'DateTime'>;
}
export type TaskFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where: Prisma.TaskWhereUniqueInput;
};
export type TaskFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where: Prisma.TaskWhereUniqueInput;
};
export type TaskFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TaskFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TaskFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TaskCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>;
};
export type TaskCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TaskCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    data: Prisma.TaskCreateManyInput | Prisma.TaskCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TaskIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TaskUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>;
    where: Prisma.TaskWhereUniqueInput;
};
export type TaskUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>;
    where?: Prisma.TaskWhereInput;
    limit?: number;
};
export type TaskUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TaskUpdateManyMutationInput, Prisma.TaskUncheckedUpdateManyInput>;
    where?: Prisma.TaskWhereInput;
    limit?: number;
    include?: Prisma.TaskIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TaskUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where: Prisma.TaskWhereUniqueInput;
    create: Prisma.XOR<Prisma.TaskCreateInput, Prisma.TaskUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TaskUpdateInput, Prisma.TaskUncheckedUpdateInput>;
};
export type TaskDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where: Prisma.TaskWhereUniqueInput;
};
export type TaskDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
    limit?: number;
};
export type Task$assigneesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskAssigneeSelect<ExtArgs> | null;
    omit?: Prisma.TaskAssigneeOmit<ExtArgs> | null;
    include?: Prisma.TaskAssigneeInclude<ExtArgs> | null;
    where?: Prisma.TaskAssigneeWhereInput;
    orderBy?: Prisma.TaskAssigneeOrderByWithRelationInput | Prisma.TaskAssigneeOrderByWithRelationInput[];
    cursor?: Prisma.TaskAssigneeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskAssigneeScalarFieldEnum | Prisma.TaskAssigneeScalarFieldEnum[];
};
export type Task$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskCommentSelect<ExtArgs> | null;
    omit?: Prisma.TaskCommentOmit<ExtArgs> | null;
    include?: Prisma.TaskCommentInclude<ExtArgs> | null;
    where?: Prisma.TaskCommentWhereInput;
    orderBy?: Prisma.TaskCommentOrderByWithRelationInput | Prisma.TaskCommentOrderByWithRelationInput[];
    cursor?: Prisma.TaskCommentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskCommentScalarFieldEnum | Prisma.TaskCommentScalarFieldEnum[];
};
export type Task$attachmentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskAttachmentSelect<ExtArgs> | null;
    omit?: Prisma.TaskAttachmentOmit<ExtArgs> | null;
    include?: Prisma.TaskAttachmentInclude<ExtArgs> | null;
    where?: Prisma.TaskAttachmentWhereInput;
    orderBy?: Prisma.TaskAttachmentOrderByWithRelationInput | Prisma.TaskAttachmentOrderByWithRelationInput[];
    cursor?: Prisma.TaskAttachmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskAttachmentScalarFieldEnum | Prisma.TaskAttachmentScalarFieldEnum[];
};
export type TaskDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TaskSelect<ExtArgs> | null;
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    include?: Prisma.TaskInclude<ExtArgs> | null;
};
