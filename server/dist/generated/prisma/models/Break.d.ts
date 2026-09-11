import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type BreakModel = runtime.Types.Result.DefaultSelection<Prisma.$BreakPayload>;
export type AggregateBreak = {
    _count: BreakCountAggregateOutputType | null;
    _avg: BreakAvgAggregateOutputType | null;
    _sum: BreakSumAggregateOutputType | null;
    _min: BreakMinAggregateOutputType | null;
    _max: BreakMaxAggregateOutputType | null;
};
export type BreakAvgAggregateOutputType = {
    durationMinutes: number | null;
};
export type BreakSumAggregateOutputType = {
    durationMinutes: number | null;
};
export type BreakMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceId: string | null;
    workSessionId: string | null;
    startedAt: Date | null;
    endedAt: Date | null;
    durationMinutes: number | null;
    breakType: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BreakMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceId: string | null;
    workSessionId: string | null;
    startedAt: Date | null;
    endedAt: Date | null;
    durationMinutes: number | null;
    breakType: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type BreakCountAggregateOutputType = {
    id: number;
    employeeId: number;
    attendanceId: number;
    workSessionId: number;
    startedAt: number;
    endedAt: number;
    durationMinutes: number;
    breakType: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type BreakAvgAggregateInputType = {
    durationMinutes?: true;
};
export type BreakSumAggregateInputType = {
    durationMinutes?: true;
};
export type BreakMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    workSessionId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    breakType?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BreakMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    workSessionId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    breakType?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type BreakCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceId?: true;
    workSessionId?: true;
    startedAt?: true;
    endedAt?: true;
    durationMinutes?: true;
    breakType?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type BreakAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BreakWhereInput;
    orderBy?: Prisma.BreakOrderByWithRelationInput | Prisma.BreakOrderByWithRelationInput[];
    cursor?: Prisma.BreakWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | BreakCountAggregateInputType;
    _avg?: BreakAvgAggregateInputType;
    _sum?: BreakSumAggregateInputType;
    _min?: BreakMinAggregateInputType;
    _max?: BreakMaxAggregateInputType;
};
export type GetBreakAggregateType<T extends BreakAggregateArgs> = {
    [P in keyof T & keyof AggregateBreak]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateBreak[P]> : Prisma.GetScalarType<T[P], AggregateBreak[P]>;
};
export type BreakGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BreakWhereInput;
    orderBy?: Prisma.BreakOrderByWithAggregationInput | Prisma.BreakOrderByWithAggregationInput[];
    by: Prisma.BreakScalarFieldEnum[] | Prisma.BreakScalarFieldEnum;
    having?: Prisma.BreakScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: BreakCountAggregateInputType | true;
    _avg?: BreakAvgAggregateInputType;
    _sum?: BreakSumAggregateInputType;
    _min?: BreakMinAggregateInputType;
    _max?: BreakMaxAggregateInputType;
};
export type BreakGroupByOutputType = {
    id: string;
    employeeId: string;
    attendanceId: string;
    workSessionId: string | null;
    startedAt: Date;
    endedAt: Date | null;
    durationMinutes: number | null;
    breakType: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: BreakCountAggregateOutputType | null;
    _avg: BreakAvgAggregateOutputType | null;
    _sum: BreakSumAggregateOutputType | null;
    _min: BreakMinAggregateOutputType | null;
    _max: BreakMaxAggregateOutputType | null;
};
export type GetBreakGroupByPayload<T extends BreakGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<BreakGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof BreakGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], BreakGroupByOutputType[P]> : Prisma.GetScalarType<T[P], BreakGroupByOutputType[P]>;
}>>;
export type BreakWhereInput = {
    AND?: Prisma.BreakWhereInput | Prisma.BreakWhereInput[];
    OR?: Prisma.BreakWhereInput[];
    NOT?: Prisma.BreakWhereInput | Prisma.BreakWhereInput[];
    id?: Prisma.UuidFilter<"Break"> | string;
    employeeId?: Prisma.UuidFilter<"Break"> | string;
    attendanceId?: Prisma.UuidFilter<"Break"> | string;
    workSessionId?: Prisma.UuidNullableFilter<"Break"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Break"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"Break"> | number | null;
    breakType?: Prisma.StringNullableFilter<"Break"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceScalarRelationFilter, Prisma.AttendanceWhereInput>;
    workSession?: Prisma.XOR<Prisma.WorkSessionNullableScalarRelationFilter, Prisma.WorkSessionWhereInput> | null;
};
export type BreakOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    workSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    breakType?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    attendance?: Prisma.AttendanceOrderByWithRelationInput;
    workSession?: Prisma.WorkSessionOrderByWithRelationInput;
};
export type BreakWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.BreakWhereInput | Prisma.BreakWhereInput[];
    OR?: Prisma.BreakWhereInput[];
    NOT?: Prisma.BreakWhereInput | Prisma.BreakWhereInput[];
    employeeId?: Prisma.UuidFilter<"Break"> | string;
    attendanceId?: Prisma.UuidFilter<"Break"> | string;
    workSessionId?: Prisma.UuidNullableFilter<"Break"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Break"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"Break"> | number | null;
    breakType?: Prisma.StringNullableFilter<"Break"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceScalarRelationFilter, Prisma.AttendanceWhereInput>;
    workSession?: Prisma.XOR<Prisma.WorkSessionNullableScalarRelationFilter, Prisma.WorkSessionWhereInput> | null;
}, "id">;
export type BreakOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    workSessionId?: Prisma.SortOrderInput | Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrderInput | Prisma.SortOrder;
    breakType?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.BreakCountOrderByAggregateInput;
    _avg?: Prisma.BreakAvgOrderByAggregateInput;
    _max?: Prisma.BreakMaxOrderByAggregateInput;
    _min?: Prisma.BreakMinOrderByAggregateInput;
    _sum?: Prisma.BreakSumOrderByAggregateInput;
};
export type BreakScalarWhereWithAggregatesInput = {
    AND?: Prisma.BreakScalarWhereWithAggregatesInput | Prisma.BreakScalarWhereWithAggregatesInput[];
    OR?: Prisma.BreakScalarWhereWithAggregatesInput[];
    NOT?: Prisma.BreakScalarWhereWithAggregatesInput | Prisma.BreakScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Break"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"Break"> | string;
    attendanceId?: Prisma.UuidWithAggregatesFilter<"Break"> | string;
    workSessionId?: Prisma.UuidNullableWithAggregatesFilter<"Break"> | string | null;
    startedAt?: Prisma.DateTimeWithAggregatesFilter<"Break"> | Date | string;
    endedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Break"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableWithAggregatesFilter<"Break"> | number | null;
    breakType?: Prisma.StringNullableWithAggregatesFilter<"Break"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Break"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Break"> | Date | string;
};
export type BreakCreateInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutBreaksInput;
    attendance: Prisma.AttendanceCreateNestedOneWithoutBreaksInput;
    workSession?: Prisma.WorkSessionCreateNestedOneWithoutBreaksInput;
};
export type BreakUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutBreaksNestedInput;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutBreaksNestedInput;
    workSession?: Prisma.WorkSessionUpdateOneWithoutBreaksNestedInput;
};
export type BreakUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakCreateManyInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakListRelationFilter = {
    every?: Prisma.BreakWhereInput;
    some?: Prisma.BreakWhereInput;
    none?: Prisma.BreakWhereInput;
};
export type BreakOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type BreakCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    workSessionId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    breakType?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BreakAvgOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
};
export type BreakMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    workSessionId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    breakType?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BreakMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    workSessionId?: Prisma.SortOrder;
    startedAt?: Prisma.SortOrder;
    endedAt?: Prisma.SortOrder;
    durationMinutes?: Prisma.SortOrder;
    breakType?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type BreakSumOrderByAggregateInput = {
    durationMinutes?: Prisma.SortOrder;
};
export type BreakCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput> | Prisma.BreakCreateWithoutEmployeeInput[] | Prisma.BreakUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutEmployeeInput | Prisma.BreakCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.BreakCreateManyEmployeeInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput> | Prisma.BreakCreateWithoutEmployeeInput[] | Prisma.BreakUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutEmployeeInput | Prisma.BreakCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.BreakCreateManyEmployeeInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput> | Prisma.BreakCreateWithoutEmployeeInput[] | Prisma.BreakUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutEmployeeInput | Prisma.BreakCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.BreakUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.BreakCreateManyEmployeeInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.BreakUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutEmployeeInput | Prisma.BreakUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput> | Prisma.BreakCreateWithoutEmployeeInput[] | Prisma.BreakUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutEmployeeInput | Prisma.BreakCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.BreakUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.BreakCreateManyEmployeeInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.BreakUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutEmployeeInput | Prisma.BreakUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput> | Prisma.BreakCreateWithoutAttendanceInput[] | Prisma.BreakUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutAttendanceInput | Prisma.BreakCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.BreakCreateManyAttendanceInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUncheckedCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput> | Prisma.BreakCreateWithoutAttendanceInput[] | Prisma.BreakUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutAttendanceInput | Prisma.BreakCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.BreakCreateManyAttendanceInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput> | Prisma.BreakCreateWithoutAttendanceInput[] | Prisma.BreakUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutAttendanceInput | Prisma.BreakCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.BreakUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.BreakCreateManyAttendanceInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.BreakUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutAttendanceInput | Prisma.BreakUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakUncheckedUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput> | Prisma.BreakCreateWithoutAttendanceInput[] | Prisma.BreakUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutAttendanceInput | Prisma.BreakCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.BreakUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.BreakCreateManyAttendanceInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.BreakUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutAttendanceInput | Prisma.BreakUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakCreateNestedManyWithoutWorkSessionInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput> | Prisma.BreakCreateWithoutWorkSessionInput[] | Prisma.BreakUncheckedCreateWithoutWorkSessionInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutWorkSessionInput | Prisma.BreakCreateOrConnectWithoutWorkSessionInput[];
    createMany?: Prisma.BreakCreateManyWorkSessionInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUncheckedCreateNestedManyWithoutWorkSessionInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput> | Prisma.BreakCreateWithoutWorkSessionInput[] | Prisma.BreakUncheckedCreateWithoutWorkSessionInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutWorkSessionInput | Prisma.BreakCreateOrConnectWithoutWorkSessionInput[];
    createMany?: Prisma.BreakCreateManyWorkSessionInputEnvelope;
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
};
export type BreakUpdateManyWithoutWorkSessionNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput> | Prisma.BreakCreateWithoutWorkSessionInput[] | Prisma.BreakUncheckedCreateWithoutWorkSessionInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutWorkSessionInput | Prisma.BreakCreateOrConnectWithoutWorkSessionInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutWorkSessionInput | Prisma.BreakUpsertWithWhereUniqueWithoutWorkSessionInput[];
    createMany?: Prisma.BreakCreateManyWorkSessionInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutWorkSessionInput | Prisma.BreakUpdateWithWhereUniqueWithoutWorkSessionInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutWorkSessionInput | Prisma.BreakUpdateManyWithWhereWithoutWorkSessionInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakUncheckedUpdateManyWithoutWorkSessionNestedInput = {
    create?: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput> | Prisma.BreakCreateWithoutWorkSessionInput[] | Prisma.BreakUncheckedCreateWithoutWorkSessionInput[];
    connectOrCreate?: Prisma.BreakCreateOrConnectWithoutWorkSessionInput | Prisma.BreakCreateOrConnectWithoutWorkSessionInput[];
    upsert?: Prisma.BreakUpsertWithWhereUniqueWithoutWorkSessionInput | Prisma.BreakUpsertWithWhereUniqueWithoutWorkSessionInput[];
    createMany?: Prisma.BreakCreateManyWorkSessionInputEnvelope;
    set?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    disconnect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    delete?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    connect?: Prisma.BreakWhereUniqueInput | Prisma.BreakWhereUniqueInput[];
    update?: Prisma.BreakUpdateWithWhereUniqueWithoutWorkSessionInput | Prisma.BreakUpdateWithWhereUniqueWithoutWorkSessionInput[];
    updateMany?: Prisma.BreakUpdateManyWithWhereWithoutWorkSessionInput | Prisma.BreakUpdateManyWithWhereWithoutWorkSessionInput[];
    deleteMany?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
};
export type BreakCreateWithoutEmployeeInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    attendance: Prisma.AttendanceCreateNestedOneWithoutBreaksInput;
    workSession?: Prisma.WorkSessionCreateNestedOneWithoutBreaksInput;
};
export type BreakUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    attendanceId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.BreakWhereUniqueInput;
    create: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput>;
};
export type BreakCreateManyEmployeeInputEnvelope = {
    data: Prisma.BreakCreateManyEmployeeInput | Prisma.BreakCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type BreakUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.BreakWhereUniqueInput;
    update: Prisma.XOR<Prisma.BreakUpdateWithoutEmployeeInput, Prisma.BreakUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.BreakCreateWithoutEmployeeInput, Prisma.BreakUncheckedCreateWithoutEmployeeInput>;
};
export type BreakUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.BreakWhereUniqueInput;
    data: Prisma.XOR<Prisma.BreakUpdateWithoutEmployeeInput, Prisma.BreakUncheckedUpdateWithoutEmployeeInput>;
};
export type BreakUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.BreakScalarWhereInput;
    data: Prisma.XOR<Prisma.BreakUpdateManyMutationInput, Prisma.BreakUncheckedUpdateManyWithoutEmployeeInput>;
};
export type BreakScalarWhereInput = {
    AND?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
    OR?: Prisma.BreakScalarWhereInput[];
    NOT?: Prisma.BreakScalarWhereInput | Prisma.BreakScalarWhereInput[];
    id?: Prisma.UuidFilter<"Break"> | string;
    employeeId?: Prisma.UuidFilter<"Break"> | string;
    attendanceId?: Prisma.UuidFilter<"Break"> | string;
    workSessionId?: Prisma.UuidNullableFilter<"Break"> | string | null;
    startedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    endedAt?: Prisma.DateTimeNullableFilter<"Break"> | Date | string | null;
    durationMinutes?: Prisma.IntNullableFilter<"Break"> | number | null;
    breakType?: Prisma.StringNullableFilter<"Break"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Break"> | Date | string;
};
export type BreakCreateWithoutAttendanceInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutBreaksInput;
    workSession?: Prisma.WorkSessionCreateNestedOneWithoutBreaksInput;
};
export type BreakUncheckedCreateWithoutAttendanceInput = {
    id?: string;
    employeeId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakCreateOrConnectWithoutAttendanceInput = {
    where: Prisma.BreakWhereUniqueInput;
    create: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput>;
};
export type BreakCreateManyAttendanceInputEnvelope = {
    data: Prisma.BreakCreateManyAttendanceInput | Prisma.BreakCreateManyAttendanceInput[];
    skipDuplicates?: boolean;
};
export type BreakUpsertWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.BreakWhereUniqueInput;
    update: Prisma.XOR<Prisma.BreakUpdateWithoutAttendanceInput, Prisma.BreakUncheckedUpdateWithoutAttendanceInput>;
    create: Prisma.XOR<Prisma.BreakCreateWithoutAttendanceInput, Prisma.BreakUncheckedCreateWithoutAttendanceInput>;
};
export type BreakUpdateWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.BreakWhereUniqueInput;
    data: Prisma.XOR<Prisma.BreakUpdateWithoutAttendanceInput, Prisma.BreakUncheckedUpdateWithoutAttendanceInput>;
};
export type BreakUpdateManyWithWhereWithoutAttendanceInput = {
    where: Prisma.BreakScalarWhereInput;
    data: Prisma.XOR<Prisma.BreakUpdateManyMutationInput, Prisma.BreakUncheckedUpdateManyWithoutAttendanceInput>;
};
export type BreakCreateWithoutWorkSessionInput = {
    id?: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutBreaksInput;
    attendance: Prisma.AttendanceCreateNestedOneWithoutBreaksInput;
};
export type BreakUncheckedCreateWithoutWorkSessionInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakCreateOrConnectWithoutWorkSessionInput = {
    where: Prisma.BreakWhereUniqueInput;
    create: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput>;
};
export type BreakCreateManyWorkSessionInputEnvelope = {
    data: Prisma.BreakCreateManyWorkSessionInput | Prisma.BreakCreateManyWorkSessionInput[];
    skipDuplicates?: boolean;
};
export type BreakUpsertWithWhereUniqueWithoutWorkSessionInput = {
    where: Prisma.BreakWhereUniqueInput;
    update: Prisma.XOR<Prisma.BreakUpdateWithoutWorkSessionInput, Prisma.BreakUncheckedUpdateWithoutWorkSessionInput>;
    create: Prisma.XOR<Prisma.BreakCreateWithoutWorkSessionInput, Prisma.BreakUncheckedCreateWithoutWorkSessionInput>;
};
export type BreakUpdateWithWhereUniqueWithoutWorkSessionInput = {
    where: Prisma.BreakWhereUniqueInput;
    data: Prisma.XOR<Prisma.BreakUpdateWithoutWorkSessionInput, Prisma.BreakUncheckedUpdateWithoutWorkSessionInput>;
};
export type BreakUpdateManyWithWhereWithoutWorkSessionInput = {
    where: Prisma.BreakScalarWhereInput;
    data: Prisma.XOR<Prisma.BreakUpdateManyMutationInput, Prisma.BreakUncheckedUpdateManyWithoutWorkSessionInput>;
};
export type BreakCreateManyEmployeeInput = {
    id?: string;
    attendanceId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutBreaksNestedInput;
    workSession?: Prisma.WorkSessionUpdateOneWithoutBreaksNestedInput;
};
export type BreakUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakCreateManyAttendanceInput = {
    id?: string;
    employeeId: string;
    workSessionId?: string | null;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutBreaksNestedInput;
    workSession?: Prisma.WorkSessionUpdateOneWithoutBreaksNestedInput;
};
export type BreakUncheckedUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakUncheckedUpdateManyWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    workSessionId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakCreateManyWorkSessionInput = {
    id?: string;
    employeeId: string;
    attendanceId: string;
    startedAt: Date | string;
    endedAt?: Date | string | null;
    durationMinutes?: number | null;
    breakType?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type BreakUpdateWithoutWorkSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutBreaksNestedInput;
    attendance?: Prisma.AttendanceUpdateOneRequiredWithoutBreaksNestedInput;
};
export type BreakUncheckedUpdateWithoutWorkSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakUncheckedUpdateManyWithoutWorkSessionInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceId?: Prisma.StringFieldUpdateOperationsInput | string;
    startedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    endedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    durationMinutes?: Prisma.NullableIntFieldUpdateOperationsInput | number | null;
    breakType?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type BreakSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    workSessionId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    breakType?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
}, ExtArgs["result"]["break"]>;
export type BreakSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    workSessionId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    breakType?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
}, ExtArgs["result"]["break"]>;
export type BreakSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    workSessionId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    breakType?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
}, ExtArgs["result"]["break"]>;
export type BreakSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    attendanceId?: boolean;
    workSessionId?: boolean;
    startedAt?: boolean;
    endedAt?: boolean;
    durationMinutes?: boolean;
    breakType?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type BreakOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "attendanceId" | "workSessionId" | "startedAt" | "endedAt" | "durationMinutes" | "breakType" | "createdAt" | "updatedAt", ExtArgs["result"]["break"]>;
export type BreakInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
};
export type BreakIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
};
export type BreakIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.AttendanceDefaultArgs<ExtArgs>;
    workSession?: boolean | Prisma.Break$workSessionArgs<ExtArgs>;
};
export type $BreakPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Break";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        attendance: Prisma.$AttendancePayload<ExtArgs>;
        workSession: Prisma.$WorkSessionPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        attendanceId: string;
        workSessionId: string | null;
        startedAt: Date;
        endedAt: Date | null;
        durationMinutes: number | null;
        breakType: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["break"]>;
    composites: {};
};
export type BreakGetPayload<S extends boolean | null | undefined | BreakDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$BreakPayload, S>;
export type BreakCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<BreakFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: BreakCountAggregateInputType | true;
};
export interface BreakDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Break'];
        meta: {
            name: 'Break';
        };
    };
    findUnique<T extends BreakFindUniqueArgs>(args: Prisma.SelectSubset<T, BreakFindUniqueArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends BreakFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, BreakFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends BreakFindFirstArgs>(args?: Prisma.SelectSubset<T, BreakFindFirstArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends BreakFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, BreakFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends BreakFindManyArgs>(args?: Prisma.SelectSubset<T, BreakFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends BreakCreateArgs>(args: Prisma.SelectSubset<T, BreakCreateArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends BreakCreateManyArgs>(args?: Prisma.SelectSubset<T, BreakCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends BreakCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, BreakCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends BreakDeleteArgs>(args: Prisma.SelectSubset<T, BreakDeleteArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends BreakUpdateArgs>(args: Prisma.SelectSubset<T, BreakUpdateArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends BreakDeleteManyArgs>(args?: Prisma.SelectSubset<T, BreakDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends BreakUpdateManyArgs>(args: Prisma.SelectSubset<T, BreakUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends BreakUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, BreakUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends BreakUpsertArgs>(args: Prisma.SelectSubset<T, BreakUpsertArgs<ExtArgs>>): Prisma.Prisma__BreakClient<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends BreakCountArgs>(args?: Prisma.Subset<T, BreakCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], BreakCountAggregateOutputType> : number>;
    aggregate<T extends BreakAggregateArgs>(args: Prisma.Subset<T, BreakAggregateArgs>): Prisma.PrismaPromise<GetBreakAggregateType<T>>;
    groupBy<T extends BreakGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: BreakGroupByArgs['orderBy'];
    } : {
        orderBy?: BreakGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, BreakGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetBreakGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: BreakFieldRefs;
}
export interface Prisma__BreakClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attendance<T extends Prisma.AttendanceDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AttendanceDefaultArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    workSession<T extends Prisma.Break$workSessionArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Break$workSessionArgs<ExtArgs>>): Prisma.Prisma__WorkSessionClient<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface BreakFieldRefs {
    readonly id: Prisma.FieldRef<"Break", 'String'>;
    readonly employeeId: Prisma.FieldRef<"Break", 'String'>;
    readonly attendanceId: Prisma.FieldRef<"Break", 'String'>;
    readonly workSessionId: Prisma.FieldRef<"Break", 'String'>;
    readonly startedAt: Prisma.FieldRef<"Break", 'DateTime'>;
    readonly endedAt: Prisma.FieldRef<"Break", 'DateTime'>;
    readonly durationMinutes: Prisma.FieldRef<"Break", 'Int'>;
    readonly breakType: Prisma.FieldRef<"Break", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Break", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Break", 'DateTime'>;
}
export type BreakFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    where: Prisma.BreakWhereUniqueInput;
};
export type BreakFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    where: Prisma.BreakWhereUniqueInput;
};
export type BreakFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BreakFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BreakFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type BreakCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BreakCreateInput, Prisma.BreakUncheckedCreateInput>;
};
export type BreakCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.BreakCreateManyInput | Prisma.BreakCreateManyInput[];
    skipDuplicates?: boolean;
};
export type BreakCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    data: Prisma.BreakCreateManyInput | Prisma.BreakCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.BreakIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type BreakUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BreakUpdateInput, Prisma.BreakUncheckedUpdateInput>;
    where: Prisma.BreakWhereUniqueInput;
};
export type BreakUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.BreakUpdateManyMutationInput, Prisma.BreakUncheckedUpdateManyInput>;
    where?: Prisma.BreakWhereInput;
    limit?: number;
};
export type BreakUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.BreakUpdateManyMutationInput, Prisma.BreakUncheckedUpdateManyInput>;
    where?: Prisma.BreakWhereInput;
    limit?: number;
    include?: Prisma.BreakIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type BreakUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    where: Prisma.BreakWhereUniqueInput;
    create: Prisma.XOR<Prisma.BreakCreateInput, Prisma.BreakUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.BreakUpdateInput, Prisma.BreakUncheckedUpdateInput>;
};
export type BreakDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
    where: Prisma.BreakWhereUniqueInput;
};
export type BreakDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BreakWhereInput;
    limit?: number;
};
export type Break$workSessionArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.WorkSessionSelect<ExtArgs> | null;
    omit?: Prisma.WorkSessionOmit<ExtArgs> | null;
    include?: Prisma.WorkSessionInclude<ExtArgs> | null;
    where?: Prisma.WorkSessionWhereInput;
};
export type BreakDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.BreakSelect<ExtArgs> | null;
    omit?: Prisma.BreakOmit<ExtArgs> | null;
    include?: Prisma.BreakInclude<ExtArgs> | null;
};
