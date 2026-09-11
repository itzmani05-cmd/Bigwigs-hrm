import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EventAttendeeModel = runtime.Types.Result.DefaultSelection<Prisma.$EventAttendeePayload>;
export type AggregateEventAttendee = {
    _count: EventAttendeeCountAggregateOutputType | null;
    _min: EventAttendeeMinAggregateOutputType | null;
    _max: EventAttendeeMaxAggregateOutputType | null;
};
export type EventAttendeeMinAggregateOutputType = {
    id: string | null;
    eventId: string | null;
    employeeId: string | null;
    createdAt: Date | null;
};
export type EventAttendeeMaxAggregateOutputType = {
    id: string | null;
    eventId: string | null;
    employeeId: string | null;
    createdAt: Date | null;
};
export type EventAttendeeCountAggregateOutputType = {
    id: number;
    eventId: number;
    employeeId: number;
    createdAt: number;
    _all: number;
};
export type EventAttendeeMinAggregateInputType = {
    id?: true;
    eventId?: true;
    employeeId?: true;
    createdAt?: true;
};
export type EventAttendeeMaxAggregateInputType = {
    id?: true;
    eventId?: true;
    employeeId?: true;
    createdAt?: true;
};
export type EventAttendeeCountAggregateInputType = {
    id?: true;
    eventId?: true;
    employeeId?: true;
    createdAt?: true;
    _all?: true;
};
export type EventAttendeeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventAttendeeWhereInput;
    orderBy?: Prisma.EventAttendeeOrderByWithRelationInput | Prisma.EventAttendeeOrderByWithRelationInput[];
    cursor?: Prisma.EventAttendeeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EventAttendeeCountAggregateInputType;
    _min?: EventAttendeeMinAggregateInputType;
    _max?: EventAttendeeMaxAggregateInputType;
};
export type GetEventAttendeeAggregateType<T extends EventAttendeeAggregateArgs> = {
    [P in keyof T & keyof AggregateEventAttendee]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEventAttendee[P]> : Prisma.GetScalarType<T[P], AggregateEventAttendee[P]>;
};
export type EventAttendeeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventAttendeeWhereInput;
    orderBy?: Prisma.EventAttendeeOrderByWithAggregationInput | Prisma.EventAttendeeOrderByWithAggregationInput[];
    by: Prisma.EventAttendeeScalarFieldEnum[] | Prisma.EventAttendeeScalarFieldEnum;
    having?: Prisma.EventAttendeeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EventAttendeeCountAggregateInputType | true;
    _min?: EventAttendeeMinAggregateInputType;
    _max?: EventAttendeeMaxAggregateInputType;
};
export type EventAttendeeGroupByOutputType = {
    id: string;
    eventId: string;
    employeeId: string;
    createdAt: Date;
    _count: EventAttendeeCountAggregateOutputType | null;
    _min: EventAttendeeMinAggregateOutputType | null;
    _max: EventAttendeeMaxAggregateOutputType | null;
};
export type GetEventAttendeeGroupByPayload<T extends EventAttendeeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EventAttendeeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EventAttendeeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EventAttendeeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EventAttendeeGroupByOutputType[P]>;
}>>;
export type EventAttendeeWhereInput = {
    AND?: Prisma.EventAttendeeWhereInput | Prisma.EventAttendeeWhereInput[];
    OR?: Prisma.EventAttendeeWhereInput[];
    NOT?: Prisma.EventAttendeeWhereInput | Prisma.EventAttendeeWhereInput[];
    id?: Prisma.UuidFilter<"EventAttendee"> | string;
    eventId?: Prisma.UuidFilter<"EventAttendee"> | string;
    employeeId?: Prisma.UuidFilter<"EventAttendee"> | string;
    createdAt?: Prisma.DateTimeFilter<"EventAttendee"> | Date | string;
    event?: Prisma.XOR<Prisma.EventScalarRelationFilter, Prisma.EventWhereInput>;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
};
export type EventAttendeeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    event?: Prisma.EventOrderByWithRelationInput;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
};
export type EventAttendeeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    eventId_employeeId?: Prisma.EventAttendeeEventIdEmployeeIdCompoundUniqueInput;
    AND?: Prisma.EventAttendeeWhereInput | Prisma.EventAttendeeWhereInput[];
    OR?: Prisma.EventAttendeeWhereInput[];
    NOT?: Prisma.EventAttendeeWhereInput | Prisma.EventAttendeeWhereInput[];
    eventId?: Prisma.UuidFilter<"EventAttendee"> | string;
    employeeId?: Prisma.UuidFilter<"EventAttendee"> | string;
    createdAt?: Prisma.DateTimeFilter<"EventAttendee"> | Date | string;
    event?: Prisma.XOR<Prisma.EventScalarRelationFilter, Prisma.EventWhereInput>;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
}, "id" | "eventId_employeeId">;
export type EventAttendeeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.EventAttendeeCountOrderByAggregateInput;
    _max?: Prisma.EventAttendeeMaxOrderByAggregateInput;
    _min?: Prisma.EventAttendeeMinOrderByAggregateInput;
};
export type EventAttendeeScalarWhereWithAggregatesInput = {
    AND?: Prisma.EventAttendeeScalarWhereWithAggregatesInput | Prisma.EventAttendeeScalarWhereWithAggregatesInput[];
    OR?: Prisma.EventAttendeeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EventAttendeeScalarWhereWithAggregatesInput | Prisma.EventAttendeeScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"EventAttendee"> | string;
    eventId?: Prisma.UuidWithAggregatesFilter<"EventAttendee"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"EventAttendee"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"EventAttendee"> | Date | string;
};
export type EventAttendeeCreateInput = {
    id?: string;
    createdAt?: Date | string;
    event: Prisma.EventCreateNestedOneWithoutAttendeesInput;
    employee: Prisma.EmployeeCreateNestedOneWithoutEventAttendancesInput;
};
export type EventAttendeeUncheckedCreateInput = {
    id?: string;
    eventId: string;
    employeeId: string;
    createdAt?: Date | string;
};
export type EventAttendeeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    event?: Prisma.EventUpdateOneRequiredWithoutAttendeesNestedInput;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutEventAttendancesNestedInput;
};
export type EventAttendeeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeCreateManyInput = {
    id?: string;
    eventId: string;
    employeeId: string;
    createdAt?: Date | string;
};
export type EventAttendeeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeListRelationFilter = {
    every?: Prisma.EventAttendeeWhereInput;
    some?: Prisma.EventAttendeeWhereInput;
    none?: Prisma.EventAttendeeWhereInput;
};
export type EventAttendeeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EventAttendeeEventIdEmployeeIdCompoundUniqueInput = {
    eventId: string;
    employeeId: string;
};
export type EventAttendeeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EventAttendeeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EventAttendeeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EventAttendeeCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput> | Prisma.EventAttendeeCreateWithoutEmployeeInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput | Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EventAttendeeCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
};
export type EventAttendeeUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput> | Prisma.EventAttendeeCreateWithoutEmployeeInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput | Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.EventAttendeeCreateManyEmployeeInputEnvelope;
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
};
export type EventAttendeeUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput> | Prisma.EventAttendeeCreateWithoutEmployeeInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput | Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EventAttendeeCreateManyEmployeeInputEnvelope;
    set?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    disconnect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    delete?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    update?: Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EventAttendeeUpdateManyWithWhereWithoutEmployeeInput | Prisma.EventAttendeeUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
};
export type EventAttendeeUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput> | Prisma.EventAttendeeCreateWithoutEmployeeInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput | Prisma.EventAttendeeCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.EventAttendeeCreateManyEmployeeInputEnvelope;
    set?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    disconnect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    delete?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    update?: Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.EventAttendeeUpdateManyWithWhereWithoutEmployeeInput | Prisma.EventAttendeeUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
};
export type EventAttendeeCreateNestedManyWithoutEventInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput> | Prisma.EventAttendeeCreateWithoutEventInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEventInput | Prisma.EventAttendeeCreateOrConnectWithoutEventInput[];
    createMany?: Prisma.EventAttendeeCreateManyEventInputEnvelope;
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
};
export type EventAttendeeUncheckedCreateNestedManyWithoutEventInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput> | Prisma.EventAttendeeCreateWithoutEventInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEventInput | Prisma.EventAttendeeCreateOrConnectWithoutEventInput[];
    createMany?: Prisma.EventAttendeeCreateManyEventInputEnvelope;
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
};
export type EventAttendeeUpdateManyWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput> | Prisma.EventAttendeeCreateWithoutEventInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEventInput | Prisma.EventAttendeeCreateOrConnectWithoutEventInput[];
    upsert?: Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEventInput | Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEventInput[];
    createMany?: Prisma.EventAttendeeCreateManyEventInputEnvelope;
    set?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    disconnect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    delete?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    update?: Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEventInput | Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEventInput[];
    updateMany?: Prisma.EventAttendeeUpdateManyWithWhereWithoutEventInput | Prisma.EventAttendeeUpdateManyWithWhereWithoutEventInput[];
    deleteMany?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
};
export type EventAttendeeUncheckedUpdateManyWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput> | Prisma.EventAttendeeCreateWithoutEventInput[] | Prisma.EventAttendeeUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.EventAttendeeCreateOrConnectWithoutEventInput | Prisma.EventAttendeeCreateOrConnectWithoutEventInput[];
    upsert?: Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEventInput | Prisma.EventAttendeeUpsertWithWhereUniqueWithoutEventInput[];
    createMany?: Prisma.EventAttendeeCreateManyEventInputEnvelope;
    set?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    disconnect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    delete?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    connect?: Prisma.EventAttendeeWhereUniqueInput | Prisma.EventAttendeeWhereUniqueInput[];
    update?: Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEventInput | Prisma.EventAttendeeUpdateWithWhereUniqueWithoutEventInput[];
    updateMany?: Prisma.EventAttendeeUpdateManyWithWhereWithoutEventInput | Prisma.EventAttendeeUpdateManyWithWhereWithoutEventInput[];
    deleteMany?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
};
export type EventAttendeeCreateWithoutEmployeeInput = {
    id?: string;
    createdAt?: Date | string;
    event: Prisma.EventCreateNestedOneWithoutAttendeesInput;
};
export type EventAttendeeUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    eventId: string;
    createdAt?: Date | string;
};
export type EventAttendeeCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput>;
};
export type EventAttendeeCreateManyEmployeeInputEnvelope = {
    data: Prisma.EventAttendeeCreateManyEmployeeInput | Prisma.EventAttendeeCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type EventAttendeeUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    update: Prisma.XOR<Prisma.EventAttendeeUpdateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedCreateWithoutEmployeeInput>;
};
export type EventAttendeeUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateWithoutEmployeeInput, Prisma.EventAttendeeUncheckedUpdateWithoutEmployeeInput>;
};
export type EventAttendeeUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.EventAttendeeScalarWhereInput;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateManyMutationInput, Prisma.EventAttendeeUncheckedUpdateManyWithoutEmployeeInput>;
};
export type EventAttendeeScalarWhereInput = {
    AND?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
    OR?: Prisma.EventAttendeeScalarWhereInput[];
    NOT?: Prisma.EventAttendeeScalarWhereInput | Prisma.EventAttendeeScalarWhereInput[];
    id?: Prisma.UuidFilter<"EventAttendee"> | string;
    eventId?: Prisma.UuidFilter<"EventAttendee"> | string;
    employeeId?: Prisma.UuidFilter<"EventAttendee"> | string;
    createdAt?: Prisma.DateTimeFilter<"EventAttendee"> | Date | string;
};
export type EventAttendeeCreateWithoutEventInput = {
    id?: string;
    createdAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutEventAttendancesInput;
};
export type EventAttendeeUncheckedCreateWithoutEventInput = {
    id?: string;
    employeeId: string;
    createdAt?: Date | string;
};
export type EventAttendeeCreateOrConnectWithoutEventInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput>;
};
export type EventAttendeeCreateManyEventInputEnvelope = {
    data: Prisma.EventAttendeeCreateManyEventInput | Prisma.EventAttendeeCreateManyEventInput[];
    skipDuplicates?: boolean;
};
export type EventAttendeeUpsertWithWhereUniqueWithoutEventInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    update: Prisma.XOR<Prisma.EventAttendeeUpdateWithoutEventInput, Prisma.EventAttendeeUncheckedUpdateWithoutEventInput>;
    create: Prisma.XOR<Prisma.EventAttendeeCreateWithoutEventInput, Prisma.EventAttendeeUncheckedCreateWithoutEventInput>;
};
export type EventAttendeeUpdateWithWhereUniqueWithoutEventInput = {
    where: Prisma.EventAttendeeWhereUniqueInput;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateWithoutEventInput, Prisma.EventAttendeeUncheckedUpdateWithoutEventInput>;
};
export type EventAttendeeUpdateManyWithWhereWithoutEventInput = {
    where: Prisma.EventAttendeeScalarWhereInput;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateManyMutationInput, Prisma.EventAttendeeUncheckedUpdateManyWithoutEventInput>;
};
export type EventAttendeeCreateManyEmployeeInput = {
    id?: string;
    eventId: string;
    createdAt?: Date | string;
};
export type EventAttendeeUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    event?: Prisma.EventUpdateOneRequiredWithoutAttendeesNestedInput;
};
export type EventAttendeeUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeCreateManyEventInput = {
    id?: string;
    employeeId: string;
    createdAt?: Date | string;
};
export type EventAttendeeUpdateWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutEventAttendancesNestedInput;
};
export type EventAttendeeUncheckedUpdateWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeUncheckedUpdateManyWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EventAttendeeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    eventId?: boolean;
    employeeId?: boolean;
    createdAt?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["eventAttendee"]>;
export type EventAttendeeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    eventId?: boolean;
    employeeId?: boolean;
    createdAt?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["eventAttendee"]>;
export type EventAttendeeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    eventId?: boolean;
    employeeId?: boolean;
    createdAt?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["eventAttendee"]>;
export type EventAttendeeSelectScalar = {
    id?: boolean;
    eventId?: boolean;
    employeeId?: boolean;
    createdAt?: boolean;
};
export type EventAttendeeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "eventId" | "employeeId" | "createdAt", ExtArgs["result"]["eventAttendee"]>;
export type EventAttendeeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type EventAttendeeIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type EventAttendeeIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
};
export type $EventAttendeePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EventAttendee";
    objects: {
        event: Prisma.$EventPayload<ExtArgs>;
        employee: Prisma.$EmployeePayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        eventId: string;
        employeeId: string;
        createdAt: Date;
    }, ExtArgs["result"]["eventAttendee"]>;
    composites: {};
};
export type EventAttendeeGetPayload<S extends boolean | null | undefined | EventAttendeeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload, S>;
export type EventAttendeeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EventAttendeeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EventAttendeeCountAggregateInputType | true;
};
export interface EventAttendeeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EventAttendee'];
        meta: {
            name: 'EventAttendee';
        };
    };
    findUnique<T extends EventAttendeeFindUniqueArgs>(args: Prisma.SelectSubset<T, EventAttendeeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EventAttendeeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EventAttendeeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EventAttendeeFindFirstArgs>(args?: Prisma.SelectSubset<T, EventAttendeeFindFirstArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EventAttendeeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EventAttendeeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EventAttendeeFindManyArgs>(args?: Prisma.SelectSubset<T, EventAttendeeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EventAttendeeCreateArgs>(args: Prisma.SelectSubset<T, EventAttendeeCreateArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EventAttendeeCreateManyArgs>(args?: Prisma.SelectSubset<T, EventAttendeeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EventAttendeeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EventAttendeeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EventAttendeeDeleteArgs>(args: Prisma.SelectSubset<T, EventAttendeeDeleteArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EventAttendeeUpdateArgs>(args: Prisma.SelectSubset<T, EventAttendeeUpdateArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EventAttendeeDeleteManyArgs>(args?: Prisma.SelectSubset<T, EventAttendeeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EventAttendeeUpdateManyArgs>(args: Prisma.SelectSubset<T, EventAttendeeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EventAttendeeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EventAttendeeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EventAttendeeUpsertArgs>(args: Prisma.SelectSubset<T, EventAttendeeUpsertArgs<ExtArgs>>): Prisma.Prisma__EventAttendeeClient<runtime.Types.Result.GetResult<Prisma.$EventAttendeePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EventAttendeeCountArgs>(args?: Prisma.Subset<T, EventAttendeeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EventAttendeeCountAggregateOutputType> : number>;
    aggregate<T extends EventAttendeeAggregateArgs>(args: Prisma.Subset<T, EventAttendeeAggregateArgs>): Prisma.PrismaPromise<GetEventAttendeeAggregateType<T>>;
    groupBy<T extends EventAttendeeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EventAttendeeGroupByArgs['orderBy'];
    } : {
        orderBy?: EventAttendeeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EventAttendeeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventAttendeeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EventAttendeeFieldRefs;
}
export interface Prisma__EventAttendeeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    event<T extends Prisma.EventDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EventDefaultArgs<ExtArgs>>): Prisma.Prisma__EventClient<runtime.Types.Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EventAttendeeFieldRefs {
    readonly id: Prisma.FieldRef<"EventAttendee", 'String'>;
    readonly eventId: Prisma.FieldRef<"EventAttendee", 'String'>;
    readonly employeeId: Prisma.FieldRef<"EventAttendee", 'String'>;
    readonly createdAt: Prisma.FieldRef<"EventAttendee", 'DateTime'>;
}
export type EventAttendeeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where: Prisma.EventAttendeeWhereUniqueInput;
};
export type EventAttendeeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where: Prisma.EventAttendeeWhereUniqueInput;
};
export type EventAttendeeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where?: Prisma.EventAttendeeWhereInput;
    orderBy?: Prisma.EventAttendeeOrderByWithRelationInput | Prisma.EventAttendeeOrderByWithRelationInput[];
    cursor?: Prisma.EventAttendeeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventAttendeeScalarFieldEnum | Prisma.EventAttendeeScalarFieldEnum[];
};
export type EventAttendeeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where?: Prisma.EventAttendeeWhereInput;
    orderBy?: Prisma.EventAttendeeOrderByWithRelationInput | Prisma.EventAttendeeOrderByWithRelationInput[];
    cursor?: Prisma.EventAttendeeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventAttendeeScalarFieldEnum | Prisma.EventAttendeeScalarFieldEnum[];
};
export type EventAttendeeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where?: Prisma.EventAttendeeWhereInput;
    orderBy?: Prisma.EventAttendeeOrderByWithRelationInput | Prisma.EventAttendeeOrderByWithRelationInput[];
    cursor?: Prisma.EventAttendeeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventAttendeeScalarFieldEnum | Prisma.EventAttendeeScalarFieldEnum[];
};
export type EventAttendeeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventAttendeeCreateInput, Prisma.EventAttendeeUncheckedCreateInput>;
};
export type EventAttendeeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EventAttendeeCreateManyInput | Prisma.EventAttendeeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EventAttendeeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    data: Prisma.EventAttendeeCreateManyInput | Prisma.EventAttendeeCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EventAttendeeIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EventAttendeeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateInput, Prisma.EventAttendeeUncheckedUpdateInput>;
    where: Prisma.EventAttendeeWhereUniqueInput;
};
export type EventAttendeeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EventAttendeeUpdateManyMutationInput, Prisma.EventAttendeeUncheckedUpdateManyInput>;
    where?: Prisma.EventAttendeeWhereInput;
    limit?: number;
};
export type EventAttendeeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventAttendeeUpdateManyMutationInput, Prisma.EventAttendeeUncheckedUpdateManyInput>;
    where?: Prisma.EventAttendeeWhereInput;
    limit?: number;
    include?: Prisma.EventAttendeeIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EventAttendeeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where: Prisma.EventAttendeeWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventAttendeeCreateInput, Prisma.EventAttendeeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EventAttendeeUpdateInput, Prisma.EventAttendeeUncheckedUpdateInput>;
};
export type EventAttendeeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
    where: Prisma.EventAttendeeWhereUniqueInput;
};
export type EventAttendeeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventAttendeeWhereInput;
    limit?: number;
};
export type EventAttendeeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventAttendeeSelect<ExtArgs> | null;
    omit?: Prisma.EventAttendeeOmit<ExtArgs> | null;
    include?: Prisma.EventAttendeeInclude<ExtArgs> | null;
};
