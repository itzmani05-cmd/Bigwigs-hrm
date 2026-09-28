import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type UserSessionModel = runtime.Types.Result.DefaultSelection<Prisma.$UserSessionPayload>;
export type AggregateUserSession = {
    _count: UserSessionCountAggregateOutputType | null;
    _min: UserSessionMinAggregateOutputType | null;
    _max: UserSessionMaxAggregateOutputType | null;
};
export type UserSessionMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    startedAt: Date | null;
    lastActiveAt: Date | null;
    endedAt: Date | null;
    currentPath: string | null;
    status: $Enums.UserSessionStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserSessionMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    startedAt: Date | null;
    lastActiveAt: Date | null;
    endedAt: Date | null;
    currentPath: string | null;
    status: $Enums.UserSessionStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type UserSessionCountAggregateOutputType = {
    id: number;
    userId: number;
    startedAt: number;
    lastActiveAt: number;
    endedAt: number;
    currentPath: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type UserSessionMinAggregateInputType = {
    id?: true;
    userId?: true;
    startedAt?: true;
    lastActiveAt?: true;
    endedAt?: true;
    currentPath?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserSessionMaxAggregateInputType = {
    id?: true;
    userId?: true;
    startedAt?: true;
    lastActiveAt?: true;
    endedAt?: true;
    currentPath?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type UserSessionCountAggregateInputType = {
    id?: true;
    userId?: true;
    startedAt?: true;
    lastActiveAt?: true;
    endedAt?: true;
    currentPath?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type UserSessionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserSessionWhereInput;
    orderBy?: Prisma.UserSessionOrderByWithRelationInput | Prisma.UserSessionOrderByWithRelationInput[];
    cursor?: Prisma.UserSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | UserSessionCountAggregateInputType;
    _min?: UserSessionMinAggregateInputType;
    _max?: UserSessionMaxAggregateInputType;
};
export type GetUserSessionAggregateType<T extends UserSessionAggregateArgs> = {
    [P in keyof T & keyof AggregateUserSession]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUserSession[P]> : Prisma.GetScalarType<T[P], AggregateUserSession[P]>;
};
export type UserSessionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserSessionWhereInput;
    orderBy?: Prisma.UserSessionOrderByWithAggregationInput | Prisma.UserSessionOrderByWithAggregationInput[];
    by: Prisma.UserSessionScalarFieldEnum[] | Prisma.UserSessionScalarFieldEnum;
    having?: Prisma.UserSessionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserSessionCountAggregateInputType | true;
    _min?: UserSessionMinAggregateInputType;
    _max?: UserSessionMaxAggregateInputType;
};
export type UserSessionGroupByOutputType = {
    id: string;
    userId: string;
    startedAt: Date;
    lastActiveAt: Date;
    endedAt: Date | null;
    currentPath: string | null;
    status: $Enums.UserSessionStatus;
    createdAt: Date;
    updatedAt: Date;
    _count: UserSessionCountAggregateOutputType | null;
    _min: UserSessionMinAggregateOutputType | null;
    _max: UserSessionMaxAggregateOutputType | null;
};
export type GetUserSessionGroupByPayload<T extends UserSessionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserSessionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserSessionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserSessionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserSessionGroupByOutputType[P]>;
}>>;
export type UserSessionWhereInput = {
    AND?: Prisma.UserSessionWhereInput | Prisma.UserSessionWhereInput[];
    OR?: Prisma.UserSessionWhereInput[];
    NOT?: Prisma.UserSessionWhereInput | Prisma.UserSessionWhereInput[];
    id?: Prisma.UuidFilter<"UserSession"> | string;
    userId?: Prisma.UuidFilter<"UserSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    lastActiveAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"UserSession"> | Date | string | null;
    currentPath?: Prisma.StringNullableFilter<"UserSession"> | string | null;
    status?: Prisma.EnumUserSessionStatusFilter<"UserSession"> | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    pageVisits?: Prisma.PageVisitListRelationFilter;
};
export type UserSessionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPath?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    pageVisits?: Prisma.PageVisitOrderByRelationAggregateInput;
};
export type UserSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.UserSessionWhereInput | Prisma.UserSessionWhereInput[];
    OR?: Prisma.UserSessionWhereInput[];
    NOT?: Prisma.UserSessionWhereInput | Prisma.UserSessionWhereInput[];
    userId?: Prisma.UuidFilter<"UserSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    lastActiveAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"UserSession"> | Date | string | null;
    currentPath?: Prisma.StringNullableFilter<"UserSession"> | string | null;
    status?: Prisma.EnumUserSessionStatusFilter<"UserSession"> | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    pageVisits?: Prisma.PageVisitListRelationFilter;
}, "id">;
export type UserSessionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    currentPath?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.UserSessionCountOrderByAggregateInput;
    _max?: Prisma.UserSessionMaxOrderByAggregateInput;
    _min?: Prisma.UserSessionMinOrderByAggregateInput;
};
export type UserSessionScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserSessionScalarWhereWithAggregatesInput | Prisma.UserSessionScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserSessionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserSessionScalarWhereWithAggregatesInput | Prisma.UserSessionScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"UserSession"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"UserSession"> | string;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"UserSession"> | Date | string;
    lastActiveAt?: Prisma.DateTimeWithAggregatesFilter<"UserSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"UserSession"> | Date | string | null;
    currentPath?: Prisma.StringNullableWithAggregatesFilter<"UserSession"> | string | null;
    status?: Prisma.EnumUserSessionStatusWithAggregatesFilter<"UserSession"> | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"UserSession"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"UserSession"> | Date | string;
};
export type UserSessionCreateInput = {
    id?: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutActivitySessionsInput;
    pageVisits?: Prisma.PageVisitCreateNestedManyWithoutSessionInput;
};
export type UserSessionUncheckedCreateInput = {
    id?: string;
    userId: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pageVisits?: Prisma.PageVisitUncheckedCreateNestedManyWithoutSessionInput;
};
export type UserSessionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutActivitySessionsNestedInput;
    pageVisits?: Prisma.PageVisitUpdateManyWithoutSessionNestedInput;
};
export type UserSessionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageVisits?: Prisma.PageVisitUncheckedUpdateManyWithoutSessionNestedInput;
};
export type UserSessionCreateManyInput = {
    id?: string;
    userId: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserSessionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserSessionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserSessionListRelationFilter = {
    every?: Prisma.UserSessionWhereInput;
    some?: Prisma.UserSessionWhereInput;
    none?: Prisma.UserSessionWhereInput;
};
export type UserSessionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type UserSessionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    currentPath?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserSessionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    currentPath?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserSessionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    lastActiveAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    currentPath?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type UserSessionScalarRelationFilter = {
    is?: Prisma.UserSessionWhereInput;
    isNot?: Prisma.UserSessionWhereInput;
};
export type UserSessionCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput> | Prisma.UserSessionCreateWithoutUserInput[] | Prisma.UserSessionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutUserInput | Prisma.UserSessionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserSessionCreateManyUserInputEnvelope;
    connect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
};
export type UserSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput> | Prisma.UserSessionCreateWithoutUserInput[] | Prisma.UserSessionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutUserInput | Prisma.UserSessionCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.UserSessionCreateManyUserInputEnvelope;
    connect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
};
export type UserSessionUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput> | Prisma.UserSessionCreateWithoutUserInput[] | Prisma.UserSessionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutUserInput | Prisma.UserSessionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserSessionUpsertWithWhereUniqueWithoutUserInput | Prisma.UserSessionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserSessionCreateManyUserInputEnvelope;
    set?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    disconnect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    delete?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    connect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    update?: Prisma.UserSessionUpdateWithWhereUniqueWithoutUserInput | Prisma.UserSessionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserSessionUpdateManyWithWhereWithoutUserInput | Prisma.UserSessionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserSessionScalarWhereInput | Prisma.UserSessionScalarWhereInput[];
};
export type UserSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput> | Prisma.UserSessionCreateWithoutUserInput[] | Prisma.UserSessionUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutUserInput | Prisma.UserSessionCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.UserSessionUpsertWithWhereUniqueWithoutUserInput | Prisma.UserSessionUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.UserSessionCreateManyUserInputEnvelope;
    set?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    disconnect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    delete?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    connect?: Prisma.UserSessionWhereUniqueInput | Prisma.UserSessionWhereUniqueInput[];
    update?: Prisma.UserSessionUpdateWithWhereUniqueWithoutUserInput | Prisma.UserSessionUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.UserSessionUpdateManyWithWhereWithoutUserInput | Prisma.UserSessionUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.UserSessionScalarWhereInput | Prisma.UserSessionScalarWhereInput[];
};
export type EnumUserSessionStatusFieldUpdateOperationsInput = {
    set?: $Enums.UserSessionStatus;
};
export type UserSessionCreateNestedOneWithoutPageVisitsInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutPageVisitsInput, Prisma.UserSessionUncheckedCreateWithoutPageVisitsInput>;
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutPageVisitsInput;
    connect?: Prisma.UserSessionWhereUniqueInput;
};
export type UserSessionUpdateOneRequiredWithoutPageVisitsNestedInput = {
    create?: Prisma.XOR<Prisma.UserSessionCreateWithoutPageVisitsInput, Prisma.UserSessionUncheckedCreateWithoutPageVisitsInput>;
    connectOrCreate?: Prisma.UserSessionCreateOrConnectWithoutPageVisitsInput;
    upsert?: Prisma.UserSessionUpsertWithoutPageVisitsInput;
    connect?: Prisma.UserSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserSessionUpdateToOneWithWhereWithoutPageVisitsInput, Prisma.UserSessionUpdateWithoutPageVisitsInput>, Prisma.UserSessionUncheckedUpdateWithoutPageVisitsInput>;
};
export type UserSessionCreateWithoutUserInput = {
    id?: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pageVisits?: Prisma.PageVisitCreateNestedManyWithoutSessionInput;
};
export type UserSessionUncheckedCreateWithoutUserInput = {
    id?: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    pageVisits?: Prisma.PageVisitUncheckedCreateNestedManyWithoutSessionInput;
};
export type UserSessionCreateOrConnectWithoutUserInput = {
    where: Prisma.UserSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput>;
};
export type UserSessionCreateManyUserInputEnvelope = {
    data: Prisma.UserSessionCreateManyUserInput | Prisma.UserSessionCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type UserSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserSessionWhereUniqueInput;
    update: Prisma.XOR<Prisma.UserSessionUpdateWithoutUserInput, Prisma.UserSessionUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.UserSessionCreateWithoutUserInput, Prisma.UserSessionUncheckedCreateWithoutUserInput>;
};
export type UserSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.UserSessionWhereUniqueInput;
    data: Prisma.XOR<Prisma.UserSessionUpdateWithoutUserInput, Prisma.UserSessionUncheckedUpdateWithoutUserInput>;
};
export type UserSessionUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.UserSessionScalarWhereInput;
    data: Prisma.XOR<Prisma.UserSessionUpdateManyMutationInput, Prisma.UserSessionUncheckedUpdateManyWithoutUserInput>;
};
export type UserSessionScalarWhereInput = {
    AND?: Prisma.UserSessionScalarWhereInput | Prisma.UserSessionScalarWhereInput[];
    OR?: Prisma.UserSessionScalarWhereInput[];
    NOT?: Prisma.UserSessionScalarWhereInput | Prisma.UserSessionScalarWhereInput[];
    id?: Prisma.UuidFilter<"UserSession"> | string;
    userId?: Prisma.UuidFilter<"UserSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    lastActiveAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"UserSession"> | Date | string | null;
    currentPath?: Prisma.StringNullableFilter<"UserSession"> | string | null;
    status?: Prisma.EnumUserSessionStatusFilter<"UserSession"> | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"UserSession"> | Date | string;
};
export type UserSessionCreateWithoutPageVisitsInput = {
    id?: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user: Prisma.UserCreateNestedOneWithoutActivitySessionsInput;
};
export type UserSessionUncheckedCreateWithoutPageVisitsInput = {
    id?: string;
    userId: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserSessionCreateOrConnectWithoutPageVisitsInput = {
    where: Prisma.UserSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserSessionCreateWithoutPageVisitsInput, Prisma.UserSessionUncheckedCreateWithoutPageVisitsInput>;
};
export type UserSessionUpsertWithoutPageVisitsInput = {
    update: Prisma.XOR<Prisma.UserSessionUpdateWithoutPageVisitsInput, Prisma.UserSessionUncheckedUpdateWithoutPageVisitsInput>;
    create: Prisma.XOR<Prisma.UserSessionCreateWithoutPageVisitsInput, Prisma.UserSessionUncheckedCreateWithoutPageVisitsInput>;
    where?: Prisma.UserSessionWhereInput;
};
export type UserSessionUpdateToOneWithWhereWithoutPageVisitsInput = {
    where?: Prisma.UserSessionWhereInput;
    data: Prisma.XOR<Prisma.UserSessionUpdateWithoutPageVisitsInput, Prisma.UserSessionUncheckedUpdateWithoutPageVisitsInput>;
};
export type UserSessionUpdateWithoutPageVisitsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutActivitySessionsNestedInput;
};
export type UserSessionUncheckedUpdateWithoutPageVisitsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserSessionCreateManyUserInput = {
    id?: string;
    startedAt: Date | string;
    lastActiveAt: Date | string;
    endedAt?: Date | string | null;
    currentPath?: string | null;
    status?: $Enums.UserSessionStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type UserSessionUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageVisits?: Prisma.PageVisitUpdateManyWithoutSessionNestedInput;
};
export type UserSessionUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    pageVisits?: Prisma.PageVisitUncheckedUpdateManyWithoutSessionNestedInput;
};
export type UserSessionUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    lastActiveAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    currentPath?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    status?: Prisma.EnumUserSessionStatusFieldUpdateOperationsInput | $Enums.UserSessionStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type UserSessionCountOutputType = {
    pageVisits: number;
};
export type UserSessionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    pageVisits?: boolean | UserSessionCountOutputTypeCountPageVisitsArgs;
};
export type UserSessionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionCountOutputTypeSelect<ExtArgs> | null;
};
export type UserSessionCountOutputTypeCountPageVisitsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PageVisitWhereInput;
};
export type UserSessionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    startedAt?: boolean;
    lastActiveAt?: boolean;
    endedAt?: boolean;
    currentPath?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    pageVisits?: boolean | Prisma.UserSession$pageVisitsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserSessionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userSession"]>;
export type UserSessionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    startedAt?: boolean;
    lastActiveAt?: boolean;
    endedAt?: boolean;
    currentPath?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userSession"]>;
export type UserSessionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    startedAt?: boolean;
    lastActiveAt?: boolean;
    endedAt?: boolean;
    currentPath?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["userSession"]>;
export type UserSessionSelectScalar = {
    id?: boolean;
    userId?: boolean;
    startedAt?: boolean;
    lastActiveAt?: boolean;
    endedAt?: boolean;
    currentPath?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type UserSessionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "startedAt" | "lastActiveAt" | "endedAt" | "currentPath" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["userSession"]>;
export type UserSessionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    pageVisits?: boolean | Prisma.UserSession$pageVisitsArgs<ExtArgs>;
    _count?: boolean | Prisma.UserSessionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserSessionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type UserSessionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $UserSessionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "UserSession";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        pageVisits: Prisma.$PageVisitPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        startedAt: Date;
        lastActiveAt: Date;
        endedAt: Date | null;
        currentPath: string | null;
        status: $Enums.UserSessionStatus;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["userSession"]>;
    composites: {};
};
export type UserSessionGetPayload<S extends boolean | null | undefined | UserSessionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserSessionPayload, S>;
export type UserSessionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserSessionCountAggregateInputType | true;
};
export interface UserSessionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['UserSession'];
        meta: {
            name: 'UserSession';
        };
    };
    findUnique<T extends UserSessionFindUniqueArgs>(args: Prisma.SelectSubset<T, UserSessionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends UserSessionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends UserSessionFindFirstArgs>(args?: Prisma.SelectSubset<T, UserSessionFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends UserSessionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends UserSessionFindManyArgs>(args?: Prisma.SelectSubset<T, UserSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends UserSessionCreateArgs>(args: Prisma.SelectSubset<T, UserSessionCreateArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends UserSessionCreateManyArgs>(args?: Prisma.SelectSubset<T, UserSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends UserSessionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends UserSessionDeleteArgs>(args: Prisma.SelectSubset<T, UserSessionDeleteArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends UserSessionUpdateArgs>(args: Prisma.SelectSubset<T, UserSessionUpdateArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends UserSessionDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends UserSessionUpdateManyArgs>(args: Prisma.SelectSubset<T, UserSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends UserSessionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends UserSessionUpsertArgs>(args: Prisma.SelectSubset<T, UserSessionUpsertArgs<ExtArgs>>): Prisma.Prisma__UserSessionClient<runtime.Types.Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends UserSessionCountArgs>(args?: Prisma.Subset<T, UserSessionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserSessionCountAggregateOutputType> : number>;
    aggregate<T extends UserSessionAggregateArgs>(args: Prisma.Subset<T, UserSessionAggregateArgs>): Prisma.PrismaPromise<GetUserSessionAggregateType<T>>;
    groupBy<T extends UserSessionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserSessionGroupByArgs['orderBy'];
    } : {
        orderBy?: UserSessionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: UserSessionFieldRefs;
}
export interface Prisma__UserSessionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    pageVisits<T extends Prisma.UserSession$pageVisitsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserSession$pageVisitsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PageVisitPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface UserSessionFieldRefs {
    readonly id: Prisma.FieldRef<"UserSession", 'String'>;
    readonly userId: Prisma.FieldRef<"UserSession", 'String'>;
    readonly startedAt: Prisma.FieldRef<"UserSession", 'DateTime'>;
    readonly lastActiveAt: Prisma.FieldRef<"UserSession", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"UserSession", 'DateTime'>;
    readonly currentPath: Prisma.FieldRef<"UserSession", 'String'>;
    readonly status: Prisma.FieldRef<"UserSession", 'UserSessionStatus'>;
    readonly createdAt: Prisma.FieldRef<"UserSession", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"UserSession", 'DateTime'>;
}
export type UserSessionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where: Prisma.UserSessionWhereUniqueInput;
};
export type UserSessionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where: Prisma.UserSessionWhereUniqueInput;
};
export type UserSessionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where?: Prisma.UserSessionWhereInput;
    orderBy?: Prisma.UserSessionOrderByWithRelationInput | Prisma.UserSessionOrderByWithRelationInput[];
    cursor?: Prisma.UserSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserSessionScalarFieldEnum | Prisma.UserSessionScalarFieldEnum[];
};
export type UserSessionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where?: Prisma.UserSessionWhereInput;
    orderBy?: Prisma.UserSessionOrderByWithRelationInput | Prisma.UserSessionOrderByWithRelationInput[];
    cursor?: Prisma.UserSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserSessionScalarFieldEnum | Prisma.UserSessionScalarFieldEnum[];
};
export type UserSessionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where?: Prisma.UserSessionWhereInput;
    orderBy?: Prisma.UserSessionOrderByWithRelationInput | Prisma.UserSessionOrderByWithRelationInput[];
    cursor?: Prisma.UserSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserSessionScalarFieldEnum | Prisma.UserSessionScalarFieldEnum[];
};
export type UserSessionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserSessionCreateInput, Prisma.UserSessionUncheckedCreateInput>;
};
export type UserSessionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.UserSessionCreateManyInput | Prisma.UserSessionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type UserSessionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    data: Prisma.UserSessionCreateManyInput | Prisma.UserSessionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.UserSessionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type UserSessionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserSessionUpdateInput, Prisma.UserSessionUncheckedUpdateInput>;
    where: Prisma.UserSessionWhereUniqueInput;
};
export type UserSessionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.UserSessionUpdateManyMutationInput, Prisma.UserSessionUncheckedUpdateManyInput>;
    where?: Prisma.UserSessionWhereInput;
    limit?: number;
};
export type UserSessionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.UserSessionUpdateManyMutationInput, Prisma.UserSessionUncheckedUpdateManyInput>;
    where?: Prisma.UserSessionWhereInput;
    limit?: number;
    include?: Prisma.UserSessionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type UserSessionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where: Prisma.UserSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserSessionCreateInput, Prisma.UserSessionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.UserSessionUpdateInput, Prisma.UserSessionUncheckedUpdateInput>;
};
export type UserSessionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
    where: Prisma.UserSessionWhereUniqueInput;
};
export type UserSessionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserSessionWhereInput;
    limit?: number;
};
export type UserSession$pageVisitsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type UserSessionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSessionSelect<ExtArgs> | null;
    omit?: Prisma.UserSessionOmit<ExtArgs> | null;
    include?: Prisma.UserSessionInclude<ExtArgs> | null;
};
