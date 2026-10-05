import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type ChatReadStateModel = runtime.Types.Result.DefaultSelection<Prisma.$ChatReadStatePayload>;
export type AggregateChatReadState = {
    _count: ChatReadStateCountAggregateOutputType | null;
    _min: ChatReadStateMinAggregateOutputType | null;
    _max: ChatReadStateMaxAggregateOutputType | null;
};
export type ChatReadStateMinAggregateOutputType = {
    channelId: string | null;
    userId: string | null;
    lastReadAt: Date | null;
};
export type ChatReadStateMaxAggregateOutputType = {
    channelId: string | null;
    userId: string | null;
    lastReadAt: Date | null;
};
export type ChatReadStateCountAggregateOutputType = {
    channelId: number;
    userId: number;
    lastReadAt: number;
    _all: number;
};
export type ChatReadStateMinAggregateInputType = {
    channelId?: true;
    userId?: true;
    lastReadAt?: true;
};
export type ChatReadStateMaxAggregateInputType = {
    channelId?: true;
    userId?: true;
    lastReadAt?: true;
};
export type ChatReadStateCountAggregateInputType = {
    channelId?: true;
    userId?: true;
    lastReadAt?: true;
    _all?: true;
};
export type ChatReadStateAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatReadStateWhereInput;
    orderBy?: Prisma.ChatReadStateOrderByWithRelationInput | Prisma.ChatReadStateOrderByWithRelationInput[];
    cursor?: Prisma.ChatReadStateWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ChatReadStateCountAggregateInputType;
    _min?: ChatReadStateMinAggregateInputType;
    _max?: ChatReadStateMaxAggregateInputType;
};
export type GetChatReadStateAggregateType<T extends ChatReadStateAggregateArgs> = {
    [P in keyof T & keyof AggregateChatReadState]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateChatReadState[P]> : Prisma.GetScalarType<T[P], AggregateChatReadState[P]>;
};
export type ChatReadStateGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatReadStateWhereInput;
    orderBy?: Prisma.ChatReadStateOrderByWithAggregationInput | Prisma.ChatReadStateOrderByWithAggregationInput[];
    by: Prisma.ChatReadStateScalarFieldEnum[] | Prisma.ChatReadStateScalarFieldEnum;
    having?: Prisma.ChatReadStateScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ChatReadStateCountAggregateInputType | true;
    _min?: ChatReadStateMinAggregateInputType;
    _max?: ChatReadStateMaxAggregateInputType;
};
export type ChatReadStateGroupByOutputType = {
    channelId: string;
    userId: string;
    lastReadAt: Date;
    _count: ChatReadStateCountAggregateOutputType | null;
    _min: ChatReadStateMinAggregateOutputType | null;
    _max: ChatReadStateMaxAggregateOutputType | null;
};
export type GetChatReadStateGroupByPayload<T extends ChatReadStateGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ChatReadStateGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ChatReadStateGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ChatReadStateGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ChatReadStateGroupByOutputType[P]>;
}>>;
export type ChatReadStateWhereInput = {
    AND?: Prisma.ChatReadStateWhereInput | Prisma.ChatReadStateWhereInput[];
    OR?: Prisma.ChatReadStateWhereInput[];
    NOT?: Prisma.ChatReadStateWhereInput | Prisma.ChatReadStateWhereInput[];
    channelId?: Prisma.UuidFilter<"ChatReadState"> | string;
    userId?: Prisma.UuidFilter<"ChatReadState"> | string;
    lastReadAt?: Prisma.DateTimeFilter<"ChatReadState"> | Date | string;
    channel?: Prisma.XOR<Prisma.ChatChannelScalarRelationFilter, Prisma.ChatChannelWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type ChatReadStateOrderByWithRelationInput = {
    channelId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    lastReadAt?: Prisma.SortOrder;
    channel?: Prisma.ChatChannelOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type ChatReadStateWhereUniqueInput = Prisma.AtLeast<{
    channelId_userId?: Prisma.ChatReadStateChannelIdUserIdCompoundUniqueInput;
    AND?: Prisma.ChatReadStateWhereInput | Prisma.ChatReadStateWhereInput[];
    OR?: Prisma.ChatReadStateWhereInput[];
    NOT?: Prisma.ChatReadStateWhereInput | Prisma.ChatReadStateWhereInput[];
    channelId?: Prisma.UuidFilter<"ChatReadState"> | string;
    userId?: Prisma.UuidFilter<"ChatReadState"> | string;
    lastReadAt?: Prisma.DateTimeFilter<"ChatReadState"> | Date | string;
    channel?: Prisma.XOR<Prisma.ChatChannelScalarRelationFilter, Prisma.ChatChannelWhereInput>;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "channelId_userId">;
export type ChatReadStateOrderByWithAggregationInput = {
    channelId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    lastReadAt?: Prisma.SortOrder;
    _count?: Prisma.ChatReadStateCountOrderByAggregateInput;
    _max?: Prisma.ChatReadStateMaxOrderByAggregateInput;
    _min?: Prisma.ChatReadStateMinOrderByAggregateInput;
};
export type ChatReadStateScalarWhereWithAggregatesInput = {
    AND?: Prisma.ChatReadStateScalarWhereWithAggregatesInput | Prisma.ChatReadStateScalarWhereWithAggregatesInput[];
    OR?: Prisma.ChatReadStateScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ChatReadStateScalarWhereWithAggregatesInput | Prisma.ChatReadStateScalarWhereWithAggregatesInput[];
    channelId?: Prisma.UuidWithAggregatesFilter<"ChatReadState"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"ChatReadState"> | string;
    lastReadAt?: Prisma.DateTimeWithAggregatesFilter<"ChatReadState"> | Date | string;
};
export type ChatReadStateCreateInput = {
    lastReadAt: Date | string;
    channel: Prisma.ChatChannelCreateNestedOneWithoutReadStatesInput;
    user: Prisma.UserCreateNestedOneWithoutChatReadStatesInput;
};
export type ChatReadStateUncheckedCreateInput = {
    channelId: string;
    userId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateUpdateInput = {
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.ChatChannelUpdateOneRequiredWithoutReadStatesNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutChatReadStatesNestedInput;
};
export type ChatReadStateUncheckedUpdateInput = {
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateCreateManyInput = {
    channelId: string;
    userId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateUpdateManyMutationInput = {
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateUncheckedUpdateManyInput = {
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateListRelationFilter = {
    every?: Prisma.ChatReadStateWhereInput;
    some?: Prisma.ChatReadStateWhereInput;
    none?: Prisma.ChatReadStateWhereInput;
};
export type ChatReadStateOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ChatReadStateChannelIdUserIdCompoundUniqueInput = {
    channelId: string;
    userId: string;
};
export type ChatReadStateCountOrderByAggregateInput = {
    channelId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    lastReadAt?: Prisma.SortOrder;
};
export type ChatReadStateMaxOrderByAggregateInput = {
    channelId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    lastReadAt?: Prisma.SortOrder;
};
export type ChatReadStateMinOrderByAggregateInput = {
    channelId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    lastReadAt?: Prisma.SortOrder;
};
export type ChatReadStateCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput> | Prisma.ChatReadStateCreateWithoutUserInput[] | Prisma.ChatReadStateUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutUserInput | Prisma.ChatReadStateCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ChatReadStateCreateManyUserInputEnvelope;
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
};
export type ChatReadStateUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput> | Prisma.ChatReadStateCreateWithoutUserInput[] | Prisma.ChatReadStateUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutUserInput | Prisma.ChatReadStateCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.ChatReadStateCreateManyUserInputEnvelope;
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
};
export type ChatReadStateUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput> | Prisma.ChatReadStateCreateWithoutUserInput[] | Prisma.ChatReadStateUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutUserInput | Prisma.ChatReadStateCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ChatReadStateUpsertWithWhereUniqueWithoutUserInput | Prisma.ChatReadStateUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ChatReadStateCreateManyUserInputEnvelope;
    set?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    disconnect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    delete?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    update?: Prisma.ChatReadStateUpdateWithWhereUniqueWithoutUserInput | Prisma.ChatReadStateUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ChatReadStateUpdateManyWithWhereWithoutUserInput | Prisma.ChatReadStateUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
};
export type ChatReadStateUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput> | Prisma.ChatReadStateCreateWithoutUserInput[] | Prisma.ChatReadStateUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutUserInput | Prisma.ChatReadStateCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.ChatReadStateUpsertWithWhereUniqueWithoutUserInput | Prisma.ChatReadStateUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.ChatReadStateCreateManyUserInputEnvelope;
    set?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    disconnect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    delete?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    update?: Prisma.ChatReadStateUpdateWithWhereUniqueWithoutUserInput | Prisma.ChatReadStateUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.ChatReadStateUpdateManyWithWhereWithoutUserInput | Prisma.ChatReadStateUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
};
export type ChatReadStateCreateNestedManyWithoutChannelInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput> | Prisma.ChatReadStateCreateWithoutChannelInput[] | Prisma.ChatReadStateUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutChannelInput | Prisma.ChatReadStateCreateOrConnectWithoutChannelInput[];
    createMany?: Prisma.ChatReadStateCreateManyChannelInputEnvelope;
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
};
export type ChatReadStateUncheckedCreateNestedManyWithoutChannelInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput> | Prisma.ChatReadStateCreateWithoutChannelInput[] | Prisma.ChatReadStateUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutChannelInput | Prisma.ChatReadStateCreateOrConnectWithoutChannelInput[];
    createMany?: Prisma.ChatReadStateCreateManyChannelInputEnvelope;
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
};
export type ChatReadStateUpdateManyWithoutChannelNestedInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput> | Prisma.ChatReadStateCreateWithoutChannelInput[] | Prisma.ChatReadStateUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutChannelInput | Prisma.ChatReadStateCreateOrConnectWithoutChannelInput[];
    upsert?: Prisma.ChatReadStateUpsertWithWhereUniqueWithoutChannelInput | Prisma.ChatReadStateUpsertWithWhereUniqueWithoutChannelInput[];
    createMany?: Prisma.ChatReadStateCreateManyChannelInputEnvelope;
    set?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    disconnect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    delete?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    update?: Prisma.ChatReadStateUpdateWithWhereUniqueWithoutChannelInput | Prisma.ChatReadStateUpdateWithWhereUniqueWithoutChannelInput[];
    updateMany?: Prisma.ChatReadStateUpdateManyWithWhereWithoutChannelInput | Prisma.ChatReadStateUpdateManyWithWhereWithoutChannelInput[];
    deleteMany?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
};
export type ChatReadStateUncheckedUpdateManyWithoutChannelNestedInput = {
    create?: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput> | Prisma.ChatReadStateCreateWithoutChannelInput[] | Prisma.ChatReadStateUncheckedCreateWithoutChannelInput[];
    connectOrCreate?: Prisma.ChatReadStateCreateOrConnectWithoutChannelInput | Prisma.ChatReadStateCreateOrConnectWithoutChannelInput[];
    upsert?: Prisma.ChatReadStateUpsertWithWhereUniqueWithoutChannelInput | Prisma.ChatReadStateUpsertWithWhereUniqueWithoutChannelInput[];
    createMany?: Prisma.ChatReadStateCreateManyChannelInputEnvelope;
    set?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    disconnect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    delete?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    connect?: Prisma.ChatReadStateWhereUniqueInput | Prisma.ChatReadStateWhereUniqueInput[];
    update?: Prisma.ChatReadStateUpdateWithWhereUniqueWithoutChannelInput | Prisma.ChatReadStateUpdateWithWhereUniqueWithoutChannelInput[];
    updateMany?: Prisma.ChatReadStateUpdateManyWithWhereWithoutChannelInput | Prisma.ChatReadStateUpdateManyWithWhereWithoutChannelInput[];
    deleteMany?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
};
export type ChatReadStateCreateWithoutUserInput = {
    lastReadAt: Date | string;
    channel: Prisma.ChatChannelCreateNestedOneWithoutReadStatesInput;
};
export type ChatReadStateUncheckedCreateWithoutUserInput = {
    channelId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateCreateOrConnectWithoutUserInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput>;
};
export type ChatReadStateCreateManyUserInputEnvelope = {
    data: Prisma.ChatReadStateCreateManyUserInput | Prisma.ChatReadStateCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type ChatReadStateUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatReadStateUpdateWithoutUserInput, Prisma.ChatReadStateUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.ChatReadStateCreateWithoutUserInput, Prisma.ChatReadStateUncheckedCreateWithoutUserInput>;
};
export type ChatReadStateUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateWithoutUserInput, Prisma.ChatReadStateUncheckedUpdateWithoutUserInput>;
};
export type ChatReadStateUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.ChatReadStateScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateManyMutationInput, Prisma.ChatReadStateUncheckedUpdateManyWithoutUserInput>;
};
export type ChatReadStateScalarWhereInput = {
    AND?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
    OR?: Prisma.ChatReadStateScalarWhereInput[];
    NOT?: Prisma.ChatReadStateScalarWhereInput | Prisma.ChatReadStateScalarWhereInput[];
    channelId?: Prisma.UuidFilter<"ChatReadState"> | string;
    userId?: Prisma.UuidFilter<"ChatReadState"> | string;
    lastReadAt?: Prisma.DateTimeFilter<"ChatReadState"> | Date | string;
};
export type ChatReadStateCreateWithoutChannelInput = {
    lastReadAt: Date | string;
    user: Prisma.UserCreateNestedOneWithoutChatReadStatesInput;
};
export type ChatReadStateUncheckedCreateWithoutChannelInput = {
    userId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateCreateOrConnectWithoutChannelInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput>;
};
export type ChatReadStateCreateManyChannelInputEnvelope = {
    data: Prisma.ChatReadStateCreateManyChannelInput | Prisma.ChatReadStateCreateManyChannelInput[];
    skipDuplicates?: boolean;
};
export type ChatReadStateUpsertWithWhereUniqueWithoutChannelInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    update: Prisma.XOR<Prisma.ChatReadStateUpdateWithoutChannelInput, Prisma.ChatReadStateUncheckedUpdateWithoutChannelInput>;
    create: Prisma.XOR<Prisma.ChatReadStateCreateWithoutChannelInput, Prisma.ChatReadStateUncheckedCreateWithoutChannelInput>;
};
export type ChatReadStateUpdateWithWhereUniqueWithoutChannelInput = {
    where: Prisma.ChatReadStateWhereUniqueInput;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateWithoutChannelInput, Prisma.ChatReadStateUncheckedUpdateWithoutChannelInput>;
};
export type ChatReadStateUpdateManyWithWhereWithoutChannelInput = {
    where: Prisma.ChatReadStateScalarWhereInput;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateManyMutationInput, Prisma.ChatReadStateUncheckedUpdateManyWithoutChannelInput>;
};
export type ChatReadStateCreateManyUserInput = {
    channelId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateUpdateWithoutUserInput = {
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    channel?: Prisma.ChatChannelUpdateOneRequiredWithoutReadStatesNestedInput;
};
export type ChatReadStateUncheckedUpdateWithoutUserInput = {
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateUncheckedUpdateManyWithoutUserInput = {
    channelId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateCreateManyChannelInput = {
    userId: string;
    lastReadAt: Date | string;
};
export type ChatReadStateUpdateWithoutChannelInput = {
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutChatReadStatesNestedInput;
};
export type ChatReadStateUncheckedUpdateWithoutChannelInput = {
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateUncheckedUpdateManyWithoutChannelInput = {
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    lastReadAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ChatReadStateSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    channelId?: boolean;
    userId?: boolean;
    lastReadAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatReadState"]>;
export type ChatReadStateSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    channelId?: boolean;
    userId?: boolean;
    lastReadAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatReadState"]>;
export type ChatReadStateSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    channelId?: boolean;
    userId?: boolean;
    lastReadAt?: boolean;
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["chatReadState"]>;
export type ChatReadStateSelectScalar = {
    channelId?: boolean;
    userId?: boolean;
    lastReadAt?: boolean;
};
export type ChatReadStateOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"channelId" | "userId" | "lastReadAt", ExtArgs["result"]["chatReadState"]>;
export type ChatReadStateInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ChatReadStateIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ChatReadStateIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    channel?: boolean | Prisma.ChatChannelDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $ChatReadStatePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ChatReadState";
    objects: {
        channel: Prisma.$ChatChannelPayload<ExtArgs>;
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        channelId: string;
        userId: string;
        lastReadAt: Date;
    }, ExtArgs["result"]["chatReadState"]>;
    composites: {};
};
export type ChatReadStateGetPayload<S extends boolean | null | undefined | ChatReadStateDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload, S>;
export type ChatReadStateCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ChatReadStateFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ChatReadStateCountAggregateInputType | true;
};
export interface ChatReadStateDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ChatReadState'];
        meta: {
            name: 'ChatReadState';
        };
    };
    findUnique<T extends ChatReadStateFindUniqueArgs>(args: Prisma.SelectSubset<T, ChatReadStateFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends ChatReadStateFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ChatReadStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends ChatReadStateFindFirstArgs>(args?: Prisma.SelectSubset<T, ChatReadStateFindFirstArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends ChatReadStateFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ChatReadStateFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends ChatReadStateFindManyArgs>(args?: Prisma.SelectSubset<T, ChatReadStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends ChatReadStateCreateArgs>(args: Prisma.SelectSubset<T, ChatReadStateCreateArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends ChatReadStateCreateManyArgs>(args?: Prisma.SelectSubset<T, ChatReadStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends ChatReadStateCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ChatReadStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends ChatReadStateDeleteArgs>(args: Prisma.SelectSubset<T, ChatReadStateDeleteArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends ChatReadStateUpdateArgs>(args: Prisma.SelectSubset<T, ChatReadStateUpdateArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends ChatReadStateDeleteManyArgs>(args?: Prisma.SelectSubset<T, ChatReadStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends ChatReadStateUpdateManyArgs>(args: Prisma.SelectSubset<T, ChatReadStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends ChatReadStateUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ChatReadStateUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends ChatReadStateUpsertArgs>(args: Prisma.SelectSubset<T, ChatReadStateUpsertArgs<ExtArgs>>): Prisma.Prisma__ChatReadStateClient<runtime.Types.Result.GetResult<Prisma.$ChatReadStatePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends ChatReadStateCountArgs>(args?: Prisma.Subset<T, ChatReadStateCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ChatReadStateCountAggregateOutputType> : number>;
    aggregate<T extends ChatReadStateAggregateArgs>(args: Prisma.Subset<T, ChatReadStateAggregateArgs>): Prisma.PrismaPromise<GetChatReadStateAggregateType<T>>;
    groupBy<T extends ChatReadStateGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ChatReadStateGroupByArgs['orderBy'];
    } : {
        orderBy?: ChatReadStateGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ChatReadStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetChatReadStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: ChatReadStateFieldRefs;
}
export interface Prisma__ChatReadStateClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    channel<T extends Prisma.ChatChannelDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.ChatChannelDefaultArgs<ExtArgs>>): Prisma.Prisma__ChatChannelClient<runtime.Types.Result.GetResult<Prisma.$ChatChannelPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface ChatReadStateFieldRefs {
    readonly channelId: Prisma.FieldRef<"ChatReadState", 'String'>;
    readonly userId: Prisma.FieldRef<"ChatReadState", 'String'>;
    readonly lastReadAt: Prisma.FieldRef<"ChatReadState", 'DateTime'>;
}
export type ChatReadStateFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    where: Prisma.ChatReadStateWhereUniqueInput;
};
export type ChatReadStateFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    where: Prisma.ChatReadStateWhereUniqueInput;
};
export type ChatReadStateFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatReadStateFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatReadStateFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type ChatReadStateCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatReadStateCreateInput, Prisma.ChatReadStateUncheckedCreateInput>;
};
export type ChatReadStateCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.ChatReadStateCreateManyInput | Prisma.ChatReadStateCreateManyInput[];
    skipDuplicates?: boolean;
};
export type ChatReadStateCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    data: Prisma.ChatReadStateCreateManyInput | Prisma.ChatReadStateCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.ChatReadStateIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type ChatReadStateUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateInput, Prisma.ChatReadStateUncheckedUpdateInput>;
    where: Prisma.ChatReadStateWhereUniqueInput;
};
export type ChatReadStateUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.ChatReadStateUpdateManyMutationInput, Prisma.ChatReadStateUncheckedUpdateManyInput>;
    where?: Prisma.ChatReadStateWhereInput;
    limit?: number;
};
export type ChatReadStateUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.ChatReadStateUpdateManyMutationInput, Prisma.ChatReadStateUncheckedUpdateManyInput>;
    where?: Prisma.ChatReadStateWhereInput;
    limit?: number;
    include?: Prisma.ChatReadStateIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type ChatReadStateUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    where: Prisma.ChatReadStateWhereUniqueInput;
    create: Prisma.XOR<Prisma.ChatReadStateCreateInput, Prisma.ChatReadStateUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.ChatReadStateUpdateInput, Prisma.ChatReadStateUncheckedUpdateInput>;
};
export type ChatReadStateDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
    where: Prisma.ChatReadStateWhereUniqueInput;
};
export type ChatReadStateDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ChatReadStateWhereInput;
    limit?: number;
};
export type ChatReadStateDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ChatReadStateSelect<ExtArgs> | null;
    omit?: Prisma.ChatReadStateOmit<ExtArgs> | null;
    include?: Prisma.ChatReadStateInclude<ExtArgs> | null;
};
