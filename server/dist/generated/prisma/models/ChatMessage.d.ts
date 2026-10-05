import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ChatMessageModel = runtime.Types.Result.DefaultSelection<Prisma.$ChatMessagePayload>;
export type AggregateChatMessage = {
    _count: ChatMessageCountAggregateOutputType | null;
    _min: ChatMessageMinAggregateOutputType | null;
    _max: ChatMessageMaxAggregateOutputType | null;
};
export type ChatMessageMinAggregateOutputType = {
    id: string | null;
    channelId: string | null;
    authorId: string | null;
    body: string | null;
    editedAt: Date | null;
    deletedAt: Date | null;
    deletedBy: string | null;
    createdAt: Date | null;
};
export type ChatMessageMaxAggregateOutputType = {
    id: string | null;
    channelId: string | null;
    authorId: string | null;
    body: string | null;
    editedAt: Date | null;
    deletedAt: Date | null;
    deletedBy: string | null;
    createdAt: Date | null;
};
export type ChatMessageCountAggregateOutputType = {
    id: number;
    channelId: number;
    authorId: number;
    body: number;
    editedAt: number;
    deletedAt: number;
    deletedBy: number;
    createdAt: number;
    _all: number;
};
export type ChatMessageMinAggregateInputType = {
    id?: true;
    channelId?: true;
    authorId?: true;
    body?: true;
    editedAt?: true;
    deletedAt?: true;
    deletedBy?: true;
    createdAt?: true;
};
export type ChatMessageMaxAggregateInputType = {
    id?: true;
    channelId?: true;
    authorId?: true;
    body?: true;
    editedAt?: true;
    deletedAt?: true;
    deletedBy?: true;
    createdAt?: true;
};
export type ChatMessageCountAggregateInputType = {
    id?: true;
    channelId?: true;
    authorId?: true;
    body?: true;
    editedAt?: true;
    deletedAt?: true;
    deletedBy?: true;
    createdAt?: true;
    _all?: true;
};
export type ChatMessageAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatMessageWhereInput;
    orderBy?: Prisma.ChatMessageOrderByWithRelationInput | Prisma.ChatMessageOrderByWithRelationInput[];
    cursor?: Prisma.ChatMessageWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChatMessageCountAggregateInputType;
    _min?: ChatMessageMinAggregateInputType;
    _max?: ChatMessageMaxAggregateInputType;
};
export type GetChatMessageAggregateType<T extends ChatMessageAggregateArgs> = {
    [P in keyof T & keyof AggregateChatMessage]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChatMessage[P]> : Prisma.GetScalarType<T[P], AggregateChatMessage[P]>;
};
export type ChatMessageGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatMessageWhereInput;
    orderBy?: Prisma.ChatMessageOrderByWithAggregationInput | Prisma.ChatMessageOrderByWithAggregationInput[];
    by: Prisma.ChatMessageScalarFieldEnum[] | Prisma.ChatMessageScalarFieldEnum;
    having?: Prisma.ChatMessageScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChatMessageCountAggregateInputType | true;
    _min?: ChatMessageMinAggregateInputType;
    _max?: ChatMessageMaxAggregateInputType;
};
export type ChatMessageGroupByOutputType = {
    id: string;
    channelId: string;
    authorId: string;
    body: string;
    editedAt: Date | null;
    deletedAt: Date | null;
    deletedBy: string | null;
    createdAt: Date;
    _count: ChatMessageCountAggregateOutputType | null;
    _min: ChatMessageMinAggregateOutputType | null;
    _max: ChatMessageMaxAggregateOutputType | null;
};
export type GetChatMessageGroupByPayload<T extends ChatMessageGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChatMessageGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChatMessageGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChatMessageGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChatMessageGroupByOutputType[P]>;
}>>;
export type ChatMessageWhereInput = {
    AND?: Prisma.ChatMessageWhereInput | Prisma.ChatMessageWhereInput[];
    OR?: Prisma.ChatMessageWhereInput[];
    NOT?: Prisma.ChatMessageWhereInput | Prisma.ChatMessageWhereInput[];
    id?: Prisma.UuidFilter<"ChatMessage"> | string;
    channelId?: Prisma.UuidFilter<"ChatMessage"> | string;
    authorId?: Prisma.UuidFilter<"ChatMessage"> | string;
    body?: Prisma.StringFilter<"ChatMessage"> | string;
    editedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedBy?: Prisma.UuidNullableFilter<"ChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ChatMessage"> | Date | string;
    channel?: Prisma.XOR<Prisma.ChatChannelScalarRelationFilter, Prisma.ChatChannelWhereInput>;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    deletedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type ChatMessageOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    channelId?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    editedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    channel?: Prisma.ChatChannelOrderByWithRelationInput;
    author?: Prisma.UserOrderByWithRelationInput;
    deletedByUser?: Prisma.UserOrderByWithRelationInput;
};
export type ChatMessageWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ChatMessageWhereInput | Prisma.ChatMessageWhereInput[];
    OR?: Prisma.ChatMessageWhereInput[];
    NOT?: Prisma.ChatMessageWhereInput | Prisma.ChatMessageWhereInput[];
    channelId?: Prisma.UuidFilter<"ChatMessage"> | string;
    authorId?: Prisma.UuidFilter<"ChatMessage"> | string;
    body?: Prisma.StringFilter<"ChatMessage"> | string;
    editedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedBy?: Prisma.UuidNullableFilter<"ChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ChatMessage"> | Date | string;
    channel?: Prisma.XOR<Prisma.ChatChannelScalarRelationFilter, Prisma.ChatChannelWhereInput>;
    author?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    deletedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id">;
export type ChatMessageOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    channelId?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    editedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    deletedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ChatMessageCountOrderByAggregateInput;
    _max?: Prisma.ChatMessageMaxOrderByAggregateInput;
    _min?: Prisma.ChatMessageMinOrderByAggregateInput;
};
export type ChatMessageScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChatMessageScalarWhereWithAggregatesInput | Prisma.ChatMessageScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChatMessageScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChatMessageScalarWhereWithAggregatesInput | Prisma.ChatMessageScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ChatMessage"> | string;
    channelId?: Prisma.UuidWithAggregatesFilter<"ChatMessage"> | string;
    authorId?: Prisma.UuidWithAggregatesFilter<"ChatMessage"> | string;
    body?: Prisma.StringWithAggregatesFilter<"ChatMessage"> | string;
    editedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ChatMessage"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"ChatMessage"> | Date | string | null;
    deletedBy?: Prisma.UuidNullableWithAggregatesFilter<"ChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ChatMessage"> | Date | string;
};
export type ChatMessageCreateInput = {
    id?: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    channel: Prisma.ChatChannelCreateNestedOneWithoutMessagesInput;
    author: Prisma.UserCreateNestedOneWithoutChatMessagesInput;
    deletedByUser?: Prisma.UserCreateNestedOneWithoutDeletedChatMessagesInput;
};
export type ChatMessageUncheckedCreateInput = {
    id?: string;
    channelId: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.ChatChannelUpdateOneRequiredWithoutMessagesNestedInput;
    author?: Prisma.UserUpdateOneRequiredWithoutChatMessagesNestedInput;
    deletedByUser?: Prisma.UserUpdateOneWithoutDeletedChatMessagesNestedInput;
};
export type ChatMessageUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageCreateManyInput = {
    id?: string;
    channelId: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageListRelationFilter = {
    every?: Prisma.ChatMessageWhereInput;
    some?: Prisma.ChatMessageWhereInput;
    none?: Prisma.ChatMessageWhereInput;
};
export type ChatMessageOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ChatMessageCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channelId?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    editedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ChatMessageMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channelId?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    editedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ChatMessageMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    channelId?: Prisma.SortOrder;
    authorId?: Prisma.SortOrder;
    body?: Prisma.SortOrder;
    editedAt?: Prisma.SortOrder;
    deletedAt?: Prisma.SortOrder;
    deletedBy?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ChatMessageCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput> | Prisma.ChatMessageCreateWithoutAuthorInput[] | Prisma.ChatMessageUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutAuthorInput | Prisma.ChatMessageCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.ChatMessageCreateManyAuthorInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageCreateNestedManyWithoutDeletedByUserInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput> | Prisma.ChatMessageCreateWithoutDeletedByUserInput[] | Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput | Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput[];
    createMany?: Prisma.ChatMessageCreateManyDeletedByUserInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageUncheckedCreateNestedManyWithoutAuthorInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput> | Prisma.ChatMessageCreateWithoutAuthorInput[] | Prisma.ChatMessageUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutAuthorInput | Prisma.ChatMessageCreateOrConnectWithoutAuthorInput[];
    createMany?: Prisma.ChatMessageCreateManyAuthorInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageUncheckedCreateNestedManyWithoutDeletedByUserInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput> | Prisma.ChatMessageCreateWithoutDeletedByUserInput[] | Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput | Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput[];
    createMany?: Prisma.ChatMessageCreateManyDeletedByUserInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput> | Prisma.ChatMessageCreateWithoutAuthorInput[] | Prisma.ChatMessageUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutAuthorInput | Prisma.ChatMessageCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutAuthorInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.ChatMessageCreateManyAuthorInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutAuthorInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutAuthorInput | Prisma.ChatMessageUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageUpdateManyWithoutDeletedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput> | Prisma.ChatMessageCreateWithoutDeletedByUserInput[] | Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput | Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutDeletedByUserInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutDeletedByUserInput[];
    createMany?: Prisma.ChatMessageCreateManyDeletedByUserInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutDeletedByUserInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutDeletedByUserInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutDeletedByUserInput | Prisma.ChatMessageUpdateManyWithWhereWithoutDeletedByUserInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageUncheckedUpdateManyWithoutAuthorNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput> | Prisma.ChatMessageCreateWithoutAuthorInput[] | Prisma.ChatMessageUncheckedCreateWithoutAuthorInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutAuthorInput | Prisma.ChatMessageCreateOrConnectWithoutAuthorInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutAuthorInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutAuthorInput[];
    createMany?: Prisma.ChatMessageCreateManyAuthorInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutAuthorInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutAuthorInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutAuthorInput | Prisma.ChatMessageUpdateManyWithWhereWithoutAuthorInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageUncheckedUpdateManyWithoutDeletedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput> | Prisma.ChatMessageCreateWithoutDeletedByUserInput[] | Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput | Prisma.ChatMessageCreateOrConnectWithoutDeletedByUserInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutDeletedByUserInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutDeletedByUserInput[];
    createMany?: Prisma.ChatMessageCreateManyDeletedByUserInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutDeletedByUserInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutDeletedByUserInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutDeletedByUserInput | Prisma.ChatMessageUpdateManyWithWhereWithoutDeletedByUserInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageCreateNestedManyWithoutChannelInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput> | Prisma.ChatMessageCreateWithoutChannelInput[] | Prisma.ChatMessageUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutChannelInput | Prisma.ChatMessageCreateOrConnectWithoutChannelInput[];
    createMany?: Prisma.ChatMessageCreateManyChannelInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageUncheckedCreateNestedManyWithoutChannelInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput> | Prisma.ChatMessageCreateWithoutChannelInput[] | Prisma.ChatMessageUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutChannelInput | Prisma.ChatMessageCreateOrConnectWithoutChannelInput[];
    createMany?: Prisma.ChatMessageCreateManyChannelInputEnvelope;
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
};
export type ChatMessageUpdateManyWithoutChannelNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput> | Prisma.ChatMessageCreateWithoutChannelInput[] | Prisma.ChatMessageUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutChannelInput | Prisma.ChatMessageCreateOrConnectWithoutChannelInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutChannelInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutChannelInput[];
    createMany?: Prisma.ChatMessageCreateManyChannelInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutChannelInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutChannelInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutChannelInput | Prisma.ChatMessageUpdateManyWithWhereWithoutChannelInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput> | Prisma.ChatMessageCreateWithoutChannelInput[] | Prisma.ChatMessageUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatMessageCreateOrConnectWithoutChannelInput | Prisma.ChatMessageCreateOrConnectWithoutChannelInput[];
    upsert?: Prisma.ChatMessageUpsertWithWhereUniqueWithoutChannelInput | Prisma.ChatMessageUpsertWithWhereUniqueWithoutChannelInput[];
    createMany?: Prisma.ChatMessageCreateManyChannelInputEnvelope;
    set?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    disconnect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    delete?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    connect?: Prisma.ChatMessageWhereUniqueInput | Prisma.ChatMessageWhereUniqueInput[];
    update?: Prisma.ChatMessageUpdateWithWhereUniqueWithoutChannelInput | Prisma.ChatMessageUpdateWithWhereUniqueWithoutChannelInput[];
    updateMany?: Prisma.ChatMessageUpdateManyWithWhereWithoutChannelInput | Prisma.ChatMessageUpdateManyWithWhereWithoutChannelInput[];
    deleteMany?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
};
export type ChatMessageCreateWithoutAuthorInput = {
    id?: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    channel: Prisma.ChatChannelCreateNestedOneWithoutMessagesInput;
    deletedByUser?: Prisma.UserCreateNestedOneWithoutDeletedChatMessagesInput;
};
export type ChatMessageUncheckedCreateWithoutAuthorInput = {
    id?: string;
    channelId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageCreateOrConnectWithoutAuthorInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput>;
};
export type ChatMessageCreateManyAuthorInputEnvelope = {
    data: Prisma.ChatMessageCreateManyAuthorInput | Prisma.ChatMessageCreateManyAuthorInput[];
    skipDuplicates?: boolean;
};
export type ChatMessageCreateWithoutDeletedByUserInput = {
    id?: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    channel: Prisma.ChatChannelCreateNestedOneWithoutMessagesInput;
    author: Prisma.UserCreateNestedOneWithoutChatMessagesInput;
};
export type ChatMessageUncheckedCreateWithoutDeletedByUserInput = {
    id?: string;
    channelId: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
};
export type ChatMessageCreateOrConnectWithoutDeletedByUserInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput>;
};
export type ChatMessageCreateManyDeletedByUserInputEnvelope = {
    data: Prisma.ChatMessageCreateManyDeletedByUserInput | Prisma.ChatMessageCreateManyDeletedByUserInput[];
    skipDuplicates?: boolean;
};
export type ChatMessageUpsertWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatMessageUpdateWithoutAuthorInput, Prisma.ChatMessageUncheckedUpdateWithoutAuthorInput>;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutAuthorInput, Prisma.ChatMessageUncheckedCreateWithoutAuthorInput>;
};
export type ChatMessageUpdateWithWhereUniqueWithoutAuthorInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateWithoutAuthorInput, Prisma.ChatMessageUncheckedUpdateWithoutAuthorInput>;
};
export type ChatMessageUpdateManyWithWhereWithoutAuthorInput = {
    where: Prisma.ChatMessageScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateManyMutationInput, Prisma.ChatMessageUncheckedUpdateManyWithoutAuthorInput>;
};
export type ChatMessageScalarWhereInput = {
    AND?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
    OR?: Prisma.ChatMessageScalarWhereInput[];
    NOT?: Prisma.ChatMessageScalarWhereInput | Prisma.ChatMessageScalarWhereInput[];
    id?: Prisma.UuidFilter<"ChatMessage"> | string;
    channelId?: Prisma.UuidFilter<"ChatMessage"> | string;
    authorId?: Prisma.UuidFilter<"ChatMessage"> | string;
    body?: Prisma.StringFilter<"ChatMessage"> | string;
    editedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedAt?: Prisma.DateTimeNullableFilter<"ChatMessage"> | Date | string | null;
    deletedBy?: Prisma.UuidNullableFilter<"ChatMessage"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"ChatMessage"> | Date | string;
};
export type ChatMessageUpsertWithWhereUniqueWithoutDeletedByUserInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatMessageUpdateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedUpdateWithoutDeletedByUserInput>;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedCreateWithoutDeletedByUserInput>;
};
export type ChatMessageUpdateWithWhereUniqueWithoutDeletedByUserInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateWithoutDeletedByUserInput, Prisma.ChatMessageUncheckedUpdateWithoutDeletedByUserInput>;
};
export type ChatMessageUpdateManyWithWhereWithoutDeletedByUserInput = {
    where: Prisma.ChatMessageScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateManyMutationInput, Prisma.ChatMessageUncheckedUpdateManyWithoutDeletedByUserInput>;
};
export type ChatMessageCreateWithoutChannelInput = {
    id?: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
    author: Prisma.UserCreateNestedOneWithoutChatMessagesInput;
    deletedByUser?: Prisma.UserCreateNestedOneWithoutDeletedChatMessagesInput;
};
export type ChatMessageUncheckedCreateWithoutChannelInput = {
    id?: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageCreateOrConnectWithoutChannelInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput>;
};
export type ChatMessageCreateManyChannelInputEnvelope = {
    data: Prisma.ChatMessageCreateManyChannelInput | Prisma.ChatMessageCreateManyChannelInput[];
    skipDuplicates?: boolean;
};
export type ChatMessageUpsertWithWhereUniqueWithoutChannelInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatMessageUpdateWithoutChannelInput, Prisma.ChatMessageUncheckedUpdateWithoutChannelInput>;
    create: Prisma.XOR<Prisma.ChatMessageCreateWithoutChannelInput, Prisma.ChatMessageUncheckedCreateWithoutChannelInput>;
};
export type ChatMessageUpdateWithWhereUniqueWithoutChannelInput = {
    where: Prisma.ChatMessageWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateWithoutChannelInput, Prisma.ChatMessageUncheckedUpdateWithoutChannelInput>;
};
export type ChatMessageUpdateManyWithWhereWithoutChannelInput = {
    where: Prisma.ChatMessageScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatMessageUpdateManyMutationInput, Prisma.ChatMessageUncheckedUpdateManyWithoutChannelInput>;
};
export type ChatMessageCreateManyAuthorInput = {
    id?: string;
    channelId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageCreateManyDeletedByUserInput = {
    id?: string;
    channelId: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    createdAt?: Date | string;
};
export type ChatMessageUpdateWithoutAuthorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.ChatChannelUpdateOneRequiredWithoutMessagesNestedInput;
    deletedByUser?: Prisma.UserUpdateOneWithoutDeletedChatMessagesNestedInput;
};
export type ChatMessageUncheckedUpdateWithoutAuthorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageUncheckedUpdateManyWithoutAuthorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageUpdateWithoutDeletedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.ChatChannelUpdateOneRequiredWithoutMessagesNestedInput;
    author?: Prisma.UserUpdateOneRequiredWithoutChatMessagesNestedInput;
};
export type ChatMessageUncheckedUpdateWithoutDeletedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageUncheckedUpdateManyWithoutDeletedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageCreateManyChannelInput = {
    id?: string;
    authorId: string;
    body: string;
    editedAt?: Date | string | null;
    deletedAt?: Date | string | null;
    deletedBy?: string | null;
    createdAt?: Date | string;
};
export type ChatMessageUpdateWithoutChannelInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    author?: Prisma.UserUpdateOneRequiredWithoutChatMessagesNestedInput;
    deletedByUser?: Prisma.UserUpdateOneWithoutDeletedChatMessagesNestedInput;
};
export type ChatMessageUncheckedUpdateWithoutChannelInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageUncheckedUpdateManyWithoutChannelInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    authorId?: Prisma.StringFieldUpdateOperationsInput | string;
    body?: Prisma.StringFieldUpdateOperationsInput | string;
    editedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    deletedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatMessageSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    channelId?: boolean;
    authorId?: boolean;
    body?: boolean;
    editedAt?: boolean;
    deletedAt?: boolean;
    deletedBy?: boolean;
    createdAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["chatMessage"]>;
export type ChatMessageSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    channelId?: boolean;
    authorId?: boolean;
    body?: boolean;
    editedAt?: boolean;
    deletedAt?: boolean;
    deletedBy?: boolean;
    createdAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["chatMessage"]>;
export type ChatMessageSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    channelId?: boolean;
    authorId?: boolean;
    body?: boolean;
    editedAt?: boolean;
    deletedAt?: boolean;
    deletedBy?: boolean;
    createdAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["chatMessage"]>;
export type ChatMessageSelectScalar = {
    id?: boolean;
    channelId?: boolean;
    authorId?: boolean;
    body?: boolean;
    editedAt?: boolean;
    deletedAt?: boolean;
    deletedBy?: boolean;
    createdAt?: boolean;
};
export type ChatMessageOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "channelId" | "authorId" | "body" | "editedAt" | "deletedAt" | "deletedBy" | "createdAt", ExtArgs["result"]["chatMessage"]>;
export type ChatMessageInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
};
export type ChatMessageIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
};
export type ChatMessageIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    author?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    deletedByUser?: boolean | Prisma.ChatMessage$deletedByUserArgs<ExtArgs>;
};
export type $ChatMessagePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ChatMessage";
    objects: {
        channel: Prisma.$ChatChannelPayload<ExtArgs>;
        author: Prisma.$UserPayload<ExtArgs>;
        deletedByUser: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        channelId: string;
        authorId: string;
        body: string;
        editedAt: Date | null;
        deletedAt: Date | null;
        deletedBy: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["chatMessage"]>;
    composites: {};
};
export type ChatMessageGetPayload<S extends boolean | null | undefined | ChatMessageDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload, S>;
export type ChatMessageCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChatMessageFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChatMessageCountAggregateInputType | true;
};
export interface ChatMessageDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ChatMessage'];
        meta: {
            name: 'ChatMessage';
        };
    };
    findUnique<T extends ChatMessageFindUniqueArgs>(args: Prisma.SelectSubset<T, ChatMessageFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChatMessageFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChatMessageFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChatMessageFindFirstArgs>(args?: Prisma.SelectSubset<T, ChatMessageFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChatMessageFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChatMessageFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChatMessageFindManyArgs>(args?: Prisma.SelectSubset<T, ChatMessageFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChatMessageCreateArgs>(args: Prisma.SelectSubset<T, ChatMessageCreateArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChatMessageCreateManyArgs>(args?: Prisma.SelectSubset<T, ChatMessageCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChatMessageCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChatMessageCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChatMessageDeleteArgs>(args: Prisma.SelectSubset<T, ChatMessageDeleteArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChatMessageUpdateArgs>(args: Prisma.SelectSubset<T, ChatMessageUpdateArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChatMessageDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChatMessageDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChatMessageUpdateManyArgs>(args: Prisma.SelectSubset<T, ChatMessageUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChatMessageUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChatMessageUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChatMessageUpsertArgs>(args: Prisma.SelectSubset<T, ChatMessageUpsertArgs<ExtArgs>>): Prisma.Prisma__ChatMessageClient<runtime.Types.Result.GetResult<Prisma.$ChatMessagePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChatMessageCountArgs>(args?: Prisma.Subset<T, ChatMessageCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChatMessageCountAggregateOutputType> : number>;
    aggregate<T extends ChatMessageAggregateArgs>(args: Prisma.Subset<T, ChatMessageAggregateArgs>): Prisma.PrismaPromise<GetChatMessageAggregateType<T>>;
    groupBy<T extends ChatMessageGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChatMessageGroupByArgs['orderBy'];
    } : {
        orderBy?: ChatMessageGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChatMessageGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatMessageGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChatMessageFieldRefs;
}
export interface Prisma__ChatMessageClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    channel<T extends Prisma.ChatChannelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatChannelDefaultArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    author<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    deletedByUser<T extends Prisma.ChatMessage$deletedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatMessage$deletedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChatMessageFieldRefs {
    readonly id: Prisma.FieldRef<"ChatMessage", 'String'>;
    readonly channelId: Prisma.FieldRef<"ChatMessage", 'String'>;
    readonly authorId: Prisma.FieldRef<"ChatMessage", 'String'>;
    readonly body: Prisma.FieldRef<"ChatMessage", 'String'>;
    readonly editedAt: Prisma.FieldRef<"ChatMessage", 'DateTime'>;
    readonly deletedAt: Prisma.FieldRef<"ChatMessage", 'DateTime'>;
    readonly deletedBy: Prisma.FieldRef<"ChatMessage", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ChatMessage", 'DateTime'>;
}
export type ChatMessageFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    where: Prisma.ChatMessageWhereUniqueInput;
};
export type ChatMessageFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    where: Prisma.ChatMessageWhereUniqueInput;
};
export type ChatMessageFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatMessageFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatMessageFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatMessageCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatMessageCreateInput, Prisma.ChatMessageUncheckedCreateInput>;
};
export type ChatMessageCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChatMessageCreateManyInput | Prisma.ChatMessageCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatMessageCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    data: Prisma.ChatMessageCreateManyInput | Prisma.ChatMessageCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ChatMessageIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ChatMessageUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatMessageUpdateInput, Prisma.ChatMessageUncheckedUpdateInput>;
    where: Prisma.ChatMessageWhereUniqueInput;
};
export type ChatMessageUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChatMessageUpdateManyMutationInput, Prisma.ChatMessageUncheckedUpdateManyInput>;
    where?: Prisma.ChatMessageWhereInput;
    limit?: number;
};
export type ChatMessageUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatMessageUpdateManyMutationInput, Prisma.ChatMessageUncheckedUpdateManyInput>;
    where?: Prisma.ChatMessageWhereInput;
    limit?: number;
    include?: Prisma.ChatMessageIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ChatMessageUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    where: Prisma.ChatMessageWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatMessageCreateInput, Prisma.ChatMessageUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChatMessageUpdateInput, Prisma.ChatMessageUncheckedUpdateInput>;
};
export type ChatMessageDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
    where: Prisma.ChatMessageWhereUniqueInput;
};
export type ChatMessageDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatMessageWhereInput;
    limit?: number;
};
export type ChatMessage$deletedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type ChatMessageDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatMessageSelect<ExtArgs> | null;
    omit?: Prisma.ChatMessageOmit<ExtArgs> | null;
    include?: Prisma.ChatMessageInclude<ExtArgs> | null;
};
