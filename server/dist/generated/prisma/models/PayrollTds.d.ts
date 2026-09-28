import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollTdsModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollTdsPayload>;
export type AggregatePayrollTds = {
    _count: PayrollTdsCountAggregateOutputType | null;
    _avg: PayrollTdsAvgAggregateOutputType | null;
    _sum: PayrollTdsSumAggregateOutputType | null;
    _min: PayrollTdsMinAggregateOutputType | null;
    _max: PayrollTdsMaxAggregateOutputType | null;
};
export type PayrollTdsAvgAggregateOutputType = {
    taxableIncomeYtd: runtime.Decimal | null;
    taxDeductedYtd: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollTdsSumAggregateOutputType = {
    taxableIncomeYtd: runtime.Decimal | null;
    taxDeductedYtd: runtime.Decimal | null;
    amount: runtime.Decimal | null;
};
export type PayrollTdsMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    taxComputationId: string | null;
    financialYear: string | null;
    taxableIncomeYtd: runtime.Decimal | null;
    taxDeductedYtd: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    calculationDescription: string | null;
    createdAt: Date | null;
};
export type PayrollTdsMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    taxComputationId: string | null;
    financialYear: string | null;
    taxableIncomeYtd: runtime.Decimal | null;
    taxDeductedYtd: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    calculationDescription: string | null;
    createdAt: Date | null;
};
export type PayrollTdsCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    taxComputationId: number;
    financialYear: number;
    taxableIncomeYtd: number;
    taxDeductedYtd: number;
    amount: number;
    calculationDescription: number;
    createdAt: number;
    _all: number;
};
export type PayrollTdsAvgAggregateInputType = {
    taxableIncomeYtd?: true;
    taxDeductedYtd?: true;
    amount?: true;
};
export type PayrollTdsSumAggregateInputType = {
    taxableIncomeYtd?: true;
    taxDeductedYtd?: true;
    amount?: true;
};
export type PayrollTdsMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    taxComputationId?: true;
    financialYear?: true;
    taxableIncomeYtd?: true;
    taxDeductedYtd?: true;
    amount?: true;
    calculationDescription?: true;
    createdAt?: true;
};
export type PayrollTdsMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    taxComputationId?: true;
    financialYear?: true;
    taxableIncomeYtd?: true;
    taxDeductedYtd?: true;
    amount?: true;
    calculationDescription?: true;
    createdAt?: true;
};
export type PayrollTdsCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    taxComputationId?: true;
    financialYear?: true;
    taxableIncomeYtd?: true;
    taxDeductedYtd?: true;
    amount?: true;
    calculationDescription?: true;
    createdAt?: true;
    _all?: true;
};
export type PayrollTdsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollTdsWhereInput;
    orderBy?: Prisma.PayrollTdsOrderByWithRelationInput | Prisma.PayrollTdsOrderByWithRelationInput[];
    cursor?: Prisma.PayrollTdsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollTdsCountAggregateInputType;
    _avg?: PayrollTdsAvgAggregateInputType;
    _sum?: PayrollTdsSumAggregateInputType;
    _min?: PayrollTdsMinAggregateInputType;
    _max?: PayrollTdsMaxAggregateInputType;
};
export type GetPayrollTdsAggregateType<T extends PayrollTdsAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollTds]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollTds[P]> : Prisma.GetScalarType<T[P], AggregatePayrollTds[P]>;
};
export type PayrollTdsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollTdsWhereInput;
    orderBy?: Prisma.PayrollTdsOrderByWithAggregationInput | Prisma.PayrollTdsOrderByWithAggregationInput[];
    by: Prisma.PayrollTdsScalarFieldEnum[] | Prisma.PayrollTdsScalarFieldEnum;
    having?: Prisma.PayrollTdsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollTdsCountAggregateInputType | true;
    _avg?: PayrollTdsAvgAggregateInputType;
    _sum?: PayrollTdsSumAggregateInputType;
    _min?: PayrollTdsMinAggregateInputType;
    _max?: PayrollTdsMaxAggregateInputType;
};
export type PayrollTdsGroupByOutputType = {
    id: string;
    payrollItemId: string;
    taxComputationId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal;
    taxDeductedYtd: runtime.Decimal;
    amount: runtime.Decimal;
    calculationDescription: string | null;
    createdAt: Date;
    _count: PayrollTdsCountAggregateOutputType | null;
    _avg: PayrollTdsAvgAggregateOutputType | null;
    _sum: PayrollTdsSumAggregateOutputType | null;
    _min: PayrollTdsMinAggregateOutputType | null;
    _max: PayrollTdsMaxAggregateOutputType | null;
};
export type GetPayrollTdsGroupByPayload<T extends PayrollTdsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollTdsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollTdsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollTdsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollTdsGroupByOutputType[P]>;
}>>;
export type PayrollTdsWhereInput = {
    AND?: Prisma.PayrollTdsWhereInput | Prisma.PayrollTdsWhereInput[];
    OR?: Prisma.PayrollTdsWhereInput[];
    NOT?: Prisma.PayrollTdsWhereInput | Prisma.PayrollTdsWhereInput[];
    id?: Prisma.UuidFilter<"PayrollTds"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollTds"> | string;
    taxComputationId?: Prisma.UuidFilter<"PayrollTds"> | string;
    financialYear?: Prisma.StringFilter<"PayrollTds"> | string;
    taxableIncomeYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollTds"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollTds"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    taxComputation?: Prisma.XOR<Prisma.TaxComputationScalarRelationFilter, Prisma.TaxComputationWhereInput>;
};
export type PayrollTdsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    taxComputationId?: Prisma.SortOrder;
    financialYear?: Prisma.SortOrder;
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
    taxComputation?: Prisma.TaxComputationOrderByWithRelationInput;
};
export type PayrollTdsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    payrollItemId?: string;
    AND?: Prisma.PayrollTdsWhereInput | Prisma.PayrollTdsWhereInput[];
    OR?: Prisma.PayrollTdsWhereInput[];
    NOT?: Prisma.PayrollTdsWhereInput | Prisma.PayrollTdsWhereInput[];
    taxComputationId?: Prisma.UuidFilter<"PayrollTds"> | string;
    financialYear?: Prisma.StringFilter<"PayrollTds"> | string;
    taxableIncomeYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollTds"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollTds"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    taxComputation?: Prisma.XOR<Prisma.TaxComputationScalarRelationFilter, Prisma.TaxComputationWhereInput>;
}, "id" | "payrollItemId">;
export type PayrollTdsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    taxComputationId?: Prisma.SortOrder;
    financialYear?: Prisma.SortOrder;
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollTdsCountOrderByAggregateInput;
    _avg?: Prisma.PayrollTdsAvgOrderByAggregateInput;
    _max?: Prisma.PayrollTdsMaxOrderByAggregateInput;
    _min?: Prisma.PayrollTdsMinOrderByAggregateInput;
    _sum?: Prisma.PayrollTdsSumOrderByAggregateInput;
};
export type PayrollTdsScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollTdsScalarWhereWithAggregatesInput | Prisma.PayrollTdsScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollTdsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollTdsScalarWhereWithAggregatesInput | Prisma.PayrollTdsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollTds"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"PayrollTds"> | string;
    taxComputationId?: Prisma.UuidWithAggregatesFilter<"PayrollTds"> | string;
    financialYear?: Prisma.StringWithAggregatesFilter<"PayrollTds"> | string;
    taxableIncomeYtd?: Prisma.DecimalWithAggregatesFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalWithAggregatesFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableWithAggregatesFilter<"PayrollTds"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollTds"> | Date | string;
};
export type PayrollTdsCreateInput = {
    id?: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutPayrollTdsInput;
    taxComputation: Prisma.TaxComputationCreateNestedOneWithoutPayrollTdsEntriesInput;
};
export type PayrollTdsUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    taxComputationId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type PayrollTdsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutPayrollTdsNestedInput;
    taxComputation?: Prisma.TaxComputationUpdateOneRequiredWithoutPayrollTdsEntriesNestedInput;
};
export type PayrollTdsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    taxComputationId?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsCreateManyInput = {
    id?: string;
    payrollItemId: string;
    taxComputationId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type PayrollTdsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    taxComputationId?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsNullableScalarRelationFilter = {
    is?: Prisma.PayrollTdsWhereInput | null;
    isNot?: Prisma.PayrollTdsWhereInput | null;
};
export type PayrollTdsListRelationFilter = {
    every?: Prisma.PayrollTdsWhereInput;
    some?: Prisma.PayrollTdsWhereInput;
    none?: Prisma.PayrollTdsWhereInput;
};
export type PayrollTdsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollTdsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    taxComputationId?: Prisma.SortOrder;
    financialYear?: Prisma.SortOrder;
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollTdsAvgOrderByAggregateInput = {
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollTdsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    taxComputationId?: Prisma.SortOrder;
    financialYear?: Prisma.SortOrder;
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollTdsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    taxComputationId?: Prisma.SortOrder;
    financialYear?: Prisma.SortOrder;
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollTdsSumOrderByAggregateInput = {
    taxableIncomeYtd?: Prisma.SortOrder;
    taxDeductedYtd?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
};
export type PayrollTdsCreateNestedOneWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutPayrollItemInput;
    connect?: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsUncheckedCreateNestedOneWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutPayrollItemInput;
    connect?: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsUpdateOneWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutPayrollItemInput;
    upsert?: Prisma.PayrollTdsUpsertWithoutPayrollItemInput;
    disconnect?: Prisma.PayrollTdsWhereInput | boolean;
    delete?: Prisma.PayrollTdsWhereInput | boolean;
    connect?: Prisma.PayrollTdsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PayrollTdsUpdateToOneWithWhereWithoutPayrollItemInput, Prisma.PayrollTdsUpdateWithoutPayrollItemInput>, Prisma.PayrollTdsUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollTdsUncheckedUpdateOneWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutPayrollItemInput;
    upsert?: Prisma.PayrollTdsUpsertWithoutPayrollItemInput;
    disconnect?: Prisma.PayrollTdsWhereInput | boolean;
    delete?: Prisma.PayrollTdsWhereInput | boolean;
    connect?: Prisma.PayrollTdsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PayrollTdsUpdateToOneWithWhereWithoutPayrollItemInput, Prisma.PayrollTdsUpdateWithoutPayrollItemInput>, Prisma.PayrollTdsUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollTdsCreateNestedManyWithoutTaxComputationInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput> | Prisma.PayrollTdsCreateWithoutTaxComputationInput[] | Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput[];
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput | Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput[];
    createMany?: Prisma.PayrollTdsCreateManyTaxComputationInputEnvelope;
    connect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
};
export type PayrollTdsUncheckedCreateNestedManyWithoutTaxComputationInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput> | Prisma.PayrollTdsCreateWithoutTaxComputationInput[] | Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput[];
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput | Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput[];
    createMany?: Prisma.PayrollTdsCreateManyTaxComputationInputEnvelope;
    connect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
};
export type PayrollTdsUpdateManyWithoutTaxComputationNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput> | Prisma.PayrollTdsCreateWithoutTaxComputationInput[] | Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput[];
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput | Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput[];
    upsert?: Prisma.PayrollTdsUpsertWithWhereUniqueWithoutTaxComputationInput | Prisma.PayrollTdsUpsertWithWhereUniqueWithoutTaxComputationInput[];
    createMany?: Prisma.PayrollTdsCreateManyTaxComputationInputEnvelope;
    set?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    disconnect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    delete?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    connect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    update?: Prisma.PayrollTdsUpdateWithWhereUniqueWithoutTaxComputationInput | Prisma.PayrollTdsUpdateWithWhereUniqueWithoutTaxComputationInput[];
    updateMany?: Prisma.PayrollTdsUpdateManyWithWhereWithoutTaxComputationInput | Prisma.PayrollTdsUpdateManyWithWhereWithoutTaxComputationInput[];
    deleteMany?: Prisma.PayrollTdsScalarWhereInput | Prisma.PayrollTdsScalarWhereInput[];
};
export type PayrollTdsUncheckedUpdateManyWithoutTaxComputationNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput> | Prisma.PayrollTdsCreateWithoutTaxComputationInput[] | Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput[];
    connectOrCreate?: Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput | Prisma.PayrollTdsCreateOrConnectWithoutTaxComputationInput[];
    upsert?: Prisma.PayrollTdsUpsertWithWhereUniqueWithoutTaxComputationInput | Prisma.PayrollTdsUpsertWithWhereUniqueWithoutTaxComputationInput[];
    createMany?: Prisma.PayrollTdsCreateManyTaxComputationInputEnvelope;
    set?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    disconnect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    delete?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    connect?: Prisma.PayrollTdsWhereUniqueInput | Prisma.PayrollTdsWhereUniqueInput[];
    update?: Prisma.PayrollTdsUpdateWithWhereUniqueWithoutTaxComputationInput | Prisma.PayrollTdsUpdateWithWhereUniqueWithoutTaxComputationInput[];
    updateMany?: Prisma.PayrollTdsUpdateManyWithWhereWithoutTaxComputationInput | Prisma.PayrollTdsUpdateManyWithWhereWithoutTaxComputationInput[];
    deleteMany?: Prisma.PayrollTdsScalarWhereInput | Prisma.PayrollTdsScalarWhereInput[];
};
export type PayrollTdsCreateWithoutPayrollItemInput = {
    id?: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
    taxComputation: Prisma.TaxComputationCreateNestedOneWithoutPayrollTdsEntriesInput;
};
export type PayrollTdsUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    taxComputationId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type PayrollTdsCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollTdsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollTdsUpsertWithoutPayrollItemInput = {
    update: Prisma.XOR<Prisma.PayrollTdsUpdateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollTdsCreateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedCreateWithoutPayrollItemInput>;
    where?: Prisma.PayrollTdsWhereInput;
};
export type PayrollTdsUpdateToOneWithWhereWithoutPayrollItemInput = {
    where?: Prisma.PayrollTdsWhereInput;
    data: Prisma.XOR<Prisma.PayrollTdsUpdateWithoutPayrollItemInput, Prisma.PayrollTdsUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollTdsUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    taxComputation?: Prisma.TaxComputationUpdateOneRequiredWithoutPayrollTdsEntriesNestedInput;
};
export type PayrollTdsUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    taxComputationId?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsCreateWithoutTaxComputationInput = {
    id?: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutPayrollTdsInput;
};
export type PayrollTdsUncheckedCreateWithoutTaxComputationInput = {
    id?: string;
    payrollItemId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type PayrollTdsCreateOrConnectWithoutTaxComputationInput = {
    where: Prisma.PayrollTdsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput>;
};
export type PayrollTdsCreateManyTaxComputationInputEnvelope = {
    data: Prisma.PayrollTdsCreateManyTaxComputationInput | Prisma.PayrollTdsCreateManyTaxComputationInput[];
    skipDuplicates?: boolean;
};
export type PayrollTdsUpsertWithWhereUniqueWithoutTaxComputationInput = {
    where: Prisma.PayrollTdsWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollTdsUpdateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedUpdateWithoutTaxComputationInput>;
    create: Prisma.XOR<Prisma.PayrollTdsCreateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedCreateWithoutTaxComputationInput>;
};
export type PayrollTdsUpdateWithWhereUniqueWithoutTaxComputationInput = {
    where: Prisma.PayrollTdsWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollTdsUpdateWithoutTaxComputationInput, Prisma.PayrollTdsUncheckedUpdateWithoutTaxComputationInput>;
};
export type PayrollTdsUpdateManyWithWhereWithoutTaxComputationInput = {
    where: Prisma.PayrollTdsScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollTdsUpdateManyMutationInput, Prisma.PayrollTdsUncheckedUpdateManyWithoutTaxComputationInput>;
};
export type PayrollTdsScalarWhereInput = {
    AND?: Prisma.PayrollTdsScalarWhereInput | Prisma.PayrollTdsScalarWhereInput[];
    OR?: Prisma.PayrollTdsScalarWhereInput[];
    NOT?: Prisma.PayrollTdsScalarWhereInput | Prisma.PayrollTdsScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollTds"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollTds"> | string;
    taxComputationId?: Prisma.UuidFilter<"PayrollTds"> | string;
    financialYear?: Prisma.StringFilter<"PayrollTds"> | string;
    taxableIncomeYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFilter<"PayrollTds"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollTds"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"PayrollTds"> | Date | string;
};
export type PayrollTdsCreateManyTaxComputationInput = {
    id?: string;
    payrollItemId: string;
    financialYear: string;
    taxableIncomeYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd: runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    createdAt?: Date | string;
};
export type PayrollTdsUpdateWithoutTaxComputationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutPayrollTdsNestedInput;
};
export type PayrollTdsUncheckedUpdateWithoutTaxComputationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsUncheckedUpdateManyWithoutTaxComputationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    financialYear?: Prisma.StringFieldUpdateOperationsInput | string;
    taxableIncomeYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxDeductedYtd?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollTdsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    taxComputationId?: boolean;
    financialYear?: boolean;
    taxableIncomeYtd?: boolean;
    taxDeductedYtd?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollTds"]>;
export type PayrollTdsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    taxComputationId?: boolean;
    financialYear?: boolean;
    taxableIncomeYtd?: boolean;
    taxDeductedYtd?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollTds"]>;
export type PayrollTdsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    taxComputationId?: boolean;
    financialYear?: boolean;
    taxableIncomeYtd?: boolean;
    taxDeductedYtd?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollTds"]>;
export type PayrollTdsSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    taxComputationId?: boolean;
    financialYear?: boolean;
    taxableIncomeYtd?: boolean;
    taxDeductedYtd?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    createdAt?: boolean;
};
export type PayrollTdsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "taxComputationId" | "financialYear" | "taxableIncomeYtd" | "taxDeductedYtd" | "amount" | "calculationDescription" | "createdAt", ExtArgs["result"]["payrollTds"]>;
export type PayrollTdsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
};
export type PayrollTdsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
};
export type PayrollTdsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    taxComputation?: boolean | Prisma.TaxComputationDefaultArgs<ExtArgs>;
};
export type $PayrollTdsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollTds";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
        taxComputation: Prisma.$TaxComputationPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        taxComputationId: string;
        financialYear: string;
        taxableIncomeYtd: runtime.Decimal;
        taxDeductedYtd: runtime.Decimal;
        amount: runtime.Decimal;
        calculationDescription: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["payrollTds"]>;
    composites: {};
};
export type PayrollTdsGetPayload<S extends boolean | null | undefined | PayrollTdsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload, S>;
export type PayrollTdsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollTdsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollTdsCountAggregateInputType | true;
};
export interface PayrollTdsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollTds'];
        meta: {
            name: 'PayrollTds';
        };
    };
    findUnique<T extends PayrollTdsFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollTdsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollTdsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollTdsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollTdsFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollTdsFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollTdsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollTdsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollTdsFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollTdsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollTdsCreateArgs>(args: Prisma.SelectSubset<T, PayrollTdsCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollTdsCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollTdsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollTdsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollTdsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollTdsDeleteArgs>(args: Prisma.SelectSubset<T, PayrollTdsDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollTdsUpdateArgs>(args: Prisma.SelectSubset<T, PayrollTdsUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollTdsDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollTdsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollTdsUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollTdsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollTdsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollTdsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollTdsUpsertArgs>(args: Prisma.SelectSubset<T, PayrollTdsUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollTdsClient<runtime.Types.Result.GetResult<Prisma.$PayrollTdsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollTdsCountArgs>(args?: Prisma.Subset<T, PayrollTdsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollTdsCountAggregateOutputType> : number>;
    aggregate<T extends PayrollTdsAggregateArgs>(args: Prisma.Subset<T, PayrollTdsAggregateArgs>): Prisma.PrismaPromise<GetPayrollTdsAggregateType<T>>;
    groupBy<T extends PayrollTdsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollTdsGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollTdsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollTdsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollTdsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollTdsFieldRefs;
}
export interface Prisma__PayrollTdsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    taxComputation<T extends Prisma.TaxComputationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TaxComputationDefaultArgs<ExtArgs>>): Prisma.Prisma__TaxComputationClient<runtime.Types.Result.GetResult<Prisma.$TaxComputationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollTdsFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollTds", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollTds", 'String'>;
    readonly taxComputationId: Prisma.FieldRef<"PayrollTds", 'String'>;
    readonly financialYear: Prisma.FieldRef<"PayrollTds", 'String'>;
    readonly taxableIncomeYtd: Prisma.FieldRef<"PayrollTds", 'Decimal'>;
    readonly taxDeductedYtd: Prisma.FieldRef<"PayrollTds", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"PayrollTds", 'Decimal'>;
    readonly calculationDescription: Prisma.FieldRef<"PayrollTds", 'String'>;
    readonly createdAt: Prisma.FieldRef<"PayrollTds", 'DateTime'>;
}
export type PayrollTdsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where?: Prisma.PayrollTdsWhereInput;
    orderBy?: Prisma.PayrollTdsOrderByWithRelationInput | Prisma.PayrollTdsOrderByWithRelationInput[];
    cursor?: Prisma.PayrollTdsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollTdsScalarFieldEnum | Prisma.PayrollTdsScalarFieldEnum[];
};
export type PayrollTdsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where?: Prisma.PayrollTdsWhereInput;
    orderBy?: Prisma.PayrollTdsOrderByWithRelationInput | Prisma.PayrollTdsOrderByWithRelationInput[];
    cursor?: Prisma.PayrollTdsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollTdsScalarFieldEnum | Prisma.PayrollTdsScalarFieldEnum[];
};
export type PayrollTdsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where?: Prisma.PayrollTdsWhereInput;
    orderBy?: Prisma.PayrollTdsOrderByWithRelationInput | Prisma.PayrollTdsOrderByWithRelationInput[];
    cursor?: Prisma.PayrollTdsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollTdsScalarFieldEnum | Prisma.PayrollTdsScalarFieldEnum[];
};
export type PayrollTdsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollTdsCreateInput, Prisma.PayrollTdsUncheckedCreateInput>;
};
export type PayrollTdsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollTdsCreateManyInput | Prisma.PayrollTdsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollTdsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    data: Prisma.PayrollTdsCreateManyInput | Prisma.PayrollTdsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollTdsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollTdsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollTdsUpdateInput, Prisma.PayrollTdsUncheckedUpdateInput>;
    where: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollTdsUpdateManyMutationInput, Prisma.PayrollTdsUncheckedUpdateManyInput>;
    where?: Prisma.PayrollTdsWhereInput;
    limit?: number;
};
export type PayrollTdsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollTdsUpdateManyMutationInput, Prisma.PayrollTdsUncheckedUpdateManyInput>;
    where?: Prisma.PayrollTdsWhereInput;
    limit?: number;
    include?: Prisma.PayrollTdsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollTdsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where: Prisma.PayrollTdsWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollTdsCreateInput, Prisma.PayrollTdsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollTdsUpdateInput, Prisma.PayrollTdsUncheckedUpdateInput>;
};
export type PayrollTdsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
    where: Prisma.PayrollTdsWhereUniqueInput;
};
export type PayrollTdsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollTdsWhereInput;
    limit?: number;
};
export type PayrollTdsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollTdsSelect<ExtArgs> | null;
    omit?: Prisma.PayrollTdsOmit<ExtArgs> | null;
    include?: Prisma.PayrollTdsInclude<ExtArgs> | null;
};
