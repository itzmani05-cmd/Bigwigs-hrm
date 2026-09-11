import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PageVisitModel = runtime.Types.Result.DefaultSelection<Prisma.$PageVisitPayload>;
export type AggregatePageVisit = {
    _count: PageVisitCountAggregateOutputType | null;
    _avg: PageVisitAvgAggregateOutputType | null;
    _sum: PageVisitSumAggregateOutputType | null;
    _min: PageVisitMinAggregateOutputType | null;
    _max: PageVisitMaxAggregateOutputType | null;
};
export type PageVisitAvgAggregateOutputType = {
    durationSeconds: number | null;
};
export type PageVisitSumAggregateOutputType = {
    durationSeconds: number | null;
};
export type PageVisitMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    sessionId: string | null;
    url: string | null;
    pageName: string | null;
    visitedAt: Date | null;
    leftAt: Date | null;
    durationSeconds: number | null;
    createdAt: Date | null;
};
export type PageVisitMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    sessionId: string | null;
    url: string | null;
    pageName: string | null;
    visitedAt: Date | null;
    leftAt: Date | null;
    durationSeconds: number | null;
    createdAt: Date | null;
};
export type PageVisitCountAggregateOutputType = {
    id: number;
    userId: number;
    sessionId: number;
    url: number;
    pageName: number;
    visitedAt: number;
    leftAt: number;
    durationSeconds: number;
    createdAt: number;
    _all: number;
};
export type PageVisitAvgAggregateInputType = {
    durationSeconds?: true;
};
export type PageVisitSumAggregateInputType = {
    durationSeconds?: true;
};
export type PageVisitMinAggregateInputType = {
    id?: true;
    userId?: true;
    sessionId?: true;
    url?: true;
    pageName?: true;
    visitedAt?: true;
    leftAt?: true;
    durationSeconds?: true;
    createdAt?: true;
};
export type PageVisitMaxAggregateInputType = {
    id?: true;
    userId?: true;
    sessionId?: true;
    url?: true;
    pageName?: true;
    visitedAt?: true;
    leftAt?: true;
    durationSeconds?: true;
    createdAt?: true;
};
export type PageVisitCountAggregateInputType = {
    id?: true;
    userId?: true;
    sessionId?: true;
    url?: true;
    pageName?: true;
    visitedAt?: true;
    leftAt?: true;
    durationSeconds?: true;
    createdAt?: true;
    _all?: true;
};
export type PageVisitAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PageVisitWhereInput;
    orderBy?: Prisma.PageVisitOrderByWithRelationInput | Prisma.PageVisitOrderByWithRelationInput[];
    cursor?: Prisma.PageVisitWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PageVisitCountAggregateInputType;
    _avg?: PageVisitAvgAggregateInputType;
    _sum?: PageVisitSumAggregateInputType;
    _min?: PageVisitMinAggregateInputType;
    _max?: PageVisitMaxAggregateInputType;
};
export type GetPageVisitAggregateType<T extends PageVisitAggregateArgs> = {
    [P in keyof T & keyof AggregatePageVisit]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePageVisit[P]> : Prisma.GetScalarType<T[P], AggregatePageVisit[P]>;
};
export type PageVisitGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PageVisitWhereInput;
    orderBy?: Prisma.PageVisitOrderByWithAggregationInput | Prisma.PageVisitOrderByWithAggregationInput[];
    by: Prisma.PageVisitScalarFieldEnum[] | Prisma.PageVisitScalarFieldEnum;
    having?: Prisma.PageVisitScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PageVisitCountAggregateInputType | true;
    _avg?: PageVisitAvgAggregateInputType;
    _sum?: PageVisitSumAggregateInputType;
    _min?: PageVisitMinAggregateInputType;
    _max?: PageVisitMaxAggregateInputType;
};
export type PageVisitGroupByOutputType = {
    id: string;
    userId: string;
    sessionId: string;
    url: string;
    pageName: string | null;
    visitedAt: Date;
    leftAt: Date | null;
    durationSeconds: number | null;
    createdAt: Date;
    _count: PageVisitCountAggregateOutputType | null;
    _avg: PageVisitAvgAggregateOutputType | null;
    _sum: PageVisitSumAggregateOutputType | null;
    _min: PageVisitMinAggregateOutputType | null;
    _max: PageVisitMaxAggregateOutputType | null;
};
export type GetPageVisitGroupByPayload<T extends PageVisitGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PageVisitGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PageVisitGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PageVisitGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PageVisitGroupByOutputType[P]>;
}>>;
export type PageVisitWhereInput = {
    AND?: Prisma.PageVisitWhereInput | Prisma.PageVisitWhereInput[];
    OR?: Prisma.PageVisitWhereInput[];
    NOT?: Prisma.PageVisitWhereInput | Prisma.PageVisitWhereInput[];
    id?: Prisma.UuidFilter<"PageVisit"> | string;
    userId?: Prisma.UuidFilter<"PageVisit"> | string;
    sessionId?: Prisma.UuidFilter<"PageVisit"> | string;
    url?: Prisma.StringFilter<"PageVisit"> | string;
    pageName?: Prisma.StringNullableFilter<"PageVisit"> | string | null;
    visitedAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"PageVisit"> | Date | string | null;
    durationSeconds?: Prisma.IntNullableFilter<"PageVisit"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    session?: Prisma.XOR<Prisma.UserSessionScalarRelationFilter, Prisma.UserSessionWhereInput>;
};
export type PageVisitOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pageName?: Prisma.SortOrderInput | Prisma.SortOrder;
    visitedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationSeconds?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    session?: Prisma.UserSessionOrderByWithRelationInput;
};
export type PageVisitWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PageVisitWhereInput | Prisma.PageVisitWhereInput[];
    OR?: Prisma.PageVisitWhereInput[];
    NOT?: Prisma.PageVisitWhereInput | Prisma.PageVisitWhereInput[];
    userId?: Prisma.UuidFilter<"PageVisit"> | string;
    sessionId?: Prisma.UuidFilter<"PageVisit"> | string;
    url?: Prisma.StringFilter<"PageVisit"> | string;
    pageName?: Prisma.StringNullableFilter<"PageVisit"> | string | null;
    visitedAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"PageVisit"> | Date | string | null;
    durationSeconds?: Prisma.IntNullableFilter<"PageVisit"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    session?: Prisma.XOR<Prisma.UserSessionScalarRelationFilter, Prisma.UserSessionWhereInput>;
}, "id">;
export type PageVisitOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pageName?: Prisma.SortOrderInput | Prisma.SortOrder;
    visitedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationSeconds?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.PageVisitCountOrderByAggregateInput;
    _avg?: Prisma.PageVisitAvgOrderByAggregateInput;
    _max?: Prisma.PageVisitMaxOrderByAggregateInput;
    _min?: Prisma.PageVisitMinOrderByAggregateInput;
    _sum?: Prisma.PageVisitSumOrderByAggregateInput;
};
export type PageVisitScalarWhereWithAggregatesInput = {
    AND?: Prisma.PageVisitScalarWhereWithAggregatesInput | Prisma.PageVisitScalarWhereWithAggregatesInput[];
    OR?: Prisma.PageVisitScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PageVisitScalarWhereWithAggregatesInput | Prisma.PageVisitScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PageVisit"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"PageVisit"> | string;
    sessionId?: Prisma.UuidWithAggregatesFilter<"PageVisit"> | string;
    url?: Prisma.StringWithAggregatesFilter<"PageVisit"> | string;
    pageName?: Prisma.StringNullableWithAggregatesFilter<"PageVisit"> | string | null;
    visitedAt?: Prisma.DateTimeWithAggregatesFilter<"PageVisit"> | Date | string;
    leftAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PageVisit"> | Date | string | null;
    durationSeconds?: Prisma.IntNullableWithAggregatesFilter<"PageVisit"> | number | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PageVisit"> | Date | string;
};
export type PageVisitCreateInput = {
    id?: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutPageVisitsInput;
    session: Prisma.UserSessionCreateNestedOneWithoutPageVisitsInput;
};
export type PageVisitUncheckedCreateInput = {
    id?: string;
    userId: string;
    sessionId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutPageVisitsNestedInput;
    session?: Prisma.UserSessionUpdateOneRequiredWithoutPageVisitsNestedInput;
};
export type PageVisitUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitCreateManyInput = {
    id?: string;
    userId: string;
    sessionId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitListRelationFilter = {
    every?: Prisma.PageVisitWhereInput;
    some?: Prisma.PageVisitWhereInput;
    none?: Prisma.PageVisitWhereInput;
};
export type PageVisitOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PageVisitCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pageName?: Prisma.SortOrder;
    visitedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
    durationSeconds?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PageVisitAvgOrderByAggregateInput = {
    durationSeconds?: Prisma.SortOrder;
};
export type PageVisitMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pageName?: Prisma.SortOrder;
    visitedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
    durationSeconds?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PageVisitMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    sessionId?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    pageName?: Prisma.SortOrder;
    visitedAt?: Prisma.SortOrder;
    leftAt?: Prisma.SortOrder;
    durationSeconds?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PageVisitSumOrderByAggregateInput = {
    durationSeconds?: Prisma.SortOrder;
};
export type PageVisitCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput> | Prisma.PageVisitCreateWithoutUserInput[] | Prisma.PageVisitUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutUserInput | Prisma.PageVisitCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.PageVisitCreateManyUserInputEnvelope;
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
};
export type PageVisitUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput> | Prisma.PageVisitCreateWithoutUserInput[] | Prisma.PageVisitUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutUserInput | Prisma.PageVisitCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.PageVisitCreateManyUserInputEnvelope;
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
};
export type PageVisitUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput> | Prisma.PageVisitCreateWithoutUserInput[] | Prisma.PageVisitUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutUserInput | Prisma.PageVisitCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.PageVisitUpsertWithWhereUniqueWithoutUserInput | Prisma.PageVisitUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.PageVisitCreateManyUserInputEnvelope;
    set?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    disconnect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    delete?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    update?: Prisma.PageVisitUpdateWithWhereUniqueWithoutUserInput | Prisma.PageVisitUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.PageVisitUpdateManyWithWhereWithoutUserInput | Prisma.PageVisitUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
};
export type PageVisitUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput> | Prisma.PageVisitCreateWithoutUserInput[] | Prisma.PageVisitUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutUserInput | Prisma.PageVisitCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.PageVisitUpsertWithWhereUniqueWithoutUserInput | Prisma.PageVisitUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.PageVisitCreateManyUserInputEnvelope;
    set?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    disconnect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    delete?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    update?: Prisma.PageVisitUpdateWithWhereUniqueWithoutUserInput | Prisma.PageVisitUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.PageVisitUpdateManyWithWhereWithoutUserInput | Prisma.PageVisitUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
};
export type PageVisitCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput> | Prisma.PageVisitCreateWithoutSessionInput[] | Prisma.PageVisitUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutSessionInput | Prisma.PageVisitCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.PageVisitCreateManySessionInputEnvelope;
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
};
export type PageVisitUncheckedCreateNestedManyWithoutSessionInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput> | Prisma.PageVisitCreateWithoutSessionInput[] | Prisma.PageVisitUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutSessionInput | Prisma.PageVisitCreateOrConnectWithoutSessionInput[];
    createMany?: Prisma.PageVisitCreateManySessionInputEnvelope;
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
};
export type PageVisitUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput> | Prisma.PageVisitCreateWithoutSessionInput[] | Prisma.PageVisitUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutSessionInput | Prisma.PageVisitCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.PageVisitUpsertWithWhereUniqueWithoutSessionInput | Prisma.PageVisitUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.PageVisitCreateManySessionInputEnvelope;
    set?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    disconnect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    delete?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    update?: Prisma.PageVisitUpdateWithWhereUniqueWithoutSessionInput | Prisma.PageVisitUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.PageVisitUpdateManyWithWhereWithoutSessionInput | Prisma.PageVisitUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
};
export type PageVisitUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput> | Prisma.PageVisitCreateWithoutSessionInput[] | Prisma.PageVisitUncheckedCreateWithoutSessionInput[];
    connectOrCreate?: Prisma.PageVisitCreateOrConnectWithoutSessionInput | Prisma.PageVisitCreateOrConnectWithoutSessionInput[];
    upsert?: Prisma.PageVisitUpsertWithWhereUniqueWithoutSessionInput | Prisma.PageVisitUpsertWithWhereUniqueWithoutSessionInput[];
    createMany?: Prisma.PageVisitCreateManySessionInputEnvelope;
    set?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    disconnect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    delete?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    connect?: Prisma.PageVisitWhereUniqueInput | Prisma.PageVisitWhereUniqueInput[];
    update?: Prisma.PageVisitUpdateWithWhereUniqueWithoutSessionInput | Prisma.PageVisitUpdateWithWhereUniqueWithoutSessionInput[];
    updateMany?: Prisma.PageVisitUpdateManyWithWhereWithoutSessionInput | Prisma.PageVisitUpdateManyWithWhereWithoutSessionInput[];
    deleteMany?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
};
export type PageVisitCreateWithoutUserInput = {
    id?: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
    session: Prisma.UserSessionCreateNestedOneWithoutPageVisitsInput;
};
export type PageVisitUncheckedCreateWithoutUserInput = {
    id?: string;
    sessionId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitCreateOrConnectWithoutUserInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    create: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput>;
};
export type PageVisitCreateManyUserInputEnvelope = {
    data: Prisma.PageVisitCreateManyUserInput | Prisma.PageVisitCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type PageVisitUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    update: Prisma.XOR<Prisma.PageVisitUpdateWithoutUserInput, Prisma.PageVisitUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.PageVisitCreateWithoutUserInput, Prisma.PageVisitUncheckedCreateWithoutUserInput>;
};
export type PageVisitUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    data: Prisma.XOR<Prisma.PageVisitUpdateWithoutUserInput, Prisma.PageVisitUncheckedUpdateWithoutUserInput>;
};
export type PageVisitUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.PageVisitScalarWhereInput;
    data: Prisma.XOR<Prisma.PageVisitUpdateManyMutationInput, Prisma.PageVisitUncheckedUpdateManyWithoutUserInput>;
};
export type PageVisitScalarWhereInput = {
    AND?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
    OR?: Prisma.PageVisitScalarWhereInput[];
    NOT?: Prisma.PageVisitScalarWhereInput | Prisma.PageVisitScalarWhereInput[];
    id?: Prisma.UuidFilter<"PageVisit"> | string;
    userId?: Prisma.UuidFilter<"PageVisit"> | string;
    sessionId?: Prisma.UuidFilter<"PageVisit"> | string;
    url?: Prisma.StringFilter<"PageVisit"> | string;
    pageName?: Prisma.StringNullableFilter<"PageVisit"> | string | null;
    visitedAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
    leftAt?: Prisma.DateTimeNullableFilter<"PageVisit"> | Date | string | null;
    durationSeconds?: Prisma.IntNullableFilter<"PageVisit"> | number | null;
    createdAt?: Prisma.DateTimeFilter<"PageVisit"> | Date | string;
};
export type PageVisitCreateWithoutSessionInput = {
    id?: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutPageVisitsInput;
};
export type PageVisitUncheckedCreateWithoutSessionInput = {
    id?: string;
    userId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitCreateOrConnectWithoutSessionInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    create: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput>;
};
export type PageVisitCreateManySessionInputEnvelope = {
    data: Prisma.PageVisitCreateManySessionInput | Prisma.PageVisitCreateManySessionInput[];
    skipDuplicates?: boolean;
};
export type PageVisitUpsertWithWhereUniqueWithoutSessionInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    update: Prisma.XOR<Prisma.PageVisitUpdateWithoutSessionInput, Prisma.PageVisitUncheckedUpdateWithoutSessionInput>;
    create: Prisma.XOR<Prisma.PageVisitCreateWithoutSessionInput, Prisma.PageVisitUncheckedCreateWithoutSessionInput>;
};
export type PageVisitUpdateWithWhereUniqueWithoutSessionInput = {
    where: Prisma.PageVisitWhereUniqueInput;
    data: Prisma.XOR<Prisma.PageVisitUpdateWithoutSessionInput, Prisma.PageVisitUncheckedUpdateWithoutSessionInput>;
};
export type PageVisitUpdateManyWithWhereWithoutSessionInput = {
    where: Prisma.PageVisitScalarWhereInput;
    data: Prisma.XOR<Prisma.PageVisitUpdateManyMutationInput, Prisma.PageVisitUncheckedUpdateManyWithoutSessionInput>;
};
export type PageVisitCreateManyUserInput = {
    id?: string;
    sessionId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    session?: Prisma.UserSessionUpdateOneRequiredWithoutPageVisitsNestedInput;
};
export type PageVisitUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    sessionId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitCreateManySessionInput = {
    id?: string;
    userId: string;
    url: string;
    pageName?: string | null;
    visitedAt: Date | string;
    leftAt?: Date | string | null;
    durationSeconds?: number | null;
    createdAt?: Date | string;
};
export type PageVisitUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutPageVisitsNestedInput;
};
export type PageVisitUncheckedUpdateWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitUncheckedUpdateManyWithoutSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    pageName?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    visitedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    leftAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationSeconds?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PageVisitSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    sessionId?: boolean;
    url?: boolean;
    pageName?: boolean;
    visitedAt?: boolean;
    leftAt?: boolean;
    durationSeconds?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pageVisit"]>;
export type PageVisitSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    sessionId?: boolean;
    url?: boolean;
    pageName?: boolean;
    visitedAt?: boolean;
    leftAt?: boolean;
    durationSeconds?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pageVisit"]>;
export type PageVisitSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    sessionId?: boolean;
    url?: boolean;
    pageName?: boolean;
    visitedAt?: boolean;
    leftAt?: boolean;
    durationSeconds?: boolean;
    createdAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["pageVisit"]>;
export type PageVisitSelectScalar = {
    id?: boolean;
    userId?: boolean;
    sessionId?: boolean;
    url?: boolean;
    pageName?: boolean;
    visitedAt?: boolean;
    leftAt?: boolean;
    durationSeconds?: boolean;
    createdAt?: boolean;
};
export type PageVisitOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "sessionId" | "url" | "pageName" | "visitedAt" | "leftAt" | "durationSeconds" | "createdAt", ExtArgs["result"]["pageVisit"]>;
export type PageVisitInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
};
export type PageVisitIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
};
export type PageVisitIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    session?: boolean | Prisma.UserSessionDefaultArgs<ExtArgs>;
};
export type $PageVisitPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PageVisit";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        session: Prisma.$UserSessionPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        sessionId: string;
        url: string;
        pageName: string | null;
        visitedAt: Date;
        leftAt: Date | null;
        durationSeconds: number | null;
        createdAt: Date;
    }, ExtArgs["result"]["pageVisit"]>;
    composites: {};
};
export type PageVisitGetPayload<S extends boolean | null | undefined | PageVisitDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PageVisitPayload, S>;
export type PageVisitCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PageVisitFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PageVisitCountAggregateInputType | true;
};
export interface PageVisitDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PageVisit'];
        meta: {
            name: 'PageVisit';
        };
    };
    findUnique<T extends PageVisitFindUniqueArgs>(args: Prisma.SelectSubset<T, PageVisitFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PageVisitFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PageVisitFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PageVisitFindFirstArgs>(args?: Prisma.SelectSubset<T, PageVisitFindFirstArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PageVisitFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PageVisitFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PageVisitFindManyArgs>(args?: Prisma.SelectSubset<T, PageVisitFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PageVisitCreateArgs>(args: Prisma.SelectSubset<T, PageVisitCreateArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PageVisitCreateManyArgs>(args?: Prisma.SelectSubset<T, PageVisitCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PageVisitCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PageVisitCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PageVisitDeleteArgs>(args: Prisma.SelectSubset<T, PageVisitDeleteArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PageVisitUpdateArgs>(args: Prisma.SelectSubset<T, PageVisitUpdateArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PageVisitDeleteManyArgs>(args?: Prisma.SelectSubset<T, PageVisitDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PageVisitUpdateManyArgs>(args: Prisma.SelectSubset<T, PageVisitUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PageVisitUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PageVisitUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PageVisitUpsertArgs>(args: Prisma.SelectSubset<T, PageVisitUpsertArgs<ExtArgs>>): Prisma.Prisma__PageVisitClient<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PageVisitCountArgs>(args?: Prisma.Subset<T, PageVisitCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PageVisitCountAggregateOutputType> : number>;
    aggregate<T extends PageVisitAggregateArgs>(args: Prisma.Subset<T, PageVisitAggregateArgs>): Prisma.PrismaPromise<GetPageVisitAggregateType<T>>;
    groupBy<T extends PageVisitGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PageVisitGroupByArgs['orderBy'];
    } : {
        orderBy?: PageVisitGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PageVisitGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPageVisitGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PageVisitFieldRefs;
}
export interface Prisma__PageVisitClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    session<T extends Prisma.UserSessionDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserSessionDefaultArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PageVisitFieldRefs {
    readonly id: Prisma.FieldRef<"PageVisit", 'String'>;
    readonly userId: Prisma.FieldRef<"PageVisit", 'String'>;
    readonly sessionId: Prisma.FieldRef<"PageVisit", 'String'>;
    readonly url: Prisma.FieldRef<"PageVisit", 'String'>;
    readonly pageName: Prisma.FieldRef<"PageVisit", 'String'>;
    readonly visitedAt: Prisma.FieldRef<"PageVisit", 'DateTime'>;
    readonly leftAt: Prisma.FieldRef<"PageVisit", 'DateTime'>;
    readonly durationSeconds: Prisma.FieldRef<"PageVisit", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"PageVisit", 'DateTime'>;
}
export type PageVisitFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where: Prisma.PageVisitWhereUniqueInput;
};
export type PageVisitFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where: Prisma.PageVisitWhereUniqueInput;
};
export type PageVisitFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where?: Prisma.PageVisitWhereInput;
    orderBy?: Prisma.PageVisitOrderByWithRelationInput | Prisma.PageVisitOrderByWithRelationInput[];
    cursor?: Prisma.PageVisitWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PageVisitScalarFieldEnum | Prisma.PageVisitScalarFieldEnum[];
};
export type PageVisitFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where?: Prisma.PageVisitWhereInput;
    orderBy?: Prisma.PageVisitOrderByWithRelationInput | Prisma.PageVisitOrderByWithRelationInput[];
    cursor?: Prisma.PageVisitWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PageVisitScalarFieldEnum | Prisma.PageVisitScalarFieldEnum[];
};
export type PageVisitFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where?: Prisma.PageVisitWhereInput;
    orderBy?: Prisma.PageVisitOrderByWithRelationInput | Prisma.PageVisitOrderByWithRelationInput[];
    cursor?: Prisma.PageVisitWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PageVisitScalarFieldEnum | Prisma.PageVisitScalarFieldEnum[];
};
export type PageVisitCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PageVisitCreateInput, Prisma.PageVisitUncheckedCreateInput>;
};
export type PageVisitCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PageVisitCreateManyInput | Prisma.PageVisitCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PageVisitCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    data: Prisma.PageVisitCreateManyInput | Prisma.PageVisitCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PageVisitIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PageVisitUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PageVisitUpdateInput, Prisma.PageVisitUncheckedUpdateInput>;
    where: Prisma.PageVisitWhereUniqueInput;
};
export type PageVisitUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PageVisitUpdateManyMutationInput, Prisma.PageVisitUncheckedUpdateManyInput>;
    where?: Prisma.PageVisitWhereInput;
    limit?: number;
};
export type PageVisitUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PageVisitUpdateManyMutationInput, Prisma.PageVisitUncheckedUpdateManyInput>;
    where?: Prisma.PageVisitWhereInput;
    limit?: number;
    include?: Prisma.PageVisitIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PageVisitUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where: Prisma.PageVisitWhereUniqueInput;
    create: Prisma.XOR<Prisma.PageVisitCreateInput, Prisma.PageVisitUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PageVisitUpdateInput, Prisma.PageVisitUncheckedUpdateInput>;
};
export type PageVisitDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
    where: Prisma.PageVisitWhereUniqueInput;
};
export type PageVisitDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PageVisitWhereInput;
    limit?: number;
};
export type PageVisitDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PageVisitSelect<ExtArgs> | null;
    omit?: Prisma.PageVisitOmit<ExtArgs> | null;
    include?: Prisma.PageVisitInclude<ExtArgs> | null;
};
