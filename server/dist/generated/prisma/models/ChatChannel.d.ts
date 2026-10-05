import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ChatChannelModel = runtime.Types.Result.DefaultSelection<Prisma.$ChatChannelPayload>;
export type AggregateChatChannel = {
    _count: ChatChannelCountAggregateOutputType | null;
    _min: ChatChannelMinAggregateOutputType | null;
    _max: ChatChannelMaxAggregateOutputType | null;
};
export type ChatChannelMinAggregateOutputType = {
    id: string | null;
    type: $Enums.ChatChannelType | null;
    projectId: string | null;
    name: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ChatChannelMaxAggregateOutputType = {
    id: string | null;
    type: $Enums.ChatChannelType | null;
    projectId: string | null;
    name: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type ChatChannelCountAggregateOutputType = {
    id: number;
    type: number;
    projectId: number;
    name: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type ChatChannelMinAggregateInputType = {
    id?: true;
    type?: true;
    projectId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ChatChannelMaxAggregateInputType = {
    id?: true;
    type?: true;
    projectId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type ChatChannelCountAggregateInputType = {
    id?: true;
    type?: true;
    projectId?: true;
    name?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type ChatChannelAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatChannelWhereInput;
    orderBy?: Prisma.ChatChannelOrderByWithRelationInput | Prisma.ChatChannelOrderByWithRelationInput[];
    cursor?: Prisma.ChatChannelWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChatChannelCountAggregateInputType;
    _min?: ChatChannelMinAggregateInputType;
    _max?: ChatChannelMaxAggregateInputType;
};
export type GetChatChannelAggregateType<T extends ChatChannelAggregateArgs> = {
    [P in keyof T & keyof AggregateChatChannel]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChatChannel[P]> : Prisma.GetScalarType<T[P], AggregateChatChannel[P]>;
};
export type ChatChannelGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatChannelWhereInput;
    orderBy?: Prisma.ChatChannelOrderByWithAggregationInput | Prisma.ChatChannelOrderByWithAggregationInput[];
    by: Prisma.ChatChannelScalarFieldEnum[] | Prisma.ChatChannelScalarFieldEnum;
    having?: Prisma.ChatChannelScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChatChannelCountAggregateInputType | true;
    _min?: ChatChannelMinAggregateInputType;
    _max?: ChatChannelMaxAggregateInputType;
};
export type ChatChannelGroupByOutputType = {
    id: string;
    type: $Enums.ChatChannelType;
    projectId: string | null;
    name: string;
    createdAt: Date;
    updatedAt: Date;
    _count: ChatChannelCountAggregateOutputType | null;
    _min: ChatChannelMinAggregateOutputType | null;
    _max: ChatChannelMaxAggregateOutputType | null;
};
export type GetChatChannelGroupByPayload<T extends ChatChannelGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChatChannelGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChatChannelGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChatChannelGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChatChannelGroupByOutputType[P]>;
}>>;
export type ChatChannelWhereInput = {
    AND?: Prisma.ChatChannelWhereInput | Prisma.ChatChannelWhereInput[];
    OR?: Prisma.ChatChannelWhereInput[];
    NOT?: Prisma.ChatChannelWhereInput | Prisma.ChatChannelWhereInput[];
    id?: Prisma.UuidFilter<"ChatChannel"> | string;
    type?: Prisma.EnumChatChannelTypeFilter<"ChatChannel"> | $Enums.ChatChannelType;
    projectId?: Prisma.UuidNullableFilter<"ChatChannel"> | string | null;
    name?: Prisma.StringFilter<"ChatChannel"> | string;
    createdAt?: Prisma.DateTimeFilter<"ChatChannel"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ChatChannel"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectNullableScalarRelationFilter, Prisma.ProjectWhereInput> | null;
    messages?: Prisma.ChatMessageListRelationFilter;
    readStates?: Prisma.ChatReadStateListRelationFilter;
};
export type ChatChannelOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    projectId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    project?: Prisma.ProjectOrderByWithRelationInput;
    messages?: Prisma.ChatMessageOrderByRelationAggregateInput;
    readStates?: Prisma.ChatReadStateOrderByRelationAggregateInput;
};
export type ChatChannelWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    projectId?: string;
    AND?: Prisma.ChatChannelWhereInput | Prisma.ChatChannelWhereInput[];
    OR?: Prisma.ChatChannelWhereInput[];
    NOT?: Prisma.ChatChannelWhereInput | Prisma.ChatChannelWhereInput[];
    type?: Prisma.EnumChatChannelTypeFilter<"ChatChannel"> | $Enums.ChatChannelType;
    name?: Prisma.StringFilter<"ChatChannel"> | string;
    createdAt?: Prisma.DateTimeFilter<"ChatChannel"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"ChatChannel"> | Date | string;
    project?: Prisma.XOR<Prisma.ProjectNullableScalarRelationFilter, Prisma.ProjectWhereInput> | null;
    messages?: Prisma.ChatMessageListRelationFilter;
    readStates?: Prisma.ChatReadStateListRelationFilter;
}, "id" | "projectId">;
export type ChatChannelOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    projectId?: Prisma.SortOrderInput | Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.ChatChannelCountOrderByAggregateInput;
    _max?: Prisma.ChatChannelMaxOrderByAggregateInput;
    _min?: Prisma.ChatChannelMinOrderByAggregateInput;
};
export type ChatChannelScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChatChannelScalarWhereWithAggregatesInput | Prisma.ChatChannelScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChatChannelScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChatChannelScalarWhereWithAggregatesInput | Prisma.ChatChannelScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ChatChannel"> | string;
    type?: Prisma.EnumChatChannelTypeWithAggregatesFilter<"ChatChannel"> | $Enums.ChatChannelType;
    projectId?: Prisma.UuidNullableWithAggregatesFilter<"ChatChannel"> | string | null;
    name?: Prisma.StringWithAggregatesFilter<"ChatChannel"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ChatChannel"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"ChatChannel"> | Date | string;
};
export type ChatChannelCreateInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project?: Prisma.ProjectCreateNestedOneWithoutChatChannelInput;
    messages?: Prisma.ChatMessageCreateNestedManyWithoutChannelInput;
    readStates?: Prisma.ChatReadStateCreateNestedManyWithoutChannelInput;
};
export type ChatChannelUncheckedCreateInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    projectId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    messages?: Prisma.ChatMessageUncheckedCreateNestedManyWithoutChannelInput;
    readStates?: Prisma.ChatReadStateUncheckedCreateNestedManyWithoutChannelInput;
};
export type ChatChannelUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneWithoutChatChannelNestedInput;
    messages?: Prisma.ChatMessageUpdateManyWithoutChannelNestedInput;
    readStates?: Prisma.ChatReadStateUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    projectId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.ChatMessageUncheckedUpdateManyWithoutChannelNestedInput;
    readStates?: Prisma.ChatReadStateUncheckedUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelCreateManyInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    projectId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type ChatChannelUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatChannelUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    projectId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatChannelNullableScalarRelationFilter = {
    is?: Prisma.ChatChannelWhereInput | null;
    isNot?: Prisma.ChatChannelWhereInput | null;
};
export type ChatChannelCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ChatChannelMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ChatChannelMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    projectId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type ChatChannelScalarRelationFilter = {
    is?: Prisma.ChatChannelWhereInput;
    isNot?: Prisma.ChatChannelWhereInput;
};
export type ChatChannelCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutProjectInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelUncheckedCreateNestedOneWithoutProjectInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutProjectInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.ChatChannelUpsertWithoutProjectInput;
    disconnect?: Prisma.ChatChannelWhereInput | boolean;
    delete?: Prisma.ChatChannelWhereInput | boolean;
    connect?: Prisma.ChatChannelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatChannelUpdateToOneWithWhereWithoutProjectInput, Prisma.ChatChannelUpdateWithoutProjectInput>, Prisma.ChatChannelUncheckedUpdateWithoutProjectInput>;
};
export type ChatChannelUncheckedUpdateOneWithoutProjectNestedInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutProjectInput;
    upsert?: Prisma.ChatChannelUpsertWithoutProjectInput;
    disconnect?: Prisma.ChatChannelWhereInput | boolean;
    delete?: Prisma.ChatChannelWhereInput | boolean;
    connect?: Prisma.ChatChannelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatChannelUpdateToOneWithWhereWithoutProjectInput, Prisma.ChatChannelUpdateWithoutProjectInput>, Prisma.ChatChannelUncheckedUpdateWithoutProjectInput>;
};
export type EnumChatChannelTypeFieldUpdateOperationsInput = {
    set?: $Enums.ChatChannelType;
};
export type ChatChannelCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutMessagesInput, Prisma.ChatChannelUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelUpdateOneRequiredWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutMessagesInput, Prisma.ChatChannelUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.ChatChannelUpsertWithoutMessagesInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatChannelUpdateToOneWithWhereWithoutMessagesInput, Prisma.ChatChannelUpdateWithoutMessagesInput>, Prisma.ChatChannelUncheckedUpdateWithoutMessagesInput>;
};
export type ChatChannelCreateNestedOneWithoutReadStatesInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutReadStatesInput, Prisma.ChatChannelUncheckedCreateWithoutReadStatesInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutReadStatesInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelUpdateOneRequiredWithoutReadStatesNestedInput = {
    create?: Prisma.XOR<Prisma.ChatChannelCreateWithoutReadStatesInput, Prisma.ChatChannelUncheckedCreateWithoutReadStatesInput>;
    connectOrCreate?: Prisma.ChatChannelCreateOrConnectWithoutReadStatesInput;
    upsert?: Prisma.ChatChannelUpsertWithoutReadStatesInput;
    connect?: Prisma.ChatChannelWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.ChatChannelUpdateToOneWithWhereWithoutReadStatesInput, Prisma.ChatChannelUpdateWithoutReadStatesInput>, Prisma.ChatChannelUncheckedUpdateWithoutReadStatesInput>;
};
export type ChatChannelCreateWithoutProjectInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    messages?: Prisma.ChatMessageCreateNestedManyWithoutChannelInput;
    readStates?: Prisma.ChatReadStateCreateNestedManyWithoutChannelInput;
};
export type ChatChannelUncheckedCreateWithoutProjectInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    messages?: Prisma.ChatMessageUncheckedCreateNestedManyWithoutChannelInput;
    readStates?: Prisma.ChatReadStateUncheckedCreateNestedManyWithoutChannelInput;
};
export type ChatChannelCreateOrConnectWithoutProjectInput = {
    where: Prisma.ChatChannelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
};
export type ChatChannelUpsertWithoutProjectInput = {
    update: Prisma.XOR<Prisma.ChatChannelUpdateWithoutProjectInput, Prisma.ChatChannelUncheckedUpdateWithoutProjectInput>;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutProjectInput, Prisma.ChatChannelUncheckedCreateWithoutProjectInput>;
    where?: Prisma.ChatChannelWhereInput;
};
export type ChatChannelUpdateToOneWithWhereWithoutProjectInput = {
    where?: Prisma.ChatChannelWhereInput;
    data: Prisma.XOR<Prisma.ChatChannelUpdateWithoutProjectInput, Prisma.ChatChannelUncheckedUpdateWithoutProjectInput>;
};
export type ChatChannelUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.ChatMessageUpdateManyWithoutChannelNestedInput;
    readStates?: Prisma.ChatReadStateUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelUncheckedUpdateWithoutProjectInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.ChatMessageUncheckedUpdateManyWithoutChannelNestedInput;
    readStates?: Prisma.ChatReadStateUncheckedUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelCreateWithoutMessagesInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project?: Prisma.ProjectCreateNestedOneWithoutChatChannelInput;
    readStates?: Prisma.ChatReadStateCreateNestedManyWithoutChannelInput;
};
export type ChatChannelUncheckedCreateWithoutMessagesInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    projectId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    readStates?: Prisma.ChatReadStateUncheckedCreateNestedManyWithoutChannelInput;
};
export type ChatChannelCreateOrConnectWithoutMessagesInput = {
    where: Prisma.ChatChannelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutMessagesInput, Prisma.ChatChannelUncheckedCreateWithoutMessagesInput>;
};
export type ChatChannelUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.ChatChannelUpdateWithoutMessagesInput, Prisma.ChatChannelUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutMessagesInput, Prisma.ChatChannelUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.ChatChannelWhereInput;
};
export type ChatChannelUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.ChatChannelWhereInput;
    data: Prisma.XOR<Prisma.ChatChannelUpdateWithoutMessagesInput, Prisma.ChatChannelUncheckedUpdateWithoutMessagesInput>;
};
export type ChatChannelUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneWithoutChatChannelNestedInput;
    readStates?: Prisma.ChatReadStateUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    projectId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    readStates?: Prisma.ChatReadStateUncheckedUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelCreateWithoutReadStatesInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    project?: Prisma.ProjectCreateNestedOneWithoutChatChannelInput;
    messages?: Prisma.ChatMessageCreateNestedManyWithoutChannelInput;
};
export type ChatChannelUncheckedCreateWithoutReadStatesInput = {
    id?: string;
    type: $Enums.ChatChannelType;
    projectId?: string | null;
    name: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    messages?: Prisma.ChatMessageUncheckedCreateNestedManyWithoutChannelInput;
};
export type ChatChannelCreateOrConnectWithoutReadStatesInput = {
    where: Prisma.ChatChannelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutReadStatesInput, Prisma.ChatChannelUncheckedCreateWithoutReadStatesInput>;
};
export type ChatChannelUpsertWithoutReadStatesInput = {
    update: Prisma.XOR<Prisma.ChatChannelUpdateWithoutReadStatesInput, Prisma.ChatChannelUncheckedUpdateWithoutReadStatesInput>;
    create: Prisma.XOR<Prisma.ChatChannelCreateWithoutReadStatesInput, Prisma.ChatChannelUncheckedCreateWithoutReadStatesInput>;
    where?: Prisma.ChatChannelWhereInput;
};
export type ChatChannelUpdateToOneWithWhereWithoutReadStatesInput = {
    where?: Prisma.ChatChannelWhereInput;
    data: Prisma.XOR<Prisma.ChatChannelUpdateWithoutReadStatesInput, Prisma.ChatChannelUncheckedUpdateWithoutReadStatesInput>;
};
export type ChatChannelUpdateWithoutReadStatesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    project?: Prisma.ProjectUpdateOneWithoutChatChannelNestedInput;
    messages?: Prisma.ChatMessageUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelUncheckedUpdateWithoutReadStatesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumChatChannelTypeFieldUpdateOperationsInput | $Enums.ChatChannelType;
    projectId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    messages?: Prisma.ChatMessageUncheckedUpdateManyWithoutChannelNestedInput;
};
export type ChatChannelCountOutputType = {
    messages: number;
    readStates: number;
};
export type ChatChannelCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    messages?: boolean | ChatChannelCountOutputTypeCountMessagesArgs;
    readStates?: boolean | ChatChannelCountOutputTypeCountReadStatesArgs;
};
export type ChatChannelCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelCountOutputTypeSelect<ExtArgs> | null;
};
export type ChatChannelCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatMessageWhereInput;
};
export type ChatChannelCountOutputTypeCountReadStatesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatReadStateWhereInput;
};
export type ChatChannelSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    projectId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
    messages?: boolean | Prisma.ChatChannel$messagesArgs<ExtArgs>;
    readStates?: boolean | Prisma.ChatChannel$readStatesArgs<ExtArgs>;
    _count?: boolean | Prisma.ChatChannelCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatChannel"]>;
export type ChatChannelSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    projectId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
}, ExtArgs["result"]["chatChannel"]>;
export type ChatChannelSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    type?: boolean;
    projectId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
}, ExtArgs["result"]["chatChannel"]>;
export type ChatChannelSelectScalar = {
    id?: boolean;
    type?: boolean;
    projectId?: boolean;
    name?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type ChatChannelOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "type" | "projectId" | "name" | "createdAt" | "updatedAt", ExtArgs["result"]["chatChannel"]>;
export type ChatChannelInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
    messages?: boolean | Prisma.ChatChannel$messagesArgs<ExtArgs>;
    readStates?: boolean | Prisma.ChatChannel$readStatesArgs<ExtArgs>;
    _count?: boolean | Prisma.ChatChannelCountOutputTypeDefaultArgs<ExtArgs>;
};
export type ChatChannelIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
};
export type ChatChannelIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    project?: boolean | Prisma.ChatChannel$projectArgs<ExtArgs>;
};
export type $ChatChannelPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ChatChannel";
    objects: {
        project: Prisma.$ProjectPayload<ExtArgs> | null;
        messages: Prisma.$ChatMessagePayload<ExtArgs>[];
        readStates: Prisma.$ChatReadStatePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        type: $Enums.ChatChannelType;
        projectId: string | null;
        name: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["chatChannel"]>;
    composites: {};
};
export type ChatChannelGetPayload<S extends boolean | null | undefined | ChatChannelDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload, S>;
export type ChatChannelCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChatChannelFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChatChannelCountAggregateInputType | true;
};
export interface ChatChannelDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ChatChannel'];
        meta: {
            name: 'ChatChannel';
        };
    };
    findUnique<T extends ChatChannelFindUniqueArgs>(args: Prisma.SelectSubset<T, ChatChannelFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChatChannelFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChatChannelFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChatChannelFindFirstArgs>(args?: Prisma.SelectSubset<T, ChatChannelFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChatChannelFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChatChannelFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChatChannelFindManyArgs>(args?: Prisma.SelectSubset<T, ChatChannelFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChatChannelCreateArgs>(args: Prisma.SelectSubset<T, ChatChannelCreateArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChatChannelCreateManyArgs>(args?: Prisma.SelectSubset<T, ChatChannelCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChatChannelCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChatChannelCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChatChannelDeleteArgs>(args: Prisma.SelectSubset<T, ChatChannelDeleteArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChatChannelUpdateArgs>(args: Prisma.SelectSubset<T, ChatChannelUpdateArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChatChannelDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChatChannelDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChatChannelUpdateManyArgs>(args: Prisma.SelectSubset<T, ChatChannelUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChatChannelUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChatChannelUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChatChannelUpsertArgs>(args: Prisma.SelectSubset<T, ChatChannelUpsertArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChatChannelCountArgs>(args?: Prisma.Subset<T, ChatChannelCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChatChannelCountAggregateOutputType> : number>;
    aggregate<T extends ChatChannelAggregateArgs>(args: Prisma.Subset<T, ChatChannelAggregateArgs>): Prisma.PrismaPromise<GetChatChannelAggregateType<T>>;
    groupBy<T extends ChatChannelGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChatChannelGroupByArgs['orderBy'];
    } : {
        orderBy?: ChatChannelGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChatChannelGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatChannelGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChatChannelFieldRefs;
}
export interface Prisma__ChatChannelClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    project<T extends Prisma.ChatChannel$projectArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatChannel$projectArgs<ExtArgs>>): Prisma.Prisma__ProjectClient<runtime.Types.Result.GetResult<Prisma.$ProjectPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    messages<T extends Prisma.ChatChannel$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatChannel$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    readStates<T extends Prisma.ChatChannel$readStatesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatChannel$readStatesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChatChannelFieldRefs {
    readonly id: Prisma.FieldRef<"ChatChannel", 'String'>;
    readonly type: Prisma.FieldRef<"ChatChannel", 'ChatChannelType'>;
    readonly projectId: Prisma.FieldRef<"ChatChannel", 'String'>;
    readonly name: Prisma.FieldRef<"ChatChannel", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ChatChannel", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"ChatChannel", 'DateTime'>;
}
export type ChatChannelFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where?: Prisma.ChatChannelWhereInput;
    orderBy?: Prisma.ChatChannelOrderByWithRelationInput | Prisma.ChatChannelOrderByWithRelationInput[];
    cursor?: Prisma.ChatChannelWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatChannelScalarFieldEnum | Prisma.ChatChannelScalarFieldEnum[];
};
export type ChatChannelFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where?: Prisma.ChatChannelWhereInput;
    orderBy?: Prisma.ChatChannelOrderByWithRelationInput | Prisma.ChatChannelOrderByWithRelationInput[];
    cursor?: Prisma.ChatChannelWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatChannelScalarFieldEnum | Prisma.ChatChannelScalarFieldEnum[];
};
export type ChatChannelFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where?: Prisma.ChatChannelWhereInput;
    orderBy?: Prisma.ChatChannelOrderByWithRelationInput | Prisma.ChatChannelOrderByWithRelationInput[];
    cursor?: Prisma.ChatChannelWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatChannelScalarFieldEnum | Prisma.ChatChannelScalarFieldEnum[];
};
export type ChatChannelCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatChannelCreateInput, Prisma.ChatChannelUncheckedCreateInput>;
};
export type ChatChannelCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChatChannelCreateManyInput | Prisma.ChatChannelCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatChannelCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    data: Prisma.ChatChannelCreateManyInput | Prisma.ChatChannelCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ChatChannelIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ChatChannelUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatChannelUpdateInput, Prisma.ChatChannelUncheckedUpdateInput>;
    where: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChatChannelUpdateManyMutationInput, Prisma.ChatChannelUncheckedUpdateManyInput>;
    where?: Prisma.ChatChannelWhereInput;
    limit?: number;
};
export type ChatChannelUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatChannelUpdateManyMutationInput, Prisma.ChatChannelUncheckedUpdateManyInput>;
    where?: Prisma.ChatChannelWhereInput;
    limit?: number;
    include?: Prisma.ChatChannelIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ChatChannelUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where: Prisma.ChatChannelWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatChannelCreateInput, Prisma.ChatChannelUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChatChannelUpdateInput, Prisma.ChatChannelUncheckedUpdateInput>;
};
export type ChatChannelDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
    where: Prisma.ChatChannelWhereUniqueInput;
};
export type ChatChannelDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatChannelWhereInput;
    limit?: number;
};
export type ChatChannel$projectArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProjectSelect<ExtArgs> | null;
    omit?: Prisma.ProjectOmit<ExtArgs> | null;
    include?: Prisma.ProjectInclude<ExtArgs> | null;
    where?: Prisma.ProjectWhereInput;
};
export type ChatChannel$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    where?: Prisma.ChatMessageWhereInput;
    orderBy?: Prisma.ChatMessageOrderByWithRelationInput | Prisma.ChatMessageOrderByWithRelationInput[];
    cursor?: Prisma.ChatMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatMessageScalarFieldEnum | Prisma.ChatMessageScalarFieldEnum[];
};
export type ChatChannel$readStatesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    where?: Prisma.ChatReadStateWhereInput;
    orderBy?: Prisma.ChatReadStateOrderByWithRelationInput | Prisma.ChatReadStateOrderByWithRelationInput[];
    cursor?: Prisma.ChatReadStateWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ChatReadStateScalarFieldEnum | Prisma.ChatReadStateScalarFieldEnum[];
};
export type ChatChannelDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatChannelSelect<ExtArgs> | null;
    omit?: Prisma.ChatChannelOmit<ExtArgs> | null;
    include?: Prisma.ChatChannelInclude<ExtArgs> | null;
};
