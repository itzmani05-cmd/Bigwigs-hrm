import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollLOPModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollLOPPayload>;
export type AggregatePayrollLOP = {
    _count: PayrollLOPCountAggregateOutputType | null;
    _avg: PayrollLOPAvgAggregateOutputType | null;
    _sum: PayrollLOPSumAggregateOutputType | null;
    _min: PayrollLOPMinAggregateOutputType | null;
    _max: PayrollLOPMaxAggregateOutputType | null;
};
export type PayrollLOPAvgAggregateOutputType = {
    days: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    dailyRate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollLOPSumAggregateOutputType = {
    days: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    dailyRate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollLOPMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    date: Date | null;
    days: runtime.Decimal | null;
    source: $Enums.LOPSource | null;
    attendanceId: string | null;
    leaveRequestId: string | null;
    reason: string | null;
    baseAmount: runtime.Decimal | null;
    dailyRate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    createdAt: Date | null;
};
export type PayrollLOPMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    date: Date | null;
    days: runtime.Decimal | null;
    source: $Enums.LOPSource | null;
    attendanceId: string | null;
    leaveRequestId: string | null;
    reason: string | null;
    baseAmount: runtime.Decimal | null;
    dailyRate: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    createdAt: Date | null;
};
export type PayrollLOPCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    date: number;
    days: number;
    source: number;
    attendanceId: number;
    leaveRequestId: number;
    reason: number;
    baseAmount: number;
    dailyRate: number;
    amount: number;
    createdAt: number;
    _all: number;
};
export type PayrollLOPAvgAggregateInputType = {
    days?: true;
    baseAmount?: true;
    dailyRate?: true;
    amount?: true;
};
export type PayrollLOPSumAggregateInputType = {
    days?: true;
    baseAmount?: true;
    dailyRate?: true;
    amount?: true;
};
export type PayrollLOPMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    date?: true;
    days?: true;
    source?: true;
    attendanceId?: true;
    leaveRequestId?: true;
    reason?: true;
    baseAmount?: true;
    dailyRate?: true;
    amount?: true;
    createdAt?: true;
};
export type PayrollLOPMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    date?: true;
    days?: true;
    source?: true;
    attendanceId?: true;
    leaveRequestId?: true;
    reason?: true;
    baseAmount?: true;
    dailyRate?: true;
    amount?: true;
    createdAt?: true;
};
export type PayrollLOPCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    date?: true;
    days?: true;
    source?: true;
    attendanceId?: true;
    leaveRequestId?: true;
    reason?: true;
    baseAmount?: true;
    dailyRate?: true;
    amount?: true;
    createdAt?: true;
    _all?: true;
};
export type PayrollLOPAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLOPWhereInput;
    orderBy?: Prisma.PayrollLOPOrderByWithRelationInput | Prisma.PayrollLOPOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLOPWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollLOPCountAggregateInputType;
    _avg?: PayrollLOPAvgAggregateInputType;
    _sum?: PayrollLOPSumAggregateInputType;
    _min?: PayrollLOPMinAggregateInputType;
    _max?: PayrollLOPMaxAggregateInputType;
};
export type GetPayrollLOPAggregateType<T extends PayrollLOPAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollLOP]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollLOP[P]> : Prisma.GetScalarType<T[P], AggregatePayrollLOP[P]>;
};
export type PayrollLOPGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLOPWhereInput;
    orderBy?: Prisma.PayrollLOPOrderByWithAggregationInput | Prisma.PayrollLOPOrderByWithAggregationInput[];
    by: Prisma.PayrollLOPScalarFieldEnum[] | Prisma.PayrollLOPScalarFieldEnum;
    having?: Prisma.PayrollLOPScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollLOPCountAggregateInputType | true;
    _avg?: PayrollLOPAvgAggregateInputType;
    _sum?: PayrollLOPSumAggregateInputType;
    _min?: PayrollLOPMinAggregateInputType;
    _max?: PayrollLOPMaxAggregateInputType;
};
export type PayrollLOPGroupByOutputType = {
    id: string;
    payrollItemId: string;
    date: Date;
    days: runtime.Decimal;
    source: $Enums.LOPSource;
    attendanceId: string | null;
    leaveRequestId: string | null;
    reason: string | null;
    baseAmount: runtime.Decimal;
    dailyRate: runtime.Decimal;
    amount: runtime.Decimal;
    createdAt: Date;
    _count: PayrollLOPCountAggregateOutputType | null;
    _avg: PayrollLOPAvgAggregateOutputType | null;
    _sum: PayrollLOPSumAggregateOutputType | null;
    _min: PayrollLOPMinAggregateOutputType | null;
    _max: PayrollLOPMaxAggregateOutputType | null;
};
export type GetPayrollLOPGroupByPayload<T extends PayrollLOPGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollLOPGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollLOPGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollLOPGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollLOPGroupByOutputType[P]>;
}>>;
export type PayrollLOPWhereInput = {
    AND?: Prisma.PayrollLOPWhereInput | Prisma.PayrollLOPWhereInput[];
    OR?: Prisma.PayrollLOPWhereInput[];
    NOT?: Prisma.PayrollLOPWhereInput | Prisma.PayrollLOPWhereInput[];
    id?: Prisma.UuidFilter<"PayrollLOP"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollLOP"> | string;
    date?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
    days?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFilter<"PayrollLOP"> | $Enums.LOPSource;
    attendanceId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    leaveRequestId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    reason?: Prisma.StringNullableFilter<"PayrollLOP"> | string | null;
    baseAmount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceNullableScalarRelationFilter, Prisma.AttendanceWhereInput> | null;
    leaveRequest?: Prisma.XOR<Prisma.LeaveRequestNullableScalarRelationFilter, Prisma.LeaveRequestWhereInput> | null;
};
export type PayrollLOPOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    days?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
    attendance?: Prisma.AttendanceOrderByWithRelationInput;
    leaveRequest?: Prisma.LeaveRequestOrderByWithRelationInput;
};
export type PayrollLOPWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollLOPWhereInput | Prisma.PayrollLOPWhereInput[];
    OR?: Prisma.PayrollLOPWhereInput[];
    NOT?: Prisma.PayrollLOPWhereInput | Prisma.PayrollLOPWhereInput[];
    payrollItemId?: Prisma.UuidFilter<"PayrollLOP"> | string;
    date?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
    days?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFilter<"PayrollLOP"> | $Enums.LOPSource;
    attendanceId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    leaveRequestId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    reason?: Prisma.StringNullableFilter<"PayrollLOP"> | string | null;
    baseAmount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    attendance?: Prisma.XOR<Prisma.AttendanceNullableScalarRelationFilter, Prisma.AttendanceWhereInput> | null;
    leaveRequest?: Prisma.XOR<Prisma.LeaveRequestNullableScalarRelationFilter, Prisma.LeaveRequestWhereInput> | null;
}, "id">;
export type PayrollLOPOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    days?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollLOPCountOrderByAggregateInput;
    _avg?: Prisma.PayrollLOPAvgOrderByAggregateInput;
    _max?: Prisma.PayrollLOPMaxOrderByAggregateInput;
    _min?: Prisma.PayrollLOPMinOrderByAggregateInput;
    _sum?: Prisma.PayrollLOPSumOrderByAggregateInput;
};
export type PayrollLOPScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollLOPScalarWhereWithAggregatesInput | Prisma.PayrollLOPScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollLOPScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollLOPScalarWhereWithAggregatesInput | Prisma.PayrollLOPScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollLOP"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"PayrollLOP"> | string;
    date?: Prisma.DateTimeWithAggregatesFilter<"PayrollLOP"> | Date | string;
    days?: Prisma.DecimalWithAggregatesFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceWithAggregatesFilter<"PayrollLOP"> | $Enums.LOPSource;
    attendanceId?: Prisma.UuidNullableWithAggregatesFilter<"PayrollLOP"> | string | null;
    leaveRequestId?: Prisma.UuidNullableWithAggregatesFilter<"PayrollLOP"> | string | null;
    reason?: Prisma.StringNullableWithAggregatesFilter<"PayrollLOP"> | string | null;
    baseAmount?: Prisma.DecimalWithAggregatesFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalWithAggregatesFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollLOP"> | Date | string;
};
export type PayrollLOPCreateInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutLopEntriesInput;
    attendance?: Prisma.AttendanceCreateNestedOneWithoutPayrollLopEntriesInput;
    leaveRequest?: Prisma.LeaveRequestCreateNestedOneWithoutPayrollLopEntriesInput;
};
export type PayrollLOPUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutLopEntriesNestedInput;
    attendance?: Prisma.AttendanceUpdateOneWithoutPayrollLopEntriesNestedInput;
    leaveRequest?: Prisma.LeaveRequestUpdateOneWithoutPayrollLopEntriesNestedInput;
};
export type PayrollLOPUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPCreateManyInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPListRelationFilter = {
    every?: Prisma.PayrollLOPWhereInput;
    some?: Prisma.PayrollLOPWhereInput;
    none?: Prisma.PayrollLOPWhereInput;
};
export type PayrollLOPOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollLOPCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    days?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLOPAvgOrderByAggregateInput = {
    days?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollLOPMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    days?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLOPMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    date?: Prisma.SortOrder;
    days?: Prisma.SortOrder;
    source?: Prisma.SortOrder;
    attendanceId?: Prisma.SortOrder;
    leaveRequestId?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLOPSumOrderByAggregateInput = {
    days?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    dailyRate?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollLOPCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput> | Prisma.PayrollLOPCreateWithoutAttendanceInput[] | Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput | Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.PayrollLOPCreateManyAttendanceInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUncheckedCreateNestedManyWithoutAttendanceInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput> | Prisma.PayrollLOPCreateWithoutAttendanceInput[] | Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput | Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput[];
    createMany?: Prisma.PayrollLOPCreateManyAttendanceInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput> | Prisma.PayrollLOPCreateWithoutAttendanceInput[] | Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput | Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.PayrollLOPCreateManyAttendanceInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutAttendanceInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type PayrollLOPUncheckedUpdateManyWithoutAttendanceNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput> | Prisma.PayrollLOPCreateWithoutAttendanceInput[] | Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput | Prisma.PayrollLOPCreateOrConnectWithoutAttendanceInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutAttendanceInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutAttendanceInput[];
    createMany?: Prisma.PayrollLOPCreateManyAttendanceInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutAttendanceInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutAttendanceInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutAttendanceInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutAttendanceInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type PayrollLOPCreateNestedManyWithoutLeaveRequestInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput> | Prisma.PayrollLOPCreateWithoutLeaveRequestInput[] | Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput | Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput[];
    createMany?: Prisma.PayrollLOPCreateManyLeaveRequestInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUncheckedCreateNestedManyWithoutLeaveRequestInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput> | Prisma.PayrollLOPCreateWithoutLeaveRequestInput[] | Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput | Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput[];
    createMany?: Prisma.PayrollLOPCreateManyLeaveRequestInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUpdateManyWithoutLeaveRequestNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput> | Prisma.PayrollLOPCreateWithoutLeaveRequestInput[] | Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput | Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutLeaveRequestInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutLeaveRequestInput[];
    createMany?: Prisma.PayrollLOPCreateManyLeaveRequestInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutLeaveRequestInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutLeaveRequestInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutLeaveRequestInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutLeaveRequestInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type PayrollLOPUncheckedUpdateManyWithoutLeaveRequestNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput> | Prisma.PayrollLOPCreateWithoutLeaveRequestInput[] | Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput | Prisma.PayrollLOPCreateOrConnectWithoutLeaveRequestInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutLeaveRequestInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutLeaveRequestInput[];
    createMany?: Prisma.PayrollLOPCreateManyLeaveRequestInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutLeaveRequestInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutLeaveRequestInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutLeaveRequestInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutLeaveRequestInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type PayrollLOPCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLOPCreateWithoutPayrollItemInput[] | Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLOPCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLOPCreateWithoutPayrollItemInput[] | Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLOPCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
};
export type PayrollLOPUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLOPCreateWithoutPayrollItemInput[] | Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLOPCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type PayrollLOPUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLOPCreateWithoutPayrollItemInput[] | Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLOPCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollLOPUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLOPUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLOPCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    disconnect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    delete?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    connect?: Prisma.PayrollLOPWhereUniqueInput | Prisma.PayrollLOPWhereUniqueInput[];
    update?: Prisma.PayrollLOPUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLOPUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollLOPUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollLOPUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
};
export type EnumLOPSourceFieldUpdateOperationsInput = {
    set?: $Enums.LOPSource;
};
export type PayrollLOPCreateWithoutAttendanceInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutLopEntriesInput;
    leaveRequest?: Prisma.LeaveRequestCreateNestedOneWithoutPayrollLopEntriesInput;
};
export type PayrollLOPUncheckedCreateWithoutAttendanceInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPCreateOrConnectWithoutAttendanceInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput>;
};
export type PayrollLOPCreateManyAttendanceInputEnvelope = {
    data: Prisma.PayrollLOPCreateManyAttendanceInput | Prisma.PayrollLOPCreateManyAttendanceInput[];
    skipDuplicates?: boolean;
};
export type PayrollLOPUpsertWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedUpdateWithoutAttendanceInput>;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedCreateWithoutAttendanceInput>;
};
export type PayrollLOPUpdateWithWhereUniqueWithoutAttendanceInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutAttendanceInput, Prisma.PayrollLOPUncheckedUpdateWithoutAttendanceInput>;
};
export type PayrollLOPUpdateManyWithWhereWithoutAttendanceInput = {
    where: Prisma.PayrollLOPScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateManyMutationInput, Prisma.PayrollLOPUncheckedUpdateManyWithoutAttendanceInput>;
};
export type PayrollLOPScalarWhereInput = {
    AND?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
    OR?: Prisma.PayrollLOPScalarWhereInput[];
    NOT?: Prisma.PayrollLOPScalarWhereInput | Prisma.PayrollLOPScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollLOP"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollLOP"> | string;
    date?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
    days?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFilter<"PayrollLOP"> | $Enums.LOPSource;
    attendanceId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    leaveRequestId?: Prisma.UuidNullableFilter<"PayrollLOP"> | string | null;
    reason?: Prisma.StringNullableFilter<"PayrollLOP"> | string | null;
    baseAmount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollLOP"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFilter<"PayrollLOP"> | Date | string;
};
export type PayrollLOPCreateWithoutLeaveRequestInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutLopEntriesInput;
    attendance?: Prisma.AttendanceCreateNestedOneWithoutPayrollLopEntriesInput;
};
export type PayrollLOPUncheckedCreateWithoutLeaveRequestInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPCreateOrConnectWithoutLeaveRequestInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput>;
};
export type PayrollLOPCreateManyLeaveRequestInputEnvelope = {
    data: Prisma.PayrollLOPCreateManyLeaveRequestInput | Prisma.PayrollLOPCreateManyLeaveRequestInput[];
    skipDuplicates?: boolean;
};
export type PayrollLOPUpsertWithWhereUniqueWithoutLeaveRequestInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedUpdateWithoutLeaveRequestInput>;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedCreateWithoutLeaveRequestInput>;
};
export type PayrollLOPUpdateWithWhereUniqueWithoutLeaveRequestInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutLeaveRequestInput, Prisma.PayrollLOPUncheckedUpdateWithoutLeaveRequestInput>;
};
export type PayrollLOPUpdateManyWithWhereWithoutLeaveRequestInput = {
    where: Prisma.PayrollLOPScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateManyMutationInput, Prisma.PayrollLOPUncheckedUpdateManyWithoutLeaveRequestInput>;
};
export type PayrollLOPCreateWithoutPayrollItemInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
    attendance?: Prisma.AttendanceCreateNestedOneWithoutPayrollLopEntriesInput;
    leaveRequest?: Prisma.LeaveRequestCreateNestedOneWithoutPayrollLopEntriesInput;
};
export type PayrollLOPUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollLOPCreateManyPayrollItemInputEnvelope = {
    data: Prisma.PayrollLOPCreateManyPayrollItemInput | Prisma.PayrollLOPCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type PayrollLOPUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollLOPCreateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollLOPUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollLOPWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateWithoutPayrollItemInput, Prisma.PayrollLOPUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollLOPUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.PayrollLOPScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateManyMutationInput, Prisma.PayrollLOPUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type PayrollLOPCreateManyAttendanceInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutLopEntriesNestedInput;
    leaveRequest?: Prisma.LeaveRequestUpdateOneWithoutPayrollLopEntriesNestedInput;
};
export type PayrollLOPUncheckedUpdateWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPUncheckedUpdateManyWithoutAttendanceInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPCreateManyLeaveRequestInput = {
    id?: string;
    payrollItemId: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPUpdateWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutLopEntriesNestedInput;
    attendance?: Prisma.AttendanceUpdateOneWithoutPayrollLopEntriesNestedInput;
};
export type PayrollLOPUncheckedUpdateWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPUncheckedUpdateManyWithoutLeaveRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPCreateManyPayrollItemInput = {
    id?: string;
    date: Date | string;
    days: runtime.Decimal | runtime.DecimalJsLike | number | string;
    source: $Enums.LOPSource;
    attendanceId?: string | null;
    leaveRequestId?: string | null;
    reason?: string | null;
    baseAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Date | string;
};
export type PayrollLOPUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    attendance?: Prisma.AttendanceUpdateOneWithoutPayrollLopEntriesNestedInput;
    leaveRequest?: Prisma.LeaveRequestUpdateOneWithoutPayrollLopEntriesNestedInput;
};
export type PayrollLOPUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    days?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    source?: Prisma.EnumLOPSourceFieldUpdateOperationsInput | $Enums.LOPSource;
    attendanceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    leaveRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    baseAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    dailyRate?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLOPSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    date?: boolean;
    days?: boolean;
    source?: boolean;
    attendanceId?: boolean;
    leaveRequestId?: boolean;
    reason?: boolean;
    baseAmount?: boolean;
    dailyRate?: boolean;
    amount?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLOP"]>;
export type PayrollLOPSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    date?: boolean;
    days?: boolean;
    source?: boolean;
    attendanceId?: boolean;
    leaveRequestId?: boolean;
    reason?: boolean;
    baseAmount?: boolean;
    dailyRate?: boolean;
    amount?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLOP"]>;
export type PayrollLOPSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    date?: boolean;
    days?: boolean;
    source?: boolean;
    attendanceId?: boolean;
    leaveRequestId?: boolean;
    reason?: boolean;
    baseAmount?: boolean;
    dailyRate?: boolean;
    amount?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLOP"]>;
export type PayrollLOPSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    date?: boolean;
    days?: boolean;
    source?: boolean;
    attendanceId?: boolean;
    leaveRequestId?: boolean;
    reason?: boolean;
    baseAmount?: boolean;
    dailyRate?: boolean;
    amount?: boolean;
    createdAt?: boolean;
};
export type PayrollLOPOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "date" | "days" | "source" | "attendanceId" | "leaveRequestId" | "reason" | "baseAmount" | "dailyRate" | "amount" | "createdAt", ExtArgs["result"]["payrollLOP"]>;
export type PayrollLOPInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
};
export type PayrollLOPIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
};
export type PayrollLOPIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    attendance?: boolean | Prisma.PayrollLOP$attendanceArgs<ExtArgs>;
    leaveRequest?: boolean | Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>;
};
export type $PayrollLOPPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollLOP";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
        attendance: Prisma.$AttendancePayload<ExtArgs> | null;
        leaveRequest: Prisma.$LeaveRequestPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        date: Date;
        days: runtime.Decimal;
        source: $Enums.LOPSource;
        attendanceId: string | null;
        leaveRequestId: string | null;
        reason: string | null;
        baseAmount: runtime.Decimal;
        dailyRate: runtime.Decimal;
        amount: runtime.Decimal;
        createdAt: Date;
    }, ExtArgs["result"]["payrollLOP"]>;
    composites: {};
};
export type PayrollLOPGetPayload<S extends boolean | null | undefined | PayrollLOPDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload, S>;
export type PayrollLOPCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollLOPFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollLOPCountAggregateInputType | true;
};
export interface PayrollLOPDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollLOP'];
        meta: {
            name: 'PayrollLOP';
        };
    };
    findUnique<T extends PayrollLOPFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollLOPFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollLOPFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollLOPFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollLOPFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollLOPFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollLOPFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollLOPFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollLOPFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollLOPFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollLOPCreateArgs>(args: Prisma.SelectSubset<T, PayrollLOPCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollLOPCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollLOPCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollLOPCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollLOPCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollLOPDeleteArgs>(args: Prisma.SelectSubset<T, PayrollLOPDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollLOPUpdateArgs>(args: Prisma.SelectSubset<T, PayrollLOPUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollLOPDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollLOPDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollLOPUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollLOPUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollLOPUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollLOPUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollLOPUpsertArgs>(args: Prisma.SelectSubset<T, PayrollLOPUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollLOPClient<runtime.Types.Result.GetResult<Prisma.$PayrollLOPPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollLOPCountArgs>(args?: Prisma.Subset<T, PayrollLOPCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollLOPCountAggregateOutputType> : number>;
    aggregate<T extends PayrollLOPAggregateArgs>(args: Prisma.Subset<T, PayrollLOPAggregateArgs>): Prisma.PrismaPromise<GetPayrollLOPAggregateType<T>>;
    groupBy<T extends PayrollLOPGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollLOPGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollLOPGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollLOPGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollLOPGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollLOPFieldRefs;
}
export interface Prisma__PayrollLOPClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    attendance<T extends Prisma.PayrollLOP$attendanceArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollLOP$attendanceArgs<ExtArgs>>): Prisma.Prisma__AttendanceClient<runtime.Types.Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    leaveRequest<T extends Prisma.PayrollLOP$leaveRequestArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollLOP$leaveRequestArgs<ExtArgs>>): Prisma.Prisma__LeaveRequestClient<runtime.Types.Result.GetResult<Prisma.$LeaveRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollLOPFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollLOP", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollLOP", 'String'>;
    readonly date: Prisma.FieldRef<"PayrollLOP", 'DateTime'>;
    readonly days: Prisma.FieldRef<"PayrollLOP", 'Decimal'>;
    readonly source: Prisma.FieldRef<"PayrollLOP", 'LOPSource'>;
    readonly attendanceId: Prisma.FieldRef<"PayrollLOP", 'String'>;
    readonly leaveRequestId: Prisma.FieldRef<"PayrollLOP", 'String'>;
    readonly reason: Prisma.FieldRef<"PayrollLOP", 'String'>;
    readonly baseAmount: Prisma.FieldRef<"PayrollLOP", 'Decimal'>;
    readonly dailyRate: Prisma.FieldRef<"PayrollLOP", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"PayrollLOP", 'Decimal'>;
    readonly createdAt: Prisma.FieldRef<"PayrollLOP", 'DateTime'>;
}
export type PayrollLOPFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where: Prisma.PayrollLOPWhereUniqueInput;
};
export type PayrollLOPFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where: Prisma.PayrollLOPWhereUniqueInput;
};
export type PayrollLOPFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where?: Prisma.PayrollLOPWhereInput;
    orderBy?: Prisma.PayrollLOPOrderByWithRelationInput | Prisma.PayrollLOPOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLOPWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLOPScalarFieldEnum | Prisma.PayrollLOPScalarFieldEnum[];
};
export type PayrollLOPFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where?: Prisma.PayrollLOPWhereInput;
    orderBy?: Prisma.PayrollLOPOrderByWithRelationInput | Prisma.PayrollLOPOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLOPWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLOPScalarFieldEnum | Prisma.PayrollLOPScalarFieldEnum[];
};
export type PayrollLOPFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where?: Prisma.PayrollLOPWhereInput;
    orderBy?: Prisma.PayrollLOPOrderByWithRelationInput | Prisma.PayrollLOPOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLOPWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLOPScalarFieldEnum | Prisma.PayrollLOPScalarFieldEnum[];
};
export type PayrollLOPCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLOPCreateInput, Prisma.PayrollLOPUncheckedCreateInput>;
};
export type PayrollLOPCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollLOPCreateManyInput | Prisma.PayrollLOPCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollLOPCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    data: Prisma.PayrollLOPCreateManyInput | Prisma.PayrollLOPCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollLOPIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollLOPUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateInput, Prisma.PayrollLOPUncheckedUpdateInput>;
    where: Prisma.PayrollLOPWhereUniqueInput;
};
export type PayrollLOPUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollLOPUpdateManyMutationInput, Prisma.PayrollLOPUncheckedUpdateManyInput>;
    where?: Prisma.PayrollLOPWhereInput;
    limit?: number;
};
export type PayrollLOPUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLOPUpdateManyMutationInput, Prisma.PayrollLOPUncheckedUpdateManyInput>;
    where?: Prisma.PayrollLOPWhereInput;
    limit?: number;
    include?: Prisma.PayrollLOPIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollLOPUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where: Prisma.PayrollLOPWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLOPCreateInput, Prisma.PayrollLOPUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollLOPUpdateInput, Prisma.PayrollLOPUncheckedUpdateInput>;
};
export type PayrollLOPDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
    where: Prisma.PayrollLOPWhereUniqueInput;
};
export type PayrollLOPDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLOPWhereInput;
    limit?: number;
};
export type PayrollLOP$attendanceArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.AttendanceSelect<ExtArgs> | null;
    omit?: Prisma.AttendanceOmit<ExtArgs> | null;
    include?: Prisma.AttendanceInclude<ExtArgs> | null;
    where?: Prisma.AttendanceWhereInput;
};
export type PayrollLOP$leaveRequestArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaveRequestSelect<ExtArgs> | null;
    omit?: Prisma.LeaveRequestOmit<ExtArgs> | null;
    include?: Prisma.LeaveRequestInclude<ExtArgs> | null;
    where?: Prisma.LeaveRequestWhereInput;
};
export type PayrollLOPDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLOPSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLOPOmit<ExtArgs> | null;
    include?: Prisma.PayrollLOPInclude<ExtArgs> | null;
};
