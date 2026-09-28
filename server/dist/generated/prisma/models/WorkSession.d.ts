import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type WorkSessionModel = runtime.Types.Result.DefaultSelection<Prisma.$WorkSessionPayload>;
export type AggregateWorkSession = {
    _count: WorkSessionCountAggregateOutputType | null;
    _avg: WorkSessionAvgAggregateOutputType | null;
    _sum: WorkSessionSumAggregateOutputType | null;
    _min: WorkSessionMinAggregateOutputType | null;
    _max: WorkSessionMaxAggregateOutputType | null;
};
export type WorkSessionAvgAggregateOutputType = {
    durationMinutes: number | null;
};
export type WorkSessionSumAggregateOutputType = {
    durationMinutes: number | null;
};
export type WorkSessionMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceId: string | null;
    startedAt: Date | null;
    endedAt: Date | null;
    durationMinutes: number | null;
    source: $Enums.AttendanceSource | null;
    activeEmployeeId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type WorkSessionMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceId: string | null;
    startedAt: Date | null;
    endedAt: Date | null;
    durationMinutes: number | null;
    source: $Enums.AttendanceSource | null;
    activeEmployeeId: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type WorkSessionCountAggregateOutputType = {
    id: number;
    employeeId: number;
    attendanceId: number;
    startedAt: number;
    endedAt: number;
    durationMinutes: number;
    source: number;
    activeEmployeeId: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type WorkSessionAvgAggregateInputType = {
    durationMinutes?: true;
};
export type WorkSessionSumAggregateInputType = {
    durationMinutes?: true;
};
export type WorkSessionMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    source?: true;
    activeEmployeeId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type WorkSessionMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    source?: true;
    activeEmployeeId?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type WorkSessionCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    source?: true;
    activeEmployeeId?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type WorkSessionAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WorkSessionWhereInput;
    orderBy?: Prisma.WorkSessionOrderByWithRelationInput | Prisma.WorkSessionOrderByWithRelationInput[];
    cursor?: Prisma.WorkSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | WorkSessionCountAggregateInputType;
    _avg?: WorkSessionAvgAggregateInputType;
    _sum?: WorkSessionSumAggregateInputType;
    _min?: WorkSessionMinAggregateInputType;
    _max?: WorkSessionMaxAggregateInputType;
};
export type GetWorkSessionAggregateType<T extends WorkSessionAggregateArgs> = {
    [P in keyof T & keyof AggregateWorkSession]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateWorkSession[P]> : Prisma.GetScalarType<T[P], AggregateWorkSession[P]>;
};
export type WorkSessionGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WorkSessionWhereInput;
    orderBy?: Prisma.WorkSessionOrderByWithAggregationInput | Prisma.WorkSessionOrderByWithAggregationInput[];
    by: Prisma.WorkSessionScalarFieldEnum[] | Prisma.WorkSessionScalarFieldEnum;
    having?: Prisma.WorkSessionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: WorkSessionCountAggregateInputType | true;
    _avg?: WorkSessionAvgAggregateInputType;
    _sum?: WorkSessionSumAggregateInputType;
    _min?: WorkSessionMinAggregateInputType;
    _max?: WorkSessionMaxAggregateInputType;
};
export type WorkSessionGroupByOutputType = {
    id: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date;
    endedAt: Date | null;
    durationMinutes: number | null;
    source: $Enums.AttendanceSource;
    activeEmployeeId: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: WorkSessionCountAggregateOutputType | null;
    _avg: WorkSessionAvgAggregateOutputType | null;
    _sum: WorkSessionSumAggregateOutputType | null;
    _min: WorkSessionMinAggregateOutputType | null;
    _max: WorkSessionMaxAggregateOutputType | null;
};
export type GetWorkSessionGroupByPayload<T extends WorkSessionGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<WorkSessionGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof WorkSessionGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], WorkSessionGroupByOutputType[P]> : Prisma.GetScalarType<T[P], WorkSessionGroupByOutputType[P]>;
}>>;
export type WorkSessionWhereInput = {
    AND?: Prisma.WorkSessionWhereInput | Prisma.WorkSessionWhereInput[];
    OR?: Prisma.WorkSessionWhereInput[];
    NOT?: Prisma.WorkSessionWhereInput | Prisma.WorkSessionWhereInput[];
    id?: Prisma.UuidFilter<"WorkSession"> | string;
    employeeId?: Prisma.UuidFilter<"WorkSession"> | string;
    attendanceId?: Prisma.UuidFilter<"WorkSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"WorkSession"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"WorkSession"> | number | null;
    source?: Prisma.EnumAttendanceSourceFilter<"WorkSession"> | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.UuidNullableFilter<"WorkSession"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceScalarRelationFilter, Prisma.AttendanceWhereInput>;
    breaks?: Prisma.BreakListRelationFilter;
};
export type WorkSessionOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    source?: Prisma.SortOrder;
    activeEmployeeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    attendance?: Prisma.AttendanceOrderByWithRelationInput;
    breaks?: Prisma.BreakOrderByRelationAggregateInput;
};
export type WorkSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    activeEmployeeId?: string;
    AND?: Prisma.WorkSessionWhereInput | Prisma.WorkSessionWhereInput[];
    OR?: Prisma.WorkSessionWhereInput[];
    NOT?: Prisma.WorkSessionWhereInput | Prisma.WorkSessionWhereInput[];
    employeeId?: Prisma.UuidFilter<"WorkSession"> | string;
    attendanceId?: Prisma.UuidFilter<"WorkSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"WorkSession"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"WorkSession"> | number | null;
    source?: Prisma.EnumAttendanceSourceFilter<"WorkSession"> | $Enums.AttendanceSource;
    createdAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceScalarRelationFilter, Prisma.AttendanceWhereInput>;
    breaks?: Prisma.BreakListRelationFilter;
}, "id" | "activeEmployeeId">;
export type WorkSessionOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    source?: Prisma.SortOrder;
    activeEmployeeId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.WorkSessionCountOrderByAggregateInput;
    _avg?: Prisma.WorkSessionAvgOrderByAggregateInput;
    _max?: Prisma.WorkSessionMaxOrderByAggregateInput;
    _min?: Prisma.WorkSessionMinOrderByAggregateInput;
    _sum?: Prisma.WorkSessionSumOrderByAggregateInput;
};
export type WorkSessionScalarWhereWithAggregatesInput = {
    AND?: Prisma.WorkSessionScalarWhereWithAggregatesInput | Prisma.WorkSessionScalarWhereWithAggregatesInput[];
    OR?: Prisma.WorkSessionScalarWhereWithAggregatesInput[];
    NOT?: Prisma.WorkSessionScalarWhereWithAggregatesInput | Prisma.WorkSessionScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"WorkSession"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"WorkSession"> | string;
    attendanceId?: Prisma.UuidWithAggregatesFilter<"WorkSession"> | string;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"WorkSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"WorkSession"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableWithAggregatesFilter<"WorkSession"> | number | null;
    source?: Prisma.EnumAttendanceSourceWithAggregatesFilter<"WorkSession"> | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.UuidNullableWithAggregatesFilter<"WorkSession"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"WorkSession"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"WorkSession"> | Date | string;
};
export type WorkSessionCreateInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutWorkSessionsInput;
    attendance: Prisma.AttendanceCreateNestedOneWithoutWorkSessionsInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutWorkSessionsNestedInput;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutWorkSessionsNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionCreateManyInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type WorkSessionUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WorkSessionUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WorkSessionListRelationFilter = {
    every?: Prisma.WorkSessionWhereInput;
    some?: Prisma.WorkSessionWhereInput;
    none?: Prisma.WorkSessionWhereInput;
};
export type WorkSessionOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type WorkSessionCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    activeEmployeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type WorkSessionAvgOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
};
export type WorkSessionMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    activeEmployeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type WorkSessionMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    activeEmployeeId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type WorkSessionSumOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
};
export type WorkSessionNullableScalarRelationFilter = {
    is?: Prisma.WorkSessionWhereInput | null;
    isNot?: Prisma.WorkSessionWhereInput | null;
};
export type WorkSessionCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput> | Prisma.WorkSessionCreateWithoutEmployeeInput[] | Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput | Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.WorkSessionCreateManyEmployeeInputEnvelope;
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
};
export type WorkSessionUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput> | Prisma.WorkSessionCreateWithoutEmployeeInput[] | Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput | Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.WorkSessionCreateManyEmployeeInputEnvelope;
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
};
export type WorkSessionUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput> | Prisma.WorkSessionCreateWithoutEmployeeInput[] | Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput | Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.WorkSessionUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.WorkSessionUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.WorkSessionCreateManyEmployeeInputEnvelope;
    set?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    disconnect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    delete?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    update?: Prisma.WorkSessionUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.WorkSessionUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.WorkSessionUpdateManyWithWhereWithoutEmployeeInput | Prisma.WorkSessionUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
};
export type WorkSessionUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput> | Prisma.WorkSessionCreateWithoutEmployeeInput[] | Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput | Prisma.WorkSessionCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.WorkSessionUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.WorkSessionUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.WorkSessionCreateManyEmployeeInputEnvelope;
    set?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    disconnect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    delete?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    update?: Prisma.WorkSessionUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.WorkSessionUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.WorkSessionUpdateManyWithWhereWithoutEmployeeInput | Prisma.WorkSessionUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
};
export type WorkSessionCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput> | Prisma.WorkSessionCreateWithoutAttendanceInput[] | Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput | Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.WorkSessionCreateManyAttendanceInputEnvelope;
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
};
export type WorkSessionUncheckedCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput> | Prisma.WorkSessionCreateWithoutAttendanceInput[] | Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput | Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.WorkSessionCreateManyAttendanceInputEnvelope;
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
};
export type WorkSessionUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput> | Prisma.WorkSessionCreateWithoutAttendanceInput[] | Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput | Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.WorkSessionUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.WorkSessionUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.WorkSessionCreateManyAttendanceInputEnvelope;
    set?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    disconnect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    delete?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    update?: Prisma.WorkSessionUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.WorkSessionUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.WorkSessionUpdateManyWithWhereWithoutAttendanceInput | Prisma.WorkSessionUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
};
export type WorkSessionUncheckedUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput> | Prisma.WorkSessionCreateWithoutAttendanceInput[] | Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput | Prisma.WorkSessionCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.WorkSessionUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.WorkSessionUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.WorkSessionCreateManyAttendanceInputEnvelope;
    set?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    disconnect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    delete?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    connect?: Prisma.WorkSessionWhereUniqueInput | Prisma.WorkSessionWhereUniqueInput[];
    update?: Prisma.WorkSessionUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.WorkSessionUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.WorkSessionUpdateManyWithWhereWithoutAttendanceInput | Prisma.WorkSessionUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
};
export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type WorkSessionCreateNestedOneWithoutBreaksInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutBreaksInput, Prisma.WorkSessionUncheckedCreateWithoutBreaksInput>;
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutBreaksInput;
    connect?: Prisma.WorkSessionWhereUniqueInput;
};
export type WorkSessionUpdateOneWithoutBreaksNestedInput = {
    create?: Prisma.XOR<Prisma.WorkSessionCreateWithoutBreaksInput, Prisma.WorkSessionUncheckedCreateWithoutBreaksInput>;
    connectOrCreate?: Prisma.WorkSessionCreateOrConnectWithoutBreaksInput;
    upsert?: Prisma.WorkSessionUpsertWithoutBreaksInput;
    disconnect?: Prisma.WorkSessionWhereInput | boolean;
    delete?: Prisma.WorkSessionWhereInput | boolean;
    connect?: Prisma.WorkSessionWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.WorkSessionUpdateToOneWithWhereWithoutBreaksInput, Prisma.WorkSessionUpdateWithoutBreaksInput>, Prisma.WorkSessionUncheckedUpdateWithoutBreaksInput>;
};
export type WorkSessionCreateWithoutEmployeeInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attendance: Prisma.AttendanceCreateNestedOneWithoutWorkSessionsInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput>;
};
export type WorkSessionCreateManyEmployeeInputEnvelope = {
    data: Prisma.WorkSessionCreateManyEmployeeInput | Prisma.WorkSessionCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type WorkSessionUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    update: Prisma.XOR<Prisma.WorkSessionUpdateWithoutEmployeeInput, Prisma.WorkSessionUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutEmployeeInput, Prisma.WorkSessionUncheckedCreateWithoutEmployeeInput>;
};
export type WorkSessionUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    data: Prisma.XOR<Prisma.WorkSessionUpdateWithoutEmployeeInput, Prisma.WorkSessionUncheckedUpdateWithoutEmployeeInput>;
};
export type WorkSessionUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.WorkSessionScalarWhereInput;
    data: Prisma.XOR<Prisma.WorkSessionUpdateManyMutationInput, Prisma.WorkSessionUncheckedUpdateManyWithoutEmployeeInput>;
};
export type WorkSessionScalarWhereInput = {
    AND?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
    OR?: Prisma.WorkSessionScalarWhereInput[];
    NOT?: Prisma.WorkSessionScalarWhereInput | Prisma.WorkSessionScalarWhereInput[];
    id?: Prisma.UuidFilter<"WorkSession"> | string;
    employeeId?: Prisma.UuidFilter<"WorkSession"> | string;
    attendanceId?: Prisma.UuidFilter<"WorkSession"> | string;
    startedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"WorkSession"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"WorkSession"> | number | null;
    source?: Prisma.EnumAttendanceSourceFilter<"WorkSession"> | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.UuidNullableFilter<"WorkSession"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"WorkSession"> | Date | string;
};
export type WorkSessionCreateWithoutAttendanceInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutWorkSessionsInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionUncheckedCreateWithoutAttendanceInput = {
    id?: string;
    employeeId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutWorkSessionInput;
};
export type WorkSessionCreateOrConnectWithoutAttendanceInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput>;
};
export type WorkSessionCreateManyAttendanceInputEnvelope = {
    data: Prisma.WorkSessionCreateManyAttendanceInput | Prisma.WorkSessionCreateManyAttendanceInput[];
    skipDuplicates?: boolean;
};
export type WorkSessionUpsertWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    update: Prisma.XOR<Prisma.WorkSessionUpdateWithoutAttendanceInput, Prisma.WorkSessionUncheckedUpdateWithoutAttendanceInput>;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutAttendanceInput, Prisma.WorkSessionUncheckedCreateWithoutAttendanceInput>;
};
export type WorkSessionUpdateWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    data: Prisma.XOR<Prisma.WorkSessionUpdateWithoutAttendanceInput, Prisma.WorkSessionUncheckedUpdateWithoutAttendanceInput>;
};
export type WorkSessionUpdateManyWithWhereWithoutAttendanceInput = {
    where: Prisma.WorkSessionScalarWhereInput;
    data: Prisma.XOR<Prisma.WorkSessionUpdateManyMutationInput, Prisma.WorkSessionUncheckedUpdateManyWithoutAttendanceInput>;
};
export type WorkSessionCreateWithoutBreaksInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutWorkSessionsInput;
    attendance: Prisma.AttendanceCreateNestedOneWithoutWorkSessionsInput;
};
export type WorkSessionUncheckedCreateWithoutBreaksInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type WorkSessionCreateOrConnectWithoutBreaksInput = {
    where: Prisma.WorkSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutBreaksInput, Prisma.WorkSessionUncheckedCreateWithoutBreaksInput>;
};
export type WorkSessionUpsertWithoutBreaksInput = {
    update: Prisma.XOR<Prisma.WorkSessionUpdateWithoutBreaksInput, Prisma.WorkSessionUncheckedUpdateWithoutBreaksInput>;
    create: Prisma.XOR<Prisma.WorkSessionCreateWithoutBreaksInput, Prisma.WorkSessionUncheckedCreateWithoutBreaksInput>;
    where?: Prisma.WorkSessionWhereInput;
};
export type WorkSessionUpdateToOneWithWhereWithoutBreaksInput = {
    where?: Prisma.WorkSessionWhereInput;
    data: Prisma.XOR<Prisma.WorkSessionUpdateWithoutBreaksInput, Prisma.WorkSessionUncheckedUpdateWithoutBreaksInput>;
};
export type WorkSessionUpdateWithoutBreaksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutWorkSessionsNestedInput;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutWorkSessionsNestedInput;
};
export type WorkSessionUncheckedUpdateWithoutBreaksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WorkSessionCreateManyEmployeeInput = {
    id?: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type WorkSessionUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutWorkSessionsNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WorkSessionCreateManyAttendanceInput = {
    id?: string;
    employeeId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    source?: $Enums.AttendanceSource;
    activeEmployeeId?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type WorkSessionUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutWorkSessionsNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionUncheckedUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutWorkSessionNestedInput;
};
export type WorkSessionUncheckedUpdateManyWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    source?: Prisma.EnumAttendanceSourceFieldUpdateOperationsInput | $Enums.AttendanceSource;
    activeEmployeeId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type WorkSessionCountOutputType = {
    breaks: number;
};
export type WorkSessionCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    breaks?: boolean | WorkSessionCountOutputTypeCountBreaksArgs;
};
export type WorkSessionCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionCountOutputTypeSelect<ExtArgs> | null;
};
export type WorkSessionCountOutputTypeCountBreaksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BreakWhereInput;
};
export type WorkSessionSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    source?: boolean;
    activeEmployeeId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    breaks?: boolean | Prisma.WorkSession$breaksArgs<ExtArgs>;
    _count?: boolean | Prisma.WorkSessionCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["workSession"]>;
export type WorkSessionSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    source?: boolean;
    activeEmployeeId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["workSession"]>;
export type WorkSessionSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    source?: boolean;
    activeEmployeeId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["workSession"]>;
export type WorkSessionSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    source?: boolean;
    activeEmployeeId?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type WorkSessionOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "attendanceId" | "startedAt" | "endedAt" | "durationMinutes" | "source" | "activeEmployeeId" | "createdAt" | "updatedAt", ExtArgs["result"]["workSession"]>;
export type WorkSessionInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    breaks?: boolean | Prisma.WorkSession$breaksArgs<ExtArgs>;
    _count?: boolean | Prisma.WorkSessionCountOutputTypeDefaultArgs<ExtArgs>;
};
export type WorkSessionIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
};
export type WorkSessionIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
};
export type $WorkSessionPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "WorkSession";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        attendance: Prisma.$AttendancePayload<ExtArgs>;
        breaks: Prisma.$BreakPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        attendanceId: string;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        source: $Enums.AttendanceSource;
        activeEmployeeId: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["workSession"]>;
    composites: {};
};
export type WorkSessionGetPayload<S extends boolean | null | undefined | WorkSessionDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload, S>;
export type WorkSessionCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<WorkSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: WorkSessionCountAggregateInputType | true;
};
export interface WorkSessionDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['WorkSession'];
        meta: {
            name: 'WorkSession';
        };
    };
    findUnique<T extends WorkSessionFindUniqueArgs>(args: Prisma.SelectSubset<T, WorkSessionFindUniqueArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends WorkSessionFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, WorkSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends WorkSessionFindFirstArgs>(args?: Prisma.SelectSubset<T, WorkSessionFindFirstArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends WorkSessionFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, WorkSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends WorkSessionFindManyArgs>(args?: Prisma.SelectSubset<T, WorkSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends WorkSessionCreateArgs>(args: Prisma.SelectSubset<T, WorkSessionCreateArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends WorkSessionCreateManyArgs>(args?: Prisma.SelectSubset<T, WorkSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends WorkSessionCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, WorkSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends WorkSessionDeleteArgs>(args: Prisma.SelectSubset<T, WorkSessionDeleteArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends WorkSessionUpdateArgs>(args: Prisma.SelectSubset<T, WorkSessionUpdateArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends WorkSessionDeleteManyArgs>(args?: Prisma.SelectSubset<T, WorkSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends WorkSessionUpdateManyArgs>(args: Prisma.SelectSubset<T, WorkSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends WorkSessionUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, WorkSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends WorkSessionUpsertArgs>(args: Prisma.SelectSubset<T, WorkSessionUpsertArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends WorkSessionCountArgs>(args?: Prisma.Subset<T, WorkSessionCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], WorkSessionCountAggregateOutputType> : number>;
    aggregate<T extends WorkSessionAggregateArgs>(args: Prisma.Subset<T, WorkSessionAggregateArgs>): Prisma.PrismaPromise<GetWorkSessionAggregateType<T>>;
    groupBy<T extends WorkSessionGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: WorkSessionGroupByArgs['orderBy'];
    } : {
        orderBy?: WorkSessionGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, WorkSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetWorkSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: WorkSessionFieldRefs;
}
export interface Prisma__WorkSessionClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attendance<T extends Prisma.AttendanceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttendanceDefaultArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    breaks<T extends Prisma.WorkSession$breaksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.WorkSession$breaksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface WorkSessionFieldRefs {
    readonly id: Prisma.FieldRef<"WorkSession", 'String'>;
    readonly employeeId: Prisma.FieldRef<"WorkSession", 'String'>;
    readonly attendanceId: Prisma.FieldRef<"WorkSession", 'String'>;
    readonly startedAt: Prisma.FieldRef<"WorkSession", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"WorkSession", 'DateTime'>;
    readonly durationMinutes: Prisma.FieldRef<"WorkSession", 'Int'>;
    readonly source: Prisma.FieldRef<"WorkSession", 'AttendanceSource'>;
    readonly activeEmployeeId: Prisma.FieldRef<"WorkSession", 'String'>;
    readonly createdAt: Prisma.FieldRef<"WorkSession", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"WorkSession", 'DateTime'>;
}
export type WorkSessionFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where: Prisma.WorkSessionWhereUniqueInput;
};
export type WorkSessionFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where: Prisma.WorkSessionWhereUniqueInput;
};
export type WorkSessionFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where?: Prisma.WorkSessionWhereInput;
    orderBy?: Prisma.WorkSessionOrderByWithRelationInput | Prisma.WorkSessionOrderByWithRelationInput[];
    cursor?: Prisma.WorkSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WorkSessionScalarFieldEnum | Prisma.WorkSessionScalarFieldEnum[];
};
export type WorkSessionFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where?: Prisma.WorkSessionWhereInput;
    orderBy?: Prisma.WorkSessionOrderByWithRelationInput | Prisma.WorkSessionOrderByWithRelationInput[];
    cursor?: Prisma.WorkSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WorkSessionScalarFieldEnum | Prisma.WorkSessionScalarFieldEnum[];
};
export type WorkSessionFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where?: Prisma.WorkSessionWhereInput;
    orderBy?: Prisma.WorkSessionOrderByWithRelationInput | Prisma.WorkSessionOrderByWithRelationInput[];
    cursor?: Prisma.WorkSessionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.WorkSessionScalarFieldEnum | Prisma.WorkSessionScalarFieldEnum[];
};
export type WorkSessionCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WorkSessionCreateInput, Prisma.WorkSessionUncheckedCreateInput>;
};
export type WorkSessionCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.WorkSessionCreateManyInput | Prisma.WorkSessionCreateManyInput[];
    skipDuplicates?: boolean;
};
export type WorkSessionCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    data: Prisma.WorkSessionCreateManyInput | Prisma.WorkSessionCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.WorkSessionIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type WorkSessionUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WorkSessionUpdateInput, Prisma.WorkSessionUncheckedUpdateInput>;
    where: Prisma.WorkSessionWhereUniqueInput;
};
export type WorkSessionUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.WorkSessionUpdateManyMutationInput, Prisma.WorkSessionUncheckedUpdateManyInput>;
    where?: Prisma.WorkSessionWhereInput;
    limit?: number;
};
export type WorkSessionUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.WorkSessionUpdateManyMutationInput, Prisma.WorkSessionUncheckedUpdateManyInput>;
    where?: Prisma.WorkSessionWhereInput;
    limit?: number;
    include?: Prisma.WorkSessionIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type WorkSessionUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where: Prisma.WorkSessionWhereUniqueInput;
    create: Prisma.XOR<Prisma.WorkSessionCreateInput, Prisma.WorkSessionUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.WorkSessionUpdateInput, Prisma.WorkSessionUncheckedUpdateInput>;
};
export type WorkSessionDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where: Prisma.WorkSessionWhereUniqueInput;
};
export type WorkSessionDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WorkSessionWhereInput;
    limit?: number;
};
export type WorkSession$breaksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    where?: Prisma.BreakWhereInput;
    orderBy?: Prisma.BreakOrderByWithRelationInput | Prisma.BreakOrderByWithRelationInput[];
    cursor?: Prisma.BreakWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.BreakScalarFieldEnum | Prisma.BreakScalarFieldEnum[];
};
export type WorkSessionDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
};
