import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type AttendanceModel = runtime.Types.Result.DefaultSelection<Prisma.$AttendancePayload>;
export type AggregateAttendance = {
    _count: AttendanceCountAggregateOutputType | null;
    _avg: AttendanceAvgAggregateOutputType | null;
    _sum: AttendanceSumAggregateOutputType | null;
    _min: AttendanceMinAggregateOutputType | null;
    _max: AttendanceMaxAggregateOutputType | null;
};
export type AttendanceAvgAggregateOutputType = {
    lateMinutes: number | null;
    totalWorkMinutes: number | null;
    totalBreakMinutes: number | null;
};
export type AttendanceSumAggregateOutputType = {
    lateMinutes: number | null;
    totalWorkMinutes: number | null;
    totalBreakMinutes: number | null;
};
export type AttendanceMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceDate: Date | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    status: string | null;
    lateMinutes: number | null;
    totalWorkMinutes: number | null;
    totalBreakMinutes: number | null;
    source: string | null;
    correctionReason: string | null;
    correctedBy: string | null;
    correctedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AttendanceMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    attendanceDate: Date | null;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    status: string | null;
    lateMinutes: number | null;
    totalWorkMinutes: number | null;
    totalBreakMinutes: number | null;
    source: string | null;
    correctionReason: string | null;
    correctedBy: string | null;
    correctedAt: Date | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AttendanceCountAggregateOutputType = {
    id: number;
    employeeId: number;
    attendanceDate: number;
    checkInAt: number;
    checkOutAt: number;
    status: number;
    lateMinutes: number;
    totalWorkMinutes: number;
    totalBreakMinutes: number;
    source: number;
    correctionReason: number;
    correctedBy: number;
    correctedAt: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AttendanceAvgAggregateInputType = {
    lateMinutes?: true;
    totalWorkMinutes?: true;
    totalBreakMinutes?: true;
};
export type AttendanceSumAggregateInputType = {
    lateMinutes?: true;
    totalWorkMinutes?: true;
    totalBreakMinutes?: true;
};
export type AttendanceMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceDate?: true;
    checkInAt?: true;
    checkOutAt?: true;
    status?: true;
    lateMinutes?: true;
    totalWorkMinutes?: true;
    totalBreakMinutes?: true;
    source?: true;
    correctionReason?: true;
    correctedBy?: true;
    correctedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AttendanceMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceDate?: true;
    checkInAt?: true;
    checkOutAt?: true;
    status?: true;
    lateMinutes?: true;
    totalWorkMinutes?: true;
    totalBreakMinutes?: true;
    source?: true;
    correctionReason?: true;
    correctedBy?: true;
    correctedAt?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AttendanceCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    attendanceDate?: true;
    checkInAt?: true;
    checkOutAt?: true;
    status?: true;
    lateMinutes?: true;
    totalWorkMinutes?: true;
    totalBreakMinutes?: true;
    source?: true;
    correctionReason?: true;
    correctedBy?: true;
    correctedAt?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AttendanceAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithRelationInput | Prisma.AttendanceOrderByWithRelationInput[];
    cursor?: Prisma.AttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | AttendanceCountAggregateInputType;
    _avg?: AttendanceAvgAggregateInputType;
    _sum?: AttendanceSumAggregateInputType;
    _min?: AttendanceMinAggregateInputType;
    _max?: AttendanceMaxAggregateInputType;
};
export type GetAttendanceAggregateType<T extends AttendanceAggregateArgs> = {
    [P in keyof T & keyof AggregateAttendance]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAttendance[P]> : Prisma.GetScalarType<T[P], AggregateAttendance[P]>;
};
export type AttendanceGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithAggregationInput | Prisma.AttendanceOrderByWithAggregationInput[];
    by: Prisma.AttendanceScalarFieldEnum[] | Prisma.AttendanceScalarFieldEnum;
    having?: Prisma.AttendanceScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AttendanceCountAggregateInputType | true;
    _avg?: AttendanceAvgAggregateInputType;
    _sum?: AttendanceSumAggregateInputType;
    _min?: AttendanceMinAggregateInputType;
    _max?: AttendanceMaxAggregateInputType;
};
export type AttendanceGroupByOutputType = {
    id: string;
    employeeId: string;
    attendanceDate: Date;
    checkInAt: Date | null;
    checkOutAt: Date | null;
    status: string;
    lateMinutes: number;
    totalWorkMinutes: number;
    totalBreakMinutes: number;
    source: string;
    correctionReason: string | null;
    correctedBy: string | null;
    correctedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    _count: AttendanceCountAggregateOutputType | null;
    _avg: AttendanceAvgAggregateOutputType | null;
    _sum: AttendanceSumAggregateOutputType | null;
    _min: AttendanceMinAggregateOutputType | null;
    _max: AttendanceMaxAggregateOutputType | null;
};
export type GetAttendanceGroupByPayload<T extends AttendanceGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AttendanceGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AttendanceGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AttendanceGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AttendanceGroupByOutputType[P]>;
}>>;
export type AttendanceWhereInput = {
    AND?: Prisma.AttendanceWhereInput | Prisma.AttendanceWhereInput[];
    OR?: Prisma.AttendanceWhereInput[];
    NOT?: Prisma.AttendanceWhereInput | Prisma.AttendanceWhereInput[];
    id?: Prisma.UuidFilter<"Attendance"> | string;
    employeeId?: Prisma.UuidFilter<"Attendance"> | string;
    attendanceDate?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    checkInAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    status?: Prisma.StringFilter<"Attendance"> | string;
    lateMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalWorkMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalBreakMinutes?: Prisma.IntFilter<"Attendance"> | number;
    source?: Prisma.StringFilter<"Attendance"> | string;
    correctionReason?: Prisma.StringNullableFilter<"Attendance"> | string | null;
    correctedBy?: Prisma.UuidNullableFilter<"Attendance"> | string | null;
    correctedAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    correctedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    workSessions?: Prisma.WorkSessionListRelationFilter;
    breaks?: Prisma.BreakListRelationFilter;
};
export type AttendanceOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceDate?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    correctionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    correctedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    correctedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    correctedByUser?: Prisma.UserOrderByWithRelationInput;
    workSessions?: Prisma.WorkSessionOrderByRelationAggregateInput;
    breaks?: Prisma.BreakOrderByRelationAggregateInput;
};
export type AttendanceWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    employeeId_attendanceDate?: Prisma.AttendanceEmployeeIdAttendanceDateCompoundUniqueInput;
    AND?: Prisma.AttendanceWhereInput | Prisma.AttendanceWhereInput[];
    OR?: Prisma.AttendanceWhereInput[];
    NOT?: Prisma.AttendanceWhereInput | Prisma.AttendanceWhereInput[];
    employeeId?: Prisma.UuidFilter<"Attendance"> | string;
    attendanceDate?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    checkInAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    status?: Prisma.StringFilter<"Attendance"> | string;
    lateMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalWorkMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalBreakMinutes?: Prisma.IntFilter<"Attendance"> | number;
    source?: Prisma.StringFilter<"Attendance"> | string;
    correctionReason?: Prisma.StringNullableFilter<"Attendance"> | string | null;
    correctedBy?: Prisma.UuidNullableFilter<"Attendance"> | string | null;
    correctedAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    correctedByUser?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
    workSessions?: Prisma.WorkSessionListRelationFilter;
    breaks?: Prisma.BreakListRelationFilter;
}, "id" | "employeeId_attendanceDate">;
export type AttendanceOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceDate?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    correctionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    correctedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    correctedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AttendanceCountOrderByAggregateInput;
    _avg?: Prisma.AttendanceAvgOrderByAggregateInput;
    _max?: Prisma.AttendanceMaxOrderByAggregateInput;
    _min?: Prisma.AttendanceMinOrderByAggregateInput;
    _sum?: Prisma.AttendanceSumOrderByAggregateInput;
};
export type AttendanceScalarWhereWithAggregatesInput = {
    AND?: Prisma.AttendanceScalarWhereWithAggregatesInput | Prisma.AttendanceScalarWhereWithAggregatesInput[];
    OR?: Prisma.AttendanceScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AttendanceScalarWhereWithAggregatesInput | Prisma.AttendanceScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Attendance"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"Attendance"> | string;
    attendanceDate?: Prisma.DateTimeWithAggregatesFilter<"Attendance"> | Date | string;
    checkInAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Attendance"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Attendance"> | Date | string | null;
    status?: Prisma.StringWithAggregatesFilter<"Attendance"> | string;
    lateMinutes?: Prisma.IntWithAggregatesFilter<"Attendance"> | number;
    totalWorkMinutes?: Prisma.IntWithAggregatesFilter<"Attendance"> | number;
    totalBreakMinutes?: Prisma.IntWithAggregatesFilter<"Attendance"> | number;
    source?: Prisma.StringWithAggregatesFilter<"Attendance"> | string;
    correctionReason?: Prisma.StringNullableWithAggregatesFilter<"Attendance"> | string | null;
    correctedBy?: Prisma.UuidNullableWithAggregatesFilter<"Attendance"> | string | null;
    correctedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Attendance"> | Date | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Attendance"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Attendance"> | Date | string;
};
export type AttendanceCreateInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAttendancesInput;
    correctedByUser?: Prisma.UserCreateNestedOneWithoutCorrectedAttendancesInput;
    workSessions?: Prisma.WorkSessionCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    workSessions?: Prisma.WorkSessionUncheckedCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAttendancesNestedInput;
    correctedByUser?: Prisma.UserUpdateOneWithoutCorrectedAttendancesNestedInput;
    workSessions?: Prisma.WorkSessionUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workSessions?: Prisma.WorkSessionUncheckedUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceCreateManyInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AttendanceUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttendanceUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttendanceListRelationFilter = {
    every?: Prisma.AttendanceWhereInput;
    some?: Prisma.AttendanceWhereInput;
    none?: Prisma.AttendanceWhereInput;
};
export type AttendanceOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AttendanceEmployeeIdAttendanceDateCompoundUniqueInput = {
    employeeId: string;
    attendanceDate: Date | string;
};
export type AttendanceCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceDate?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    correctionReason?: Prisma.SortOrder;
    correctedBy?: Prisma.SortOrder;
    correctedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AttendanceAvgOrderByAggregateInput = {
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
};
export type AttendanceMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceDate?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    correctionReason?: Prisma.SortOrder;
    correctedBy?: Prisma.SortOrder;
    correctedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AttendanceMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    attendanceDate?: Prisma.SortOrder;
    checkInAt?: Prisma.SortOrder;
    checkOutAt?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    correctionReason?: Prisma.SortOrder;
    correctedBy?: Prisma.SortOrder;
    correctedAt?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AttendanceSumOrderByAggregateInput = {
    lateMinutes?: Prisma.SortOrder;
    totalWorkMinutes?: Prisma.SortOrder;
    totalBreakMinutes?: Prisma.SortOrder;
};
export type AttendanceScalarRelationFilter = {
    is?: Prisma.AttendanceWhereInput;
    isNot?: Prisma.AttendanceWhereInput;
};
export type AttendanceCreateNestedManyWithoutCorrectedByUserInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput> | Prisma.AttendanceCreateWithoutCorrectedByUserInput[] | Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput | Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput[];
    createMany?: Prisma.AttendanceCreateManyCorrectedByUserInputEnvelope;
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
};
export type AttendanceUncheckedCreateNestedManyWithoutCorrectedByUserInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput> | Prisma.AttendanceCreateWithoutCorrectedByUserInput[] | Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput | Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput[];
    createMany?: Prisma.AttendanceCreateManyCorrectedByUserInputEnvelope;
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
};
export type AttendanceUpdateManyWithoutCorrectedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput> | Prisma.AttendanceCreateWithoutCorrectedByUserInput[] | Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput | Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput[];
    upsert?: Prisma.AttendanceUpsertWithWhereUniqueWithoutCorrectedByUserInput | Prisma.AttendanceUpsertWithWhereUniqueWithoutCorrectedByUserInput[];
    createMany?: Prisma.AttendanceCreateManyCorrectedByUserInputEnvelope;
    set?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    disconnect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    delete?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    update?: Prisma.AttendanceUpdateWithWhereUniqueWithoutCorrectedByUserInput | Prisma.AttendanceUpdateWithWhereUniqueWithoutCorrectedByUserInput[];
    updateMany?: Prisma.AttendanceUpdateManyWithWhereWithoutCorrectedByUserInput | Prisma.AttendanceUpdateManyWithWhereWithoutCorrectedByUserInput[];
    deleteMany?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
};
export type AttendanceUncheckedUpdateManyWithoutCorrectedByUserNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput> | Prisma.AttendanceCreateWithoutCorrectedByUserInput[] | Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput | Prisma.AttendanceCreateOrConnectWithoutCorrectedByUserInput[];
    upsert?: Prisma.AttendanceUpsertWithWhereUniqueWithoutCorrectedByUserInput | Prisma.AttendanceUpsertWithWhereUniqueWithoutCorrectedByUserInput[];
    createMany?: Prisma.AttendanceCreateManyCorrectedByUserInputEnvelope;
    set?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    disconnect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    delete?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    update?: Prisma.AttendanceUpdateWithWhereUniqueWithoutCorrectedByUserInput | Prisma.AttendanceUpdateWithWhereUniqueWithoutCorrectedByUserInput[];
    updateMany?: Prisma.AttendanceUpdateManyWithWhereWithoutCorrectedByUserInput | Prisma.AttendanceUpdateManyWithWhereWithoutCorrectedByUserInput[];
    deleteMany?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
};
export type AttendanceCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput> | Prisma.AttendanceCreateWithoutEmployeeInput[] | Prisma.AttendanceUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutEmployeeInput | Prisma.AttendanceCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.AttendanceCreateManyEmployeeInputEnvelope;
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
};
export type AttendanceUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput> | Prisma.AttendanceCreateWithoutEmployeeInput[] | Prisma.AttendanceUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutEmployeeInput | Prisma.AttendanceCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.AttendanceCreateManyEmployeeInputEnvelope;
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
};
export type AttendanceUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput> | Prisma.AttendanceCreateWithoutEmployeeInput[] | Prisma.AttendanceUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutEmployeeInput | Prisma.AttendanceCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.AttendanceUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.AttendanceUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.AttendanceCreateManyEmployeeInputEnvelope;
    set?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    disconnect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    delete?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    update?: Prisma.AttendanceUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.AttendanceUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.AttendanceUpdateManyWithWhereWithoutEmployeeInput | Prisma.AttendanceUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
};
export type AttendanceUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput> | Prisma.AttendanceCreateWithoutEmployeeInput[] | Prisma.AttendanceUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutEmployeeInput | Prisma.AttendanceCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.AttendanceUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.AttendanceUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.AttendanceCreateManyEmployeeInputEnvelope;
    set?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    disconnect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    delete?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    connect?: Prisma.AttendanceWhereUniqueInput | Prisma.AttendanceWhereUniqueInput[];
    update?: Prisma.AttendanceUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.AttendanceUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.AttendanceUpdateManyWithWhereWithoutEmployeeInput | Prisma.AttendanceUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
};
export type AttendanceCreateNestedOneWithoutWorkSessionsInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedCreateWithoutWorkSessionsInput>;
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutWorkSessionsInput;
    connect?: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceUpdateOneRequiredWithoutWorkSessionsNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedCreateWithoutWorkSessionsInput>;
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutWorkSessionsInput;
    upsert?: Prisma.AttendanceUpsertWithoutWorkSessionsInput;
    connect?: Prisma.AttendanceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttendanceUpdateToOneWithWhereWithoutWorkSessionsInput, Prisma.AttendanceUpdateWithoutWorkSessionsInput>, Prisma.AttendanceUncheckedUpdateWithoutWorkSessionsInput>;
};
export type AttendanceCreateNestedOneWithoutBreaksInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutBreaksInput, Prisma.AttendanceUncheckedCreateWithoutBreaksInput>;
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutBreaksInput;
    connect?: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceUpdateOneRequiredWithoutBreaksNestedInput = {
    create?: Prisma.XOR<Prisma.AttendanceCreateWithoutBreaksInput, Prisma.AttendanceUncheckedCreateWithoutBreaksInput>;
    connectOrCreate?: Prisma.AttendanceCreateOrConnectWithoutBreaksInput;
    upsert?: Prisma.AttendanceUpsertWithoutBreaksInput;
    connect?: Prisma.AttendanceWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AttendanceUpdateToOneWithWhereWithoutBreaksInput, Prisma.AttendanceUpdateWithoutBreaksInput>, Prisma.AttendanceUncheckedUpdateWithoutBreaksInput>;
};
export type AttendanceCreateWithoutCorrectedByUserInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAttendancesInput;
    workSessions?: Prisma.WorkSessionCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUncheckedCreateWithoutCorrectedByUserInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    workSessions?: Prisma.WorkSessionUncheckedCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceCreateOrConnectWithoutCorrectedByUserInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput>;
};
export type AttendanceCreateManyCorrectedByUserInputEnvelope = {
    data: Prisma.AttendanceCreateManyCorrectedByUserInput | Prisma.AttendanceCreateManyCorrectedByUserInput[];
    skipDuplicates?: boolean;
};
export type AttendanceUpsertWithWhereUniqueWithoutCorrectedByUserInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttendanceUpdateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedUpdateWithoutCorrectedByUserInput>;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedCreateWithoutCorrectedByUserInput>;
};
export type AttendanceUpdateWithWhereUniqueWithoutCorrectedByUserInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateWithoutCorrectedByUserInput, Prisma.AttendanceUncheckedUpdateWithoutCorrectedByUserInput>;
};
export type AttendanceUpdateManyWithWhereWithoutCorrectedByUserInput = {
    where: Prisma.AttendanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateManyMutationInput, Prisma.AttendanceUncheckedUpdateManyWithoutCorrectedByUserInput>;
};
export type AttendanceScalarWhereInput = {
    AND?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
    OR?: Prisma.AttendanceScalarWhereInput[];
    NOT?: Prisma.AttendanceScalarWhereInput | Prisma.AttendanceScalarWhereInput[];
    id?: Prisma.UuidFilter<"Attendance"> | string;
    employeeId?: Prisma.UuidFilter<"Attendance"> | string;
    attendanceDate?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    checkInAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    checkOutAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    status?: Prisma.StringFilter<"Attendance"> | string;
    lateMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalWorkMinutes?: Prisma.IntFilter<"Attendance"> | number;
    totalBreakMinutes?: Prisma.IntFilter<"Attendance"> | number;
    source?: Prisma.StringFilter<"Attendance"> | string;
    correctionReason?: Prisma.StringNullableFilter<"Attendance"> | string | null;
    correctedBy?: Prisma.UuidNullableFilter<"Attendance"> | string | null;
    correctedAt?: Prisma.DateTimeNullableFilter<"Attendance"> | Date | string | null;
    createdAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Attendance"> | Date | string;
};
export type AttendanceCreateWithoutEmployeeInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    correctedByUser?: Prisma.UserCreateNestedOneWithoutCorrectedAttendancesInput;
    workSessions?: Prisma.WorkSessionCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    workSessions?: Prisma.WorkSessionUncheckedCreateNestedManyWithoutAttendanceInput;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput>;
};
export type AttendanceCreateManyEmployeeInputEnvelope = {
    data: Prisma.AttendanceCreateManyEmployeeInput | Prisma.AttendanceCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type AttendanceUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    update: Prisma.XOR<Prisma.AttendanceUpdateWithoutEmployeeInput, Prisma.AttendanceUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutEmployeeInput, Prisma.AttendanceUncheckedCreateWithoutEmployeeInput>;
};
export type AttendanceUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateWithoutEmployeeInput, Prisma.AttendanceUncheckedUpdateWithoutEmployeeInput>;
};
export type AttendanceUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.AttendanceScalarWhereInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateManyMutationInput, Prisma.AttendanceUncheckedUpdateManyWithoutEmployeeInput>;
};
export type AttendanceCreateWithoutWorkSessionsInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAttendancesInput;
    correctedByUser?: Prisma.UserCreateNestedOneWithoutCorrectedAttendancesInput;
    breaks?: Prisma.BreakCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUncheckedCreateWithoutWorkSessionsInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    breaks?: Prisma.BreakUncheckedCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceCreateOrConnectWithoutWorkSessionsInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedCreateWithoutWorkSessionsInput>;
};
export type AttendanceUpsertWithoutWorkSessionsInput = {
    update: Prisma.XOR<Prisma.AttendanceUpdateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedUpdateWithoutWorkSessionsInput>;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedCreateWithoutWorkSessionsInput>;
    where?: Prisma.AttendanceWhereInput;
};
export type AttendanceUpdateToOneWithWhereWithoutWorkSessionsInput = {
    where?: Prisma.AttendanceWhereInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateWithoutWorkSessionsInput, Prisma.AttendanceUncheckedUpdateWithoutWorkSessionsInput>;
};
export type AttendanceUpdateWithoutWorkSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAttendancesNestedInput;
    correctedByUser?: Prisma.UserUpdateOneWithoutCorrectedAttendancesNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateWithoutWorkSessionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceCreateWithoutBreaksInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutAttendancesInput;
    correctedByUser?: Prisma.UserCreateNestedOneWithoutCorrectedAttendancesInput;
    workSessions?: Prisma.WorkSessionCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceUncheckedCreateWithoutBreaksInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    workSessions?: Prisma.WorkSessionUncheckedCreateNestedManyWithoutAttendanceInput;
};
export type AttendanceCreateOrConnectWithoutBreaksInput = {
    where: Prisma.AttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutBreaksInput, Prisma.AttendanceUncheckedCreateWithoutBreaksInput>;
};
export type AttendanceUpsertWithoutBreaksInput = {
    update: Prisma.XOR<Prisma.AttendanceUpdateWithoutBreaksInput, Prisma.AttendanceUncheckedUpdateWithoutBreaksInput>;
    create: Prisma.XOR<Prisma.AttendanceCreateWithoutBreaksInput, Prisma.AttendanceUncheckedCreateWithoutBreaksInput>;
    where?: Prisma.AttendanceWhereInput;
};
export type AttendanceUpdateToOneWithWhereWithoutBreaksInput = {
    where?: Prisma.AttendanceWhereInput;
    data: Prisma.XOR<Prisma.AttendanceUpdateWithoutBreaksInput, Prisma.AttendanceUncheckedUpdateWithoutBreaksInput>;
};
export type AttendanceUpdateWithoutBreaksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAttendancesNestedInput;
    correctedByUser?: Prisma.UserUpdateOneWithoutCorrectedAttendancesNestedInput;
    workSessions?: Prisma.WorkSessionUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateWithoutBreaksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workSessions?: Prisma.WorkSessionUncheckedUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceCreateManyCorrectedByUserInput = {
    id?: string;
    employeeId: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AttendanceUpdateWithoutCorrectedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutAttendancesNestedInput;
    workSessions?: Prisma.WorkSessionUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateWithoutCorrectedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workSessions?: Prisma.WorkSessionUncheckedUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateManyWithoutCorrectedByUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttendanceCreateManyEmployeeInput = {
    id?: string;
    attendanceDate: Date | string;
    checkInAt?: Date | string | null;
    checkOutAt?: Date | string | null;
    status: string;
    lateMinutes?: number;
    totalWorkMinutes?: number;
    totalBreakMinutes?: number;
    source?: string;
    correctionReason?: string | null;
    correctedBy?: string | null;
    correctedAt?: Date | string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AttendanceUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    correctedByUser?: Prisma.UserUpdateOneWithoutCorrectedAttendancesNestedInput;
    workSessions?: Prisma.WorkSessionUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    workSessions?: Prisma.WorkSessionUncheckedUpdateManyWithoutAttendanceNestedInput;
    breaks?: Prisma.BreakUncheckedUpdateManyWithoutAttendanceNestedInput;
};
export type AttendanceUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    attendanceDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    checkInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    checkOutAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    lateMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalWorkMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    totalBreakMinutes?: Prisma.IntFieldUpdateOperationsInput | number;
    source?: Prisma.StringFieldUpdateOperationsInput | string;
    correctionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    correctedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AttendanceCountOutputType = {
    workSessions: number;
    breaks: number;
};
export type AttendanceCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    workSessions?: boolean | AttendanceCountOutputTypeCountWorkSessionsArgs;
    breaks?: boolean | AttendanceCountOutputTypeCountBreaksArgs;
};
export type AttendanceCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceCountOutputTypeSelect<ExtArgs> | null;
};
export type AttendanceCountOutputTypeCountWorkSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.WorkSessionWhereInput;
};
export type AttendanceCountOutputTypeCountBreaksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.BreakWhereInput;
};
export type AttendanceSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceDate?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    status?: boolean;
    lateMinutes?: boolean;
    totalWorkMinutes?: boolean;
    totalBreakMinutes?: boolean;
    source?: boolean;
    correctionReason?: boolean;
    correctedBy?: boolean;
    correctedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
    workSessions?: boolean | Prisma.Attendance$workSessionsArgs<ExtArgs>;
    breaks?: boolean | Prisma.Attendance$breaksArgs<ExtArgs>;
    _count?: boolean | Prisma.AttendanceCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["attendance"]>;
export type AttendanceSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceDate?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    status?: boolean;
    lateMinutes?: boolean;
    totalWorkMinutes?: boolean;
    totalBreakMinutes?: boolean;
    source?: boolean;
    correctionReason?: boolean;
    correctedBy?: boolean;
    correctedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["attendance"]>;
export type AttendanceSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    attendanceDate?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    status?: boolean;
    lateMinutes?: boolean;
    totalWorkMinutes?: boolean;
    totalBreakMinutes?: boolean;
    source?: boolean;
    correctionReason?: boolean;
    correctedBy?: boolean;
    correctedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
}, ExtArgs["result"]["attendance"]>;
export type AttendanceSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    attendanceDate?: boolean;
    checkInAt?: boolean;
    checkOutAt?: boolean;
    status?: boolean;
    lateMinutes?: boolean;
    totalWorkMinutes?: boolean;
    totalBreakMinutes?: boolean;
    source?: boolean;
    correctionReason?: boolean;
    correctedBy?: boolean;
    correctedAt?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AttendanceOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "attendanceDate" | "checkInAt" | "checkOutAt" | "status" | "lateMinutes" | "totalWorkMinutes" | "totalBreakMinutes" | "source" | "correctionReason" | "correctedBy" | "correctedAt" | "createdAt" | "updatedAt", ExtArgs["result"]["attendance"]>;
export type AttendanceInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
    workSessions?: boolean | Prisma.Attendance$workSessionsArgs<ExtArgs>;
    breaks?: boolean | Prisma.Attendance$breaksArgs<ExtArgs>;
    _count?: boolean | Prisma.AttendanceCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AttendanceIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
};
export type AttendanceIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    correctedByUser?: boolean | Prisma.Attendance$correctedByUserArgs<ExtArgs>;
};
export type $AttendancePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Attendance";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        correctedByUser: Prisma.$UserPayload<ExtArgs> | null;
        workSessions: Prisma.$WorkSessionPayload<ExtArgs>[];
        breaks: Prisma.$BreakPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        attendanceDate: Date;
        checkInAt: Date | null;
        checkOutAt: Date | null;
        status: string;
        lateMinutes: number;
        totalWorkMinutes: number;
        totalBreakMinutes: number;
        source: string;
        correctionReason: string | null;
        correctedBy: string | null;
        correctedAt: Date | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["attendance"]>;
    composites: {};
};
export type AttendanceGetPayload<S extends boolean | null | undefined | AttendanceDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AttendancePayload, S>;
export type AttendanceCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AttendanceFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AttendanceCountAggregateInputType | true;
};
export interface AttendanceDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Attendance'];
        meta: {
            name: 'Attendance';
        };
    };
    findUnique<T extends AttendanceFindUniqueArgs>(args: Prisma.SelectSubset<T, AttendanceFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends AttendanceFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AttendanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends AttendanceFindFirstArgs>(args?: Prisma.SelectSubset<T, AttendanceFindFirstArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends AttendanceFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AttendanceFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends AttendanceFindManyArgs>(args?: Prisma.SelectSubset<T, AttendanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends AttendanceCreateArgs>(args: Prisma.SelectSubset<T, AttendanceCreateArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends AttendanceCreateManyArgs>(args?: Prisma.SelectSubset<T, AttendanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends AttendanceCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AttendanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends AttendanceDeleteArgs>(args: Prisma.SelectSubset<T, AttendanceDeleteArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends AttendanceUpdateArgs>(args: Prisma.SelectSubset<T, AttendanceUpdateArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends AttendanceDeleteManyArgs>(args?: Prisma.SelectSubset<T, AttendanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends AttendanceUpdateManyArgs>(args: Prisma.SelectSubset<T, AttendanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends AttendanceUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AttendanceUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends AttendanceUpsertArgs>(args: Prisma.SelectSubset<T, AttendanceUpsertArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends AttendanceCountArgs>(args?: Prisma.Subset<T, AttendanceCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AttendanceCountAggregateOutputType> : number>;
    aggregate<T extends AttendanceAggregateArgs>(args: Prisma.Subset<T, AttendanceAggregateArgs>): Prisma.PrismaPromise<GetAttendanceAggregateType<T>>;
    groupBy<T extends AttendanceGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AttendanceGroupByArgs['orderBy'];
    } : {
        orderBy?: AttendanceGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AttendanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: AttendanceFieldRefs;
}
export interface Prisma__AttendanceClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    correctedByUser<T extends Prisma.Attendance$correctedByUserArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Attendance$correctedByUserArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    workSessions<T extends Prisma.Attendance$workSessionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Attendance$workSessionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$WorkSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    breaks<T extends Prisma.Attendance$breaksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Attendance$breaksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$BreakPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface AttendanceFieldRefs {
    readonly id: Prisma.FieldRef<"Attendance", 'String'>;
    readonly employeeId: Prisma.FieldRef<"Attendance", 'String'>;
    readonly attendanceDate: Prisma.FieldRef<"Attendance", 'DateTime'>;
    readonly checkInAt: Prisma.FieldRef<"Attendance", 'DateTime'>;
    readonly checkOutAt: Prisma.FieldRef<"Attendance", 'DateTime'>;
    readonly status: Prisma.FieldRef<"Attendance", 'String'>;
    readonly lateMinutes: Prisma.FieldRef<"Attendance", 'Int'>;
    readonly totalWorkMinutes: Prisma.FieldRef<"Attendance", 'Int'>;
    readonly totalBreakMinutes: Prisma.FieldRef<"Attendance", 'Int'>;
    readonly source: Prisma.FieldRef<"Attendance", 'String'>;
    readonly correctionReason: Prisma.FieldRef<"Attendance", 'String'>;
    readonly correctedBy: Prisma.FieldRef<"Attendance", 'String'>;
    readonly correctedAt: Prisma.FieldRef<"Attendance", 'DateTime'>;
    readonly createdAt: Prisma.FieldRef<"Attendance", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Attendance", 'DateTime'>;
}
export type AttendanceFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithRelationInput | Prisma.AttendanceOrderByWithRelationInput[];
    cursor?: Prisma.AttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttendanceScalarFieldEnum | Prisma.AttendanceScalarFieldEnum[];
};
export type AttendanceFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithRelationInput | Prisma.AttendanceOrderByWithRelationInput[];
    cursor?: Prisma.AttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttendanceScalarFieldEnum | Prisma.AttendanceScalarFieldEnum[];
};
export type AttendanceFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where?: Prisma.AttendanceWhereInput;
    orderBy?: Prisma.AttendanceOrderByWithRelationInput | Prisma.AttendanceOrderByWithRelationInput[];
    cursor?: Prisma.AttendanceWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AttendanceScalarFieldEnum | Prisma.AttendanceScalarFieldEnum[];
};
export type AttendanceCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttendanceCreateInput, Prisma.AttendanceUncheckedCreateInput>;
};
export type AttendanceCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.AttendanceCreateManyInput | Prisma.AttendanceCreateManyInput[];
    skipDuplicates?: boolean;
};
export type AttendanceCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    data: Prisma.AttendanceCreateManyInput | Prisma.AttendanceCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.AttendanceIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type AttendanceUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttendanceUpdateInput, Prisma.AttendanceUncheckedUpdateInput>;
    where: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.AttendanceUpdateManyMutationInput, Prisma.AttendanceUncheckedUpdateManyInput>;
    where?: Prisma.AttendanceWhereInput;
    limit?: number;
};
export type AttendanceUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.AttendanceUpdateManyMutationInput, Prisma.AttendanceUncheckedUpdateManyInput>;
    where?: Prisma.AttendanceWhereInput;
    limit?: number;
    include?: Prisma.AttendanceIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type AttendanceUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where: Prisma.AttendanceWhereUniqueInput;
    create: Prisma.XOR<Prisma.AttendanceCreateInput, Prisma.AttendanceUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.AttendanceUpdateInput, Prisma.AttendanceUncheckedUpdateInput>;
};
export type AttendanceDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where: Prisma.AttendanceWhereUniqueInput;
};
export type AttendanceDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AttendanceWhereInput;
    limit?: number;
};
export type Attendance$correctedByUserArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type Attendance$workSessionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type Attendance$breaksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type AttendanceDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
};
