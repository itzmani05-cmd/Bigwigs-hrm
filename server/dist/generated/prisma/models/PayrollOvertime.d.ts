import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollOvertimeModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollOvertimePayload>;
export type AggregatePayrollOvertime = {
    _count: PayrollOvertimeCountAggregateOutputType | null;
    _avg: PayrollOvertimeAvgAggregateOutputType | null;
    _sum: PayrollOvertimeSumAggregateOutputType | null;
    _min: PayrollOvertimeMinAggregateOutputType | null;
    _max: PayrollOvertimeMaxAggregateOutputType | null;
};
export type PayrollOvertimeAvgAggregateOutputType = {
    hours: runtime.Decimal | null;
    ratePerHour: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollOvertimeSumAggregateOutputType = {
    hours: runtime.Decimal | null;
    ratePerHour: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollOvertimeMinAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    payrollItemId: string | null;
    overtimeDate: Date | null;
    hours: runtime.Decimal | null;
    ratePerHour: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    isApproved: boolean | null;
    reason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollOvertimeMaxAggregateOutputType = {
    id: string | null;
    employeeId: string | null;
    payrollItemId: string | null;
    overtimeDate: Date | null;
    hours: runtime.Decimal | null;
    ratePerHour: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    isApproved: boolean | null;
    reason: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollOvertimeCountAggregateOutputType = {
    id: number;
    employeeId: number;
    payrollItemId: number;
    overtimeDate: number;
    hours: number;
    ratePerHour: number;
    amount: number;
    isApproved: number;
    reason: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayrollOvertimeAvgAggregateInputType = {
    hours?: true;
    ratePerHour?: true;
    amount?: true;
};
export type PayrollOvertimeSumAggregateInputType = {
    hours?: true;
    ratePerHour?: true;
    amount?: true;
};
export type PayrollOvertimeMinAggregateInputType = {
    id?: true;
    employeeId?: true;
    payrollItemId?: true;
    overtimeDate?: true;
    hours?: true;
    ratePerHour?: true;
    amount?: true;
    isApproved?: true;
    reason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollOvertimeMaxAggregateInputType = {
    id?: true;
    employeeId?: true;
    payrollItemId?: true;
    overtimeDate?: true;
    hours?: true;
    ratePerHour?: true;
    amount?: true;
    isApproved?: true;
    reason?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollOvertimeCountAggregateInputType = {
    id?: true;
    employeeId?: true;
    payrollItemId?: true;
    overtimeDate?: true;
    hours?: true;
    ratePerHour?: true;
    amount?: true;
    isApproved?: true;
    reason?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayrollOvertimeAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollOvertimeWhereInput;
    orderBy?: Prisma.PayrollOvertimeOrderByWithRelationInput | Prisma.PayrollOvertimeOrderByWithRelationInput[];
    cursor?: Prisma.PayrollOvertimeWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollOvertimeCountAggregateInputType;
    _avg?: PayrollOvertimeAvgAggregateInputType;
    _sum?: PayrollOvertimeSumAggregateInputType;
    _min?: PayrollOvertimeMinAggregateInputType;
    _max?: PayrollOvertimeMaxAggregateInputType;
};
export type GetPayrollOvertimeAggregateType<T extends PayrollOvertimeAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollOvertime]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollOvertime[P]> : Prisma.GetScalarType<T[P], AggregatePayrollOvertime[P]>;
};
export type PayrollOvertimeGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollOvertimeWhereInput;
    orderBy?: Prisma.PayrollOvertimeOrderByWithAggregationInput | Prisma.PayrollOvertimeOrderByWithAggregationInput[];
    by: Prisma.PayrollOvertimeScalarFieldEnum[] | Prisma.PayrollOvertimeScalarFieldEnum;
    having?: Prisma.PayrollOvertimeScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollOvertimeCountAggregateInputType | true;
    _avg?: PayrollOvertimeAvgAggregateInputType;
    _sum?: PayrollOvertimeSumAggregateInputType;
    _min?: PayrollOvertimeMinAggregateInputType;
    _max?: PayrollOvertimeMaxAggregateInputType;
};
export type PayrollOvertimeGroupByOutputType = {
    id: string;
    employeeId: string;
    payrollItemId: string | null;
    overtimeDate: Date;
    hours: runtime.Decimal;
    ratePerHour: runtime.Decimal;
    amount: runtime.Decimal;
    isApproved: boolean;
    reason: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayrollOvertimeCountAggregateOutputType | null;
    _avg: PayrollOvertimeAvgAggregateOutputType | null;
    _sum: PayrollOvertimeSumAggregateOutputType | null;
    _min: PayrollOvertimeMinAggregateOutputType | null;
    _max: PayrollOvertimeMaxAggregateOutputType | null;
};
export type GetPayrollOvertimeGroupByPayload<T extends PayrollOvertimeGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollOvertimeGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollOvertimeGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollOvertimeGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollOvertimeGroupByOutputType[P]>;
}>>;
export type PayrollOvertimeWhereInput = {
    AND?: Prisma.PayrollOvertimeWhereInput | Prisma.PayrollOvertimeWhereInput[];
    OR?: Prisma.PayrollOvertimeWhereInput[];
    NOT?: Prisma.PayrollOvertimeWhereInput | Prisma.PayrollOvertimeWhereInput[];
    id?: Prisma.UuidFilter<"PayrollOvertime"> | string;
    employeeId?: Prisma.UuidFilter<"PayrollOvertime"> | string;
    payrollItemId?: Prisma.UuidNullableFilter<"PayrollOvertime"> | string | null;
    overtimeDate?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    hours?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFilter<"PayrollOvertime"> | boolean;
    reason?: Prisma.StringNullableFilter<"PayrollOvertime"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemNullableScalarRelationFilter, Prisma.PayrollItemWhereInput> | null;
};
export type PayrollOvertimeOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrderInput | Prisma.SortOrder;
    overtimeDate?: Prisma.SortOrder;
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isApproved?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    employee?: Prisma.EmployeeOrderByWithRelationInput;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
};
export type PayrollOvertimeWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollOvertimeWhereInput | Prisma.PayrollOvertimeWhereInput[];
    OR?: Prisma.PayrollOvertimeWhereInput[];
    NOT?: Prisma.PayrollOvertimeWhereInput | Prisma.PayrollOvertimeWhereInput[];
    employeeId?: Prisma.UuidFilter<"PayrollOvertime"> | string;
    payrollItemId?: Prisma.UuidNullableFilter<"PayrollOvertime"> | string | null;
    overtimeDate?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    hours?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFilter<"PayrollOvertime"> | boolean;
    reason?: Prisma.StringNullableFilter<"PayrollOvertime"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    employee?: Prisma.XOR<Prisma.EmployeeScalarRelationFilter, Prisma.EmployeeWhereInput>;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemNullableScalarRelationFilter, Prisma.PayrollItemWhereInput> | null;
}, "id">;
export type PayrollOvertimeOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrderInput | Prisma.SortOrder;
    overtimeDate?: Prisma.SortOrder;
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isApproved?: Prisma.SortOrder;
    reason?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollOvertimeCountOrderByAggregateInput;
    _avg?: Prisma.PayrollOvertimeAvgOrderByAggregateInput;
    _max?: Prisma.PayrollOvertimeMaxOrderByAggregateInput;
    _min?: Prisma.PayrollOvertimeMinOrderByAggregateInput;
    _sum?: Prisma.PayrollOvertimeSumOrderByAggregateInput;
};
export type PayrollOvertimeScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollOvertimeScalarWhereWithAggregatesInput | Prisma.PayrollOvertimeScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollOvertimeScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollOvertimeScalarWhereWithAggregatesInput | Prisma.PayrollOvertimeScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollOvertime"> | string;
    employeeId?: Prisma.UuidWithAggregatesFilter<"PayrollOvertime"> | string;
    payrollItemId?: Prisma.UuidNullableWithAggregatesFilter<"PayrollOvertime"> | string | null;
    overtimeDate?: Prisma.DateTimeWithAggregatesFilter<"PayrollOvertime"> | Date | string;
    hours?: Prisma.DecimalWithAggregatesFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalWithAggregatesFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolWithAggregatesFilter<"PayrollOvertime"> | boolean;
    reason?: Prisma.StringNullableWithAggregatesFilter<"PayrollOvertime"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollOvertime"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollOvertime"> | Date | string;
};
export type PayrollOvertimeCreateInput = {
    id?: string;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutPayrollOvertimeInput;
    payrollItem?: Prisma.PayrollItemCreateNestedOneWithoutOvertimeEntriesInput;
};
export type PayrollOvertimeUncheckedCreateInput = {
    id?: string;
    employeeId: string;
    payrollItemId?: string | null;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutPayrollOvertimeNestedInput;
    payrollItem?: Prisma.PayrollItemUpdateOneWithoutOvertimeEntriesNestedInput;
};
export type PayrollOvertimeUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeCreateManyInput = {
    id?: string;
    employeeId: string;
    payrollItemId?: string | null;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeListRelationFilter = {
    every?: Prisma.PayrollOvertimeWhereInput;
    some?: Prisma.PayrollOvertimeWhereInput;
    none?: Prisma.PayrollOvertimeWhereInput;
};
export type PayrollOvertimeOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollOvertimeCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    overtimeDate?: Prisma.SortOrder;
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isApproved?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollOvertimeAvgOrderByAggregateInput = {
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollOvertimeMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    overtimeDate?: Prisma.SortOrder;
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isApproved?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollOvertimeMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    employeeId?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    overtimeDate?: Prisma.SortOrder;
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    isApproved?: Prisma.SortOrder;
    reason?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollOvertimeSumOrderByAggregateInput = {
    hours?: Prisma.SortOrder;
    ratePerHour?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollOvertimeCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput> | Prisma.PayrollOvertimeCreateWithoutEmployeeInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput | Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyEmployeeInputEnvelope;
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
};
export type PayrollOvertimeUncheckedCreateNestedManyWithoutEmployeeInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput> | Prisma.PayrollOvertimeCreateWithoutEmployeeInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput | Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyEmployeeInputEnvelope;
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
};
export type PayrollOvertimeUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput> | Prisma.PayrollOvertimeCreateWithoutEmployeeInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput | Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyEmployeeInputEnvelope;
    set?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    disconnect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    delete?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    update?: Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.PayrollOvertimeUpdateManyWithWhereWithoutEmployeeInput | Prisma.PayrollOvertimeUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
};
export type PayrollOvertimeUncheckedUpdateManyWithoutEmployeeNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput> | Prisma.PayrollOvertimeCreateWithoutEmployeeInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput | Prisma.PayrollOvertimeCreateOrConnectWithoutEmployeeInput[];
    upsert?: Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutEmployeeInput | Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutEmployeeInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyEmployeeInputEnvelope;
    set?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    disconnect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    delete?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    update?: Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutEmployeeInput | Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutEmployeeInput[];
    updateMany?: Prisma.PayrollOvertimeUpdateManyWithWhereWithoutEmployeeInput | Prisma.PayrollOvertimeUpdateManyWithWhereWithoutEmployeeInput[];
    deleteMany?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
};
export type PayrollOvertimeCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollOvertimeCreateWithoutPayrollItemInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
};
export type PayrollOvertimeUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollOvertimeCreateWithoutPayrollItemInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
};
export type PayrollOvertimeUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollOvertimeCreateWithoutPayrollItemInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    disconnect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    delete?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    update?: Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollOvertimeUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollOvertimeUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
};
export type PayrollOvertimeUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollOvertimeCreateWithoutPayrollItemInput[] | Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollOvertimeCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollOvertimeUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollOvertimeCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    disconnect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    delete?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    connect?: Prisma.PayrollOvertimeWhereUniqueInput | Prisma.PayrollOvertimeWhereUniqueInput[];
    update?: Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollOvertimeUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollOvertimeUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollOvertimeUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
};
export type PayrollOvertimeCreateWithoutEmployeeInput = {
    id?: string;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    payrollItem?: Prisma.PayrollItemCreateNestedOneWithoutOvertimeEntriesInput;
};
export type PayrollOvertimeUncheckedCreateWithoutEmployeeInput = {
    id?: string;
    payrollItemId?: string | null;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeCreateOrConnectWithoutEmployeeInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput>;
};
export type PayrollOvertimeCreateManyEmployeeInputEnvelope = {
    data: Prisma.PayrollOvertimeCreateManyEmployeeInput | Prisma.PayrollOvertimeCreateManyEmployeeInput[];
    skipDuplicates?: boolean;
};
export type PayrollOvertimeUpsertWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollOvertimeUpdateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedUpdateWithoutEmployeeInput>;
    create: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedCreateWithoutEmployeeInput>;
};
export type PayrollOvertimeUpdateWithWhereUniqueWithoutEmployeeInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateWithoutEmployeeInput, Prisma.PayrollOvertimeUncheckedUpdateWithoutEmployeeInput>;
};
export type PayrollOvertimeUpdateManyWithWhereWithoutEmployeeInput = {
    where: Prisma.PayrollOvertimeScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateManyMutationInput, Prisma.PayrollOvertimeUncheckedUpdateManyWithoutEmployeeInput>;
};
export type PayrollOvertimeScalarWhereInput = {
    AND?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
    OR?: Prisma.PayrollOvertimeScalarWhereInput[];
    NOT?: Prisma.PayrollOvertimeScalarWhereInput | Prisma.PayrollOvertimeScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollOvertime"> | string;
    employeeId?: Prisma.UuidFilter<"PayrollOvertime"> | string;
    payrollItemId?: Prisma.UuidNullableFilter<"PayrollOvertime"> | string | null;
    overtimeDate?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    hours?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollOvertime"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFilter<"PayrollOvertime"> | boolean;
    reason?: Prisma.StringNullableFilter<"PayrollOvertime"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollOvertime"> | Date | string;
};
export type PayrollOvertimeCreateWithoutPayrollItemInput = {
    id?: string;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    employee: Prisma.EmployeeCreateNestedOneWithoutPayrollOvertimeInput;
};
export type PayrollOvertimeUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    employeeId: string;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollOvertimeCreateManyPayrollItemInputEnvelope = {
    data: Prisma.PayrollOvertimeCreateManyPayrollItemInput | Prisma.PayrollOvertimeCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type PayrollOvertimeUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollOvertimeUpdateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollOvertimeCreateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollOvertimeUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateWithoutPayrollItemInput, Prisma.PayrollOvertimeUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollOvertimeUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.PayrollOvertimeScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateManyMutationInput, Prisma.PayrollOvertimeUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type PayrollOvertimeCreateManyEmployeeInput = {
    id?: string;
    payrollItemId?: string | null;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneWithoutOvertimeEntriesNestedInput;
};
export type PayrollOvertimeUncheckedUpdateWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeUncheckedUpdateManyWithoutEmployeeInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeCreateManyPayrollItemInput = {
    id?: string;
    employeeId: string;
    overtimeDate: Date | string;
    hours: runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: boolean;
    reason?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollOvertimeUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    employee?: Prisma.EmployeeUpdateOneRequiredWithoutPayrollOvertimeNestedInput;
};
export type PayrollOvertimeUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    employeeId?: Prisma.StringFieldUpdateOperationsInput | string;
    overtimeDate?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hours?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    ratePerHour?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    isApproved?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    reason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollOvertimeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    payrollItemId?: boolean;
    overtimeDate?: boolean;
    hours?: boolean;
    ratePerHour?: boolean;
    amount?: boolean;
    isApproved?: boolean;
    reason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
}, ExtArgs["result"]["payrollOvertime"]>;
export type PayrollOvertimeSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    payrollItemId?: boolean;
    overtimeDate?: boolean;
    hours?: boolean;
    ratePerHour?: boolean;
    amount?: boolean;
    isApproved?: boolean;
    reason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
}, ExtArgs["result"]["payrollOvertime"]>;
export type PayrollOvertimeSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    employeeId?: boolean;
    payrollItemId?: boolean;
    overtimeDate?: boolean;
    hours?: boolean;
    ratePerHour?: boolean;
    amount?: boolean;
    isApproved?: boolean;
    reason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
}, ExtArgs["result"]["payrollOvertime"]>;
export type PayrollOvertimeSelectScalar = {
    id?: boolean;
    employeeId?: boolean;
    payrollItemId?: boolean;
    overtimeDate?: boolean;
    hours?: boolean;
    ratePerHour?: boolean;
    amount?: boolean;
    isApproved?: boolean;
    reason?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayrollOvertimeOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "employeeId" | "payrollItemId" | "overtimeDate" | "hours" | "ratePerHour" | "amount" | "isApproved" | "reason" | "createdAt" | "updatedAt", ExtArgs["result"]["payrollOvertime"]>;
export type PayrollOvertimeInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
};
export type PayrollOvertimeIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
};
export type PayrollOvertimeIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    employee?: boolean | Prisma.EmployeeDefaultArgs<ExtArgs>;
    payrollItem?: boolean | Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>;
};
export type $PayrollOvertimePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollOvertime";
    objects: {
        employee: Prisma.$EmployeePayload<ExtArgs>;
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        employeeId: string;
        payrollItemId: string | null;
        overtimeDate: Date;
        hours: runtime.Decimal;
        ratePerHour: runtime.Decimal;
        amount: runtime.Decimal;
        isApproved: boolean;
        reason: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payrollOvertime"]>;
    composites: {};
};
export type PayrollOvertimeGetPayload<S extends boolean | null | undefined | PayrollOvertimeDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload, S>;
export type PayrollOvertimeCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollOvertimeFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollOvertimeCountAggregateInputType | true;
};
export interface PayrollOvertimeDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollOvertime'];
        meta: {
            name: 'PayrollOvertime';
        };
    };
    findUnique<T extends PayrollOvertimeFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollOvertimeFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollOvertimeFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollOvertimeFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollOvertimeFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollOvertimeCreateArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollOvertimeCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollOvertimeCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollOvertimeDeleteArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollOvertimeUpdateArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollOvertimeDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollOvertimeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollOvertimeUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollOvertimeUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollOvertimeUpsertArgs>(args: Prisma.SelectSubset<T, PayrollOvertimeUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollOvertimeClient<runtime.Types.Result.GetResult<Prisma.$PayrollOvertimePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollOvertimeCountArgs>(args?: Prisma.Subset<T, PayrollOvertimeCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollOvertimeCountAggregateOutputType> : number>;
    aggregate<T extends PayrollOvertimeAggregateArgs>(args: Prisma.Subset<T, PayrollOvertimeAggregateArgs>): Prisma.PrismaPromise<GetPayrollOvertimeAggregateType<T>>;
    groupBy<T extends PayrollOvertimeGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollOvertimeGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollOvertimeGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollOvertimeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollOvertimeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollOvertimeFieldRefs;
}
export interface Prisma__PayrollOvertimeClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    employee<T extends Prisma.EmployeeDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EmployeeDefaultArgs<ExtArgs>>): Prisma.Prisma__EmployeeClient<runtime.Types.Result.GetResult<Prisma.$EmployeePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    payrollItem<T extends Prisma.PayrollOvertime$payrollItemArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollOvertime$payrollItemArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollOvertimeFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollOvertime", 'String'>;
    readonly employeeId: Prisma.FieldRef<"PayrollOvertime", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollOvertime", 'String'>;
    readonly overtimeDate: Prisma.FieldRef<"PayrollOvertime", 'DateTime'>;
    readonly hours: Prisma.FieldRef<"PayrollOvertime", 'Decimal'>;
    readonly ratePerHour: Prisma.FieldRef<"PayrollOvertime", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"PayrollOvertime", 'Decimal'>;
    readonly isApproved: Prisma.FieldRef<"PayrollOvertime", 'Boolean'>;
    readonly reason: Prisma.FieldRef<"PayrollOvertime", 'String'>;
    readonly createdAt: Prisma.FieldRef<"PayrollOvertime", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PayrollOvertime", 'DateTime'>;
}
export type PayrollOvertimeFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where: Prisma.PayrollOvertimeWhereUniqueInput;
};
export type PayrollOvertimeFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where: Prisma.PayrollOvertimeWhereUniqueInput;
};
export type PayrollOvertimeFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where?: Prisma.PayrollOvertimeWhereInput;
    orderBy?: Prisma.PayrollOvertimeOrderByWithRelationInput | Prisma.PayrollOvertimeOrderByWithRelationInput[];
    cursor?: Prisma.PayrollOvertimeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollOvertimeScalarFieldEnum | Prisma.PayrollOvertimeScalarFieldEnum[];
};
export type PayrollOvertimeFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where?: Prisma.PayrollOvertimeWhereInput;
    orderBy?: Prisma.PayrollOvertimeOrderByWithRelationInput | Prisma.PayrollOvertimeOrderByWithRelationInput[];
    cursor?: Prisma.PayrollOvertimeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollOvertimeScalarFieldEnum | Prisma.PayrollOvertimeScalarFieldEnum[];
};
export type PayrollOvertimeFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where?: Prisma.PayrollOvertimeWhereInput;
    orderBy?: Prisma.PayrollOvertimeOrderByWithRelationInput | Prisma.PayrollOvertimeOrderByWithRelationInput[];
    cursor?: Prisma.PayrollOvertimeWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollOvertimeScalarFieldEnum | Prisma.PayrollOvertimeScalarFieldEnum[];
};
export type PayrollOvertimeCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollOvertimeCreateInput, Prisma.PayrollOvertimeUncheckedCreateInput>;
};
export type PayrollOvertimeCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollOvertimeCreateManyInput | Prisma.PayrollOvertimeCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollOvertimeCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    data: Prisma.PayrollOvertimeCreateManyInput | Prisma.PayrollOvertimeCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollOvertimeIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollOvertimeUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateInput, Prisma.PayrollOvertimeUncheckedUpdateInput>;
    where: Prisma.PayrollOvertimeWhereUniqueInput;
};
export type PayrollOvertimeUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateManyMutationInput, Prisma.PayrollOvertimeUncheckedUpdateManyInput>;
    where?: Prisma.PayrollOvertimeWhereInput;
    limit?: number;
};
export type PayrollOvertimeUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollOvertimeUpdateManyMutationInput, Prisma.PayrollOvertimeUncheckedUpdateManyInput>;
    where?: Prisma.PayrollOvertimeWhereInput;
    limit?: number;
    include?: Prisma.PayrollOvertimeIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollOvertimeUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where: Prisma.PayrollOvertimeWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollOvertimeCreateInput, Prisma.PayrollOvertimeUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollOvertimeUpdateInput, Prisma.PayrollOvertimeUncheckedUpdateInput>;
};
export type PayrollOvertimeDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
    where: Prisma.PayrollOvertimeWhereUniqueInput;
};
export type PayrollOvertimeDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollOvertimeWhereInput;
    limit?: number;
};
export type PayrollOvertime$payrollItemArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollItemSelect<ExtArgs> | null;
    omit?: Prisma.PayrollItemOmit<ExtArgs> | null;
    include?: Prisma.PayrollItemInclude<ExtArgs> | null;
    where?: Prisma.PayrollItemWhereInput;
};
export type PayrollOvertimeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollOvertimeSelect<ExtArgs> | null;
    omit?: Prisma.PayrollOvertimeOmit<ExtArgs> | null;
    include?: Prisma.PayrollOvertimeInclude<ExtArgs> | null;
};
