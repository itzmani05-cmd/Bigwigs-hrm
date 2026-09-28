import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollRunModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollRunPayload>;
export type AggregatePayrollRun = {
    _count: PayrollRunCountAggregateOutputType | null;
    _avg: PayrollRunAvgAggregateOutputType | null;
    _sum: PayrollRunSumAggregateOutputType | null;
    _min: PayrollRunMinAggregateOutputType | null;
    _max: PayrollRunMaxAggregateOutputType | null;
};
export type PayrollRunAvgAggregateOutputType = {
    payrollMonth: number | null;
    payrollYear: number | null;
};
export type PayrollRunSumAggregateOutputType = {
    payrollMonth: number | null;
    payrollYear: number | null;
};
export type PayrollRunMinAggregateOutputType = {
    id: string | null;
    payrollMonth: number | null;
    payrollYear: number | null;
    periodStart: Date | null;
    periodEnd: Date | null;
    payDate: Date | null;
    status: $Enums.PayrollRunStatus | null;
    lopCalculationMethod: $Enums.LOPCalculationMethod | null;
    statutoryRuleVersion: string | null;
    calculatedAt: Date | null;
    approvedAt: Date | null;
    finalizedAt: Date | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollRunMaxAggregateOutputType = {
    id: string | null;
    payrollMonth: number | null;
    payrollYear: number | null;
    periodStart: Date | null;
    periodEnd: Date | null;
    payDate: Date | null;
    status: $Enums.PayrollRunStatus | null;
    lopCalculationMethod: $Enums.LOPCalculationMethod | null;
    statutoryRuleVersion: string | null;
    calculatedAt: Date | null;
    approvedAt: Date | null;
    finalizedAt: Date | null;
    notes: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type PayrollRunCountAggregateOutputType = {
    id: number;
    payrollMonth: number;
    payrollYear: number;
    periodStart: number;
    periodEnd: number;
    payDate: number;
    status: number;
    lopCalculationMethod: number;
    statutoryRuleVersion: number;
    calculatedAt: number;
    approvedAt: number;
    finalizedAt: number;
    notes: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type PayrollRunAvgAggregateInputType = {
    payrollMonth?: true;
    payrollYear?: true;
};
export type PayrollRunSumAggregateInputType = {
    payrollMonth?: true;
    payrollYear?: true;
};
export type PayrollRunMinAggregateInputType = {
    id?: true;
    payrollMonth?: true;
    payrollYear?: true;
    periodStart?: true;
    periodEnd?: true;
    payDate?: true;
    status?: true;
    lopCalculationMethod?: true;
    statutoryRuleVersion?: true;
    calculatedAt?: true;
    approvedAt?: true;
    finalizedAt?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollRunMaxAggregateInputType = {
    id?: true;
    payrollMonth?: true;
    payrollYear?: true;
    periodStart?: true;
    periodEnd?: true;
    payDate?: true;
    status?: true;
    lopCalculationMethod?: true;
    statutoryRuleVersion?: true;
    calculatedAt?: true;
    approvedAt?: true;
    finalizedAt?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type PayrollRunCountAggregateInputType = {
    id?: true;
    payrollMonth?: true;
    payrollYear?: true;
    periodStart?: true;
    periodEnd?: true;
    payDate?: true;
    status?: true;
    lopCalculationMethod?: true;
    statutoryRuleVersion?: true;
    calculatedAt?: true;
    approvedAt?: true;
    finalizedAt?: true;
    notes?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type PayrollRunAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollRunWhereInput;
    orderBy?: Prisma.PayrollRunOrderByWithRelationInput | Prisma.PayrollRunOrderByWithRelationInput[];
    cursor?: Prisma.PayrollRunWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollRunCountAggregateInputType;
    _avg?: PayrollRunAvgAggregateInputType;
    _sum?: PayrollRunSumAggregateInputType;
    _min?: PayrollRunMinAggregateInputType;
    _max?: PayrollRunMaxAggregateInputType;
};
export type GetPayrollRunAggregateType<T extends PayrollRunAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollRun]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollRun[P]> : Prisma.GetScalarType<T[P], AggregatePayrollRun[P]>;
};
export type PayrollRunGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollRunWhereInput;
    orderBy?: Prisma.PayrollRunOrderByWithAggregationInput | Prisma.PayrollRunOrderByWithAggregationInput[];
    by: Prisma.PayrollRunScalarFieldEnum[] | Prisma.PayrollRunScalarFieldEnum;
    having?: Prisma.PayrollRunScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollRunCountAggregateInputType | true;
    _avg?: PayrollRunAvgAggregateInputType;
    _sum?: PayrollRunSumAggregateInputType;
    _min?: PayrollRunMinAggregateInputType;
    _max?: PayrollRunMaxAggregateInputType;
};
export type PayrollRunGroupByOutputType = {
    id: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date;
    periodEnd: Date;
    payDate: Date | null;
    status: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion: string | null;
    calculatedAt: Date | null;
    approvedAt: Date | null;
    finalizedAt: Date | null;
    notes: string | null;
    createdAt: Date;
    updatedAt: Date;
    _count: PayrollRunCountAggregateOutputType | null;
    _avg: PayrollRunAvgAggregateOutputType | null;
    _sum: PayrollRunSumAggregateOutputType | null;
    _min: PayrollRunMinAggregateOutputType | null;
    _max: PayrollRunMaxAggregateOutputType | null;
};
export type GetPayrollRunGroupByPayload<T extends PayrollRunGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollRunGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollRunGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollRunGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollRunGroupByOutputType[P]>;
}>>;
export type PayrollRunWhereInput = {
    AND?: Prisma.PayrollRunWhereInput | Prisma.PayrollRunWhereInput[];
    OR?: Prisma.PayrollRunWhereInput[];
    NOT?: Prisma.PayrollRunWhereInput | Prisma.PayrollRunWhereInput[];
    id?: Prisma.UuidFilter<"PayrollRun"> | string;
    payrollMonth?: Prisma.IntFilter<"PayrollRun"> | number;
    payrollYear?: Prisma.IntFilter<"PayrollRun"> | number;
    periodStart?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    periodEnd?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    payDate?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFilter<"PayrollRun"> | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFilter<"PayrollRun"> | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.StringNullableFilter<"PayrollRun"> | string | null;
    calculatedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    approvedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    finalizedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    notes?: Prisma.StringNullableFilter<"PayrollRun"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    items?: Prisma.PayrollItemListRelationFilter;
};
export type PayrollRunOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
    periodStart?: Prisma.SortOrder;
    periodEnd?: Prisma.SortOrder;
    payDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lopCalculationMethod?: Prisma.SortOrder;
    statutoryRuleVersion?: Prisma.SortOrderInput | Prisma.SortOrder;
    calculatedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    approvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    finalizedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    items?: Prisma.PayrollItemOrderByRelationAggregateInput;
};
export type PayrollRunWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    payrollMonth_payrollYear?: Prisma.PayrollRunPayrollMonthPayrollYearCompoundUniqueInput;
    AND?: Prisma.PayrollRunWhereInput | Prisma.PayrollRunWhereInput[];
    OR?: Prisma.PayrollRunWhereInput[];
    NOT?: Prisma.PayrollRunWhereInput | Prisma.PayrollRunWhereInput[];
    payrollMonth?: Prisma.IntFilter<"PayrollRun"> | number;
    payrollYear?: Prisma.IntFilter<"PayrollRun"> | number;
    periodStart?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    periodEnd?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    payDate?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFilter<"PayrollRun"> | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFilter<"PayrollRun"> | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.StringNullableFilter<"PayrollRun"> | string | null;
    calculatedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    approvedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    finalizedAt?: Prisma.DateTimeNullableFilter<"PayrollRun"> | Date | string | null;
    notes?: Prisma.StringNullableFilter<"PayrollRun"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PayrollRun"> | Date | string;
    items?: Prisma.PayrollItemListRelationFilter;
}, "id" | "payrollMonth_payrollYear">;
export type PayrollRunOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
    periodStart?: Prisma.SortOrder;
    periodEnd?: Prisma.SortOrder;
    payDate?: Prisma.SortOrderInput | Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lopCalculationMethod?: Prisma.SortOrder;
    statutoryRuleVersion?: Prisma.SortOrderInput | Prisma.SortOrder;
    calculatedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    approvedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    finalizedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    notes?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollRunCountOrderByAggregateInput;
    _avg?: Prisma.PayrollRunAvgOrderByAggregateInput;
    _max?: Prisma.PayrollRunMaxOrderByAggregateInput;
    _min?: Prisma.PayrollRunMinOrderByAggregateInput;
    _sum?: Prisma.PayrollRunSumOrderByAggregateInput;
};
export type PayrollRunScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollRunScalarWhereWithAggregatesInput | Prisma.PayrollRunScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollRunScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollRunScalarWhereWithAggregatesInput | Prisma.PayrollRunScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollRun"> | string;
    payrollMonth?: Prisma.IntWithAggregatesFilter<"PayrollRun"> | number;
    payrollYear?: Prisma.IntWithAggregatesFilter<"PayrollRun"> | number;
    periodStart?: Prisma.DateTimeWithAggregatesFilter<"PayrollRun"> | Date | string;
    periodEnd?: Prisma.DateTimeWithAggregatesFilter<"PayrollRun"> | Date | string;
    payDate?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollRun"> | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusWithAggregatesFilter<"PayrollRun"> | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodWithAggregatesFilter<"PayrollRun"> | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.StringNullableWithAggregatesFilter<"PayrollRun"> | string | null;
    calculatedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollRun"> | Date | string | null;
    approvedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollRun"> | Date | string | null;
    finalizedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"PayrollRun"> | Date | string | null;
    notes?: Prisma.StringNullableWithAggregatesFilter<"PayrollRun"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollRun"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollRun"> | Date | string;
};
export type PayrollRunCreateInput = {
    id?: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date | string;
    periodEnd: Date | string;
    payDate?: Date | string | null;
    status?: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: string | null;
    calculatedAt?: Date | string | null;
    approvedAt?: Date | string | null;
    finalizedAt?: Date | string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    items?: Prisma.PayrollItemCreateNestedManyWithoutPayrollRunInput;
};
export type PayrollRunUncheckedCreateInput = {
    id?: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date | string;
    periodEnd: Date | string;
    payDate?: Date | string | null;
    status?: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: string | null;
    calculatedAt?: Date | string | null;
    approvedAt?: Date | string | null;
    finalizedAt?: Date | string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    items?: Prisma.PayrollItemUncheckedCreateNestedManyWithoutPayrollRunInput;
};
export type PayrollRunUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.PayrollItemUpdateManyWithoutPayrollRunNestedInput;
};
export type PayrollRunUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.PayrollItemUncheckedUpdateManyWithoutPayrollRunNestedInput;
};
export type PayrollRunCreateManyInput = {
    id?: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date | string;
    periodEnd: Date | string;
    payDate?: Date | string | null;
    status?: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: string | null;
    calculatedAt?: Date | string | null;
    approvedAt?: Date | string | null;
    finalizedAt?: Date | string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollRunUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollRunUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollRunPayrollMonthPayrollYearCompoundUniqueInput = {
    payrollMonth: number;
    payrollYear: number;
};
export type PayrollRunCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
    periodStart?: Prisma.SortOrder;
    periodEnd?: Prisma.SortOrder;
    payDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lopCalculationMethod?: Prisma.SortOrder;
    statutoryRuleVersion?: Prisma.SortOrder;
    calculatedAt?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    finalizedAt?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollRunAvgOrderByAggregateInput = {
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
};
export type PayrollRunMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
    periodStart?: Prisma.SortOrder;
    periodEnd?: Prisma.SortOrder;
    payDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lopCalculationMethod?: Prisma.SortOrder;
    statutoryRuleVersion?: Prisma.SortOrder;
    calculatedAt?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    finalizedAt?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollRunMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
    periodStart?: Prisma.SortOrder;
    periodEnd?: Prisma.SortOrder;
    payDate?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    lopCalculationMethod?: Prisma.SortOrder;
    statutoryRuleVersion?: Prisma.SortOrder;
    calculatedAt?: Prisma.SortOrder;
    approvedAt?: Prisma.SortOrder;
    finalizedAt?: Prisma.SortOrder;
    notes?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type PayrollRunSumOrderByAggregateInput = {
    payrollMonth?: Prisma.SortOrder;
    payrollYear?: Prisma.SortOrder;
};
export type PayrollRunScalarRelationFilter = {
    is?: Prisma.PayrollRunWhereInput;
    isNot?: Prisma.PayrollRunWhereInput;
};
export type EnumPayrollRunStatusFieldUpdateOperationsInput = {
    set?: $Enums.PayrollRunStatus;
};
export type EnumLOPCalculationMethodFieldUpdateOperationsInput = {
    set?: $Enums.LOPCalculationMethod;
};
export type PayrollRunCreateNestedOneWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.PayrollRunCreateWithoutItemsInput, Prisma.PayrollRunUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.PayrollRunCreateOrConnectWithoutItemsInput;
    connect?: Prisma.PayrollRunWhereUniqueInput;
};
export type PayrollRunUpdateOneRequiredWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollRunCreateWithoutItemsInput, Prisma.PayrollRunUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.PayrollRunCreateOrConnectWithoutItemsInput;
    upsert?: Prisma.PayrollRunUpsertWithoutItemsInput;
    connect?: Prisma.PayrollRunWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PayrollRunUpdateToOneWithWhereWithoutItemsInput, Prisma.PayrollRunUpdateWithoutItemsInput>, Prisma.PayrollRunUncheckedUpdateWithoutItemsInput>;
};
export type PayrollRunCreateWithoutItemsInput = {
    id?: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date | string;
    periodEnd: Date | string;
    payDate?: Date | string | null;
    status?: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: string | null;
    calculatedAt?: Date | string | null;
    approvedAt?: Date | string | null;
    finalizedAt?: Date | string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollRunUncheckedCreateWithoutItemsInput = {
    id?: string;
    payrollMonth: number;
    payrollYear: number;
    periodStart: Date | string;
    periodEnd: Date | string;
    payDate?: Date | string | null;
    status?: $Enums.PayrollRunStatus;
    lopCalculationMethod: $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: string | null;
    calculatedAt?: Date | string | null;
    approvedAt?: Date | string | null;
    finalizedAt?: Date | string | null;
    notes?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PayrollRunCreateOrConnectWithoutItemsInput = {
    where: Prisma.PayrollRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollRunCreateWithoutItemsInput, Prisma.PayrollRunUncheckedCreateWithoutItemsInput>;
};
export type PayrollRunUpsertWithoutItemsInput = {
    update: Prisma.XOR<Prisma.PayrollRunUpdateWithoutItemsInput, Prisma.PayrollRunUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.PayrollRunCreateWithoutItemsInput, Prisma.PayrollRunUncheckedCreateWithoutItemsInput>;
    where?: Prisma.PayrollRunWhereInput;
};
export type PayrollRunUpdateToOneWithWhereWithoutItemsInput = {
    where?: Prisma.PayrollRunWhereInput;
    data: Prisma.XOR<Prisma.PayrollRunUpdateWithoutItemsInput, Prisma.PayrollRunUncheckedUpdateWithoutItemsInput>;
};
export type PayrollRunUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollRunUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollMonth?: Prisma.IntFieldUpdateOperationsInput | number;
    payrollYear?: Prisma.IntFieldUpdateOperationsInput | number;
    periodStart?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    periodEnd?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payDate?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    status?: Prisma.EnumPayrollRunStatusFieldUpdateOperationsInput | $Enums.PayrollRunStatus;
    lopCalculationMethod?: Prisma.EnumLOPCalculationMethodFieldUpdateOperationsInput | $Enums.LOPCalculationMethod;
    statutoryRuleVersion?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    calculatedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    approvedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    finalizedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    notes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollRunCountOutputType = {
    items: number;
};
export type PayrollRunCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | PayrollRunCountOutputTypeCountItemsArgs;
};
export type PayrollRunCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunCountOutputTypeSelect<ExtArgs> | null;
};
export type PayrollRunCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollItemWhereInput;
};
export type PayrollRunSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollMonth?: boolean;
    payrollYear?: boolean;
    periodStart?: boolean;
    periodEnd?: boolean;
    payDate?: boolean;
    status?: boolean;
    lopCalculationMethod?: boolean;
    statutoryRuleVersion?: boolean;
    calculatedAt?: boolean;
    approvedAt?: boolean;
    finalizedAt?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    items?: boolean | Prisma.PayrollRun$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PayrollRunCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollRun"]>;
export type PayrollRunSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollMonth?: boolean;
    payrollYear?: boolean;
    periodStart?: boolean;
    periodEnd?: boolean;
    payDate?: boolean;
    status?: boolean;
    lopCalculationMethod?: boolean;
    statutoryRuleVersion?: boolean;
    calculatedAt?: boolean;
    approvedAt?: boolean;
    finalizedAt?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["payrollRun"]>;
export type PayrollRunSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollMonth?: boolean;
    payrollYear?: boolean;
    periodStart?: boolean;
    periodEnd?: boolean;
    payDate?: boolean;
    status?: boolean;
    lopCalculationMethod?: boolean;
    statutoryRuleVersion?: boolean;
    calculatedAt?: boolean;
    approvedAt?: boolean;
    finalizedAt?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["payrollRun"]>;
export type PayrollRunSelectScalar = {
    id?: boolean;
    payrollMonth?: boolean;
    payrollYear?: boolean;
    periodStart?: boolean;
    periodEnd?: boolean;
    payDate?: boolean;
    status?: boolean;
    lopCalculationMethod?: boolean;
    statutoryRuleVersion?: boolean;
    calculatedAt?: boolean;
    approvedAt?: boolean;
    finalizedAt?: boolean;
    notes?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type PayrollRunOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollMonth" | "payrollYear" | "periodStart" | "periodEnd" | "payDate" | "status" | "lopCalculationMethod" | "statutoryRuleVersion" | "calculatedAt" | "approvedAt" | "finalizedAt" | "notes" | "createdAt" | "updatedAt", ExtArgs["result"]["payrollRun"]>;
export type PayrollRunInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | Prisma.PayrollRun$itemsArgs<ExtArgs>;
    _count?: boolean | Prisma.PayrollRunCountOutputTypeDefaultArgs<ExtArgs>;
};
export type PayrollRunIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type PayrollRunIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $PayrollRunPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollRun";
    objects: {
        items: Prisma.$PayrollItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollMonth: number;
        payrollYear: number;
        periodStart: Date;
        periodEnd: Date;
        payDate: Date | null;
        status: $Enums.PayrollRunStatus;
        lopCalculationMethod: $Enums.LOPCalculationMethod;
        statutoryRuleVersion: string | null;
        calculatedAt: Date | null;
        approvedAt: Date | null;
        finalizedAt: Date | null;
        notes: string | null;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["payrollRun"]>;
    composites: {};
};
export type PayrollRunGetPayload<S extends boolean | null | undefined | PayrollRunDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload, S>;
export type PayrollRunCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollRunFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollRunCountAggregateInputType | true;
};
export interface PayrollRunDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollRun'];
        meta: {
            name: 'PayrollRun';
        };
    };
    findUnique<T extends PayrollRunFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollRunFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollRunFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollRunFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollRunFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollRunFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollRunFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollRunFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollRunFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollRunFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollRunCreateArgs>(args: Prisma.SelectSubset<T, PayrollRunCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollRunCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollRunCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollRunCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollRunCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollRunDeleteArgs>(args: Prisma.SelectSubset<T, PayrollRunDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollRunUpdateArgs>(args: Prisma.SelectSubset<T, PayrollRunUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollRunDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollRunDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollRunUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollRunUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollRunUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollRunUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollRunUpsertArgs>(args: Prisma.SelectSubset<T, PayrollRunUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollRunClient<runtime.Types.Result.GetResult<Prisma.$PayrollRunPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollRunCountArgs>(args?: Prisma.Subset<T, PayrollRunCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollRunCountAggregateOutputType> : number>;
    aggregate<T extends PayrollRunAggregateArgs>(args: Prisma.Subset<T, PayrollRunAggregateArgs>): Prisma.PrismaPromise<GetPayrollRunAggregateType<T>>;
    groupBy<T extends PayrollRunGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollRunGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollRunGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollRunGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollRunGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollRunFieldRefs;
}
export interface Prisma__PayrollRunClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    items<T extends Prisma.PayrollRun$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollRun$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollRunFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollRun", 'String'>;
    readonly payrollMonth: Prisma.FieldRef<"PayrollRun", 'Int'>;
    readonly payrollYear: Prisma.FieldRef<"PayrollRun", 'Int'>;
    readonly periodStart: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly periodEnd: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly payDate: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly status: Prisma.FieldRef<"PayrollRun", 'PayrollRunStatus'>;
    readonly lopCalculationMethod: Prisma.FieldRef<"PayrollRun", 'LOPCalculationMethod'>;
    readonly statutoryRuleVersion: Prisma.FieldRef<"PayrollRun", 'String'>;
    readonly calculatedAt: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly approvedAt: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly finalizedAt: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly notes: Prisma.FieldRef<"PayrollRun", 'String'>;
    readonly createdAt: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PayrollRun", 'DateTime'>;
}
export type PayrollRunFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where: Prisma.PayrollRunWhereUniqueInput;
};
export type PayrollRunFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where: Prisma.PayrollRunWhereUniqueInput;
};
export type PayrollRunFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where?: Prisma.PayrollRunWhereInput;
    orderBy?: Prisma.PayrollRunOrderByWithRelationInput | Prisma.PayrollRunOrderByWithRelationInput[];
    cursor?: Prisma.PayrollRunWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollRunScalarFieldEnum | Prisma.PayrollRunScalarFieldEnum[];
};
export type PayrollRunFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where?: Prisma.PayrollRunWhereInput;
    orderBy?: Prisma.PayrollRunOrderByWithRelationInput | Prisma.PayrollRunOrderByWithRelationInput[];
    cursor?: Prisma.PayrollRunWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollRunScalarFieldEnum | Prisma.PayrollRunScalarFieldEnum[];
};
export type PayrollRunFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where?: Prisma.PayrollRunWhereInput;
    orderBy?: Prisma.PayrollRunOrderByWithRelationInput | Prisma.PayrollRunOrderByWithRelationInput[];
    cursor?: Prisma.PayrollRunWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollRunScalarFieldEnum | Prisma.PayrollRunScalarFieldEnum[];
};
export type PayrollRunCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollRunCreateInput, Prisma.PayrollRunUncheckedCreateInput>;
};
export type PayrollRunCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollRunCreateManyInput | Prisma.PayrollRunCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollRunCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    data: Prisma.PayrollRunCreateManyInput | Prisma.PayrollRunCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollRunUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollRunUpdateInput, Prisma.PayrollRunUncheckedUpdateInput>;
    where: Prisma.PayrollRunWhereUniqueInput;
};
export type PayrollRunUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollRunUpdateManyMutationInput, Prisma.PayrollRunUncheckedUpdateManyInput>;
    where?: Prisma.PayrollRunWhereInput;
    limit?: number;
};
export type PayrollRunUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollRunUpdateManyMutationInput, Prisma.PayrollRunUncheckedUpdateManyInput>;
    where?: Prisma.PayrollRunWhereInput;
    limit?: number;
};
export type PayrollRunUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where: Prisma.PayrollRunWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollRunCreateInput, Prisma.PayrollRunUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollRunUpdateInput, Prisma.PayrollRunUncheckedUpdateInput>;
};
export type PayrollRunDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
    where: Prisma.PayrollRunWhereUniqueInput;
};
export type PayrollRunDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollRunWhereInput;
    limit?: number;
};
export type PayrollRun$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollItemSelect<ExtArgs> | null;
    omit?: Prisma.PayrollItemOmit<ExtArgs> | null;
    include?: Prisma.PayrollItemInclude<ExtArgs> | null;
    where?: Prisma.PayrollItemWhereInput;
    orderBy?: Prisma.PayrollItemOrderByWithRelationInput | Prisma.PayrollItemOrderByWithRelationInput[];
    cursor?: Prisma.PayrollItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollItemScalarFieldEnum | Prisma.PayrollItemScalarFieldEnum[];
};
export type PayrollRunDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollRunSelect<ExtArgs> | null;
    omit?: Prisma.PayrollRunOmit<ExtArgs> | null;
    include?: Prisma.PayrollRunInclude<ExtArgs> | null;
};
