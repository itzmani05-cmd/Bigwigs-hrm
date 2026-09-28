import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PayrollLineModel = runtime.Types.Result.DefaultSelection<Prisma.$PayrollLinePayload>;
export type AggregatePayrollLine = {
    _count: PayrollLineCountAggregateOutputType | null;
    _avg: PayrollLineAvgAggregateOutputType | null;
    _sum: PayrollLineSumAggregateOutputType | null;
    _min: PayrollLineMinAggregateOutputType | null;
    _max: PayrollLineMaxAggregateOutputType | null;
};
export type PayrollLineAvgAggregateOutputType = {
    quantity: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    displayOrder: number | null;
};
export type PayrollLineSumAggregateOutputType = {
    quantity: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    displayOrder: number | null;
};
export type PayrollLineMinAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    componentId: string | null;
    type: $Enums.PayrollLineType | null;
    quantity: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    calculationDescription: string | null;
    displayOrder: number | null;
    createdAt: Date | null;
};
export type PayrollLineMaxAggregateOutputType = {
    id: string | null;
    payrollItemId: string | null;
    componentId: string | null;
    type: $Enums.PayrollLineType | null;
    quantity: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    amount: runtime.Decimal | null;
    calculationDescription: string | null;
    displayOrder: number | null;
    createdAt: Date | null;
};
export type PayrollLineCountAggregateOutputType = {
    id: number;
    payrollItemId: number;
    componentId: number;
    type: number;
    quantity: number;
    rate: number;
    baseAmount: number;
    amount: number;
    calculationDescription: number;
    displayOrder: number;
    createdAt: number;
    _all: number;
};
export type PayrollLineAvgAggregateInputType = {
    quantity?: true;
    rate?: true;
    baseAmount?: true;
    amount?: true;
    displayOrder?: true;
};
export type PayrollLineSumAggregateInputType = {
    quantity?: true;
    rate?: true;
    baseAmount?: true;
    amount?: true;
    displayOrder?: true;
};
export type PayrollLineMinAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    componentId?: true;
    type?: true;
    quantity?: true;
    rate?: true;
    baseAmount?: true;
    amount?: true;
    calculationDescription?: true;
    displayOrder?: true;
    createdAt?: true;
};
export type PayrollLineMaxAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    componentId?: true;
    type?: true;
    quantity?: true;
    rate?: true;
    baseAmount?: true;
    amount?: true;
    calculationDescription?: true;
    displayOrder?: true;
    createdAt?: true;
};
export type PayrollLineCountAggregateInputType = {
    id?: true;
    payrollItemId?: true;
    componentId?: true;
    type?: true;
    quantity?: true;
    rate?: true;
    baseAmount?: true;
    amount?: true;
    calculationDescription?: true;
    displayOrder?: true;
    createdAt?: true;
    _all?: true;
};
export type PayrollLineAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLineWhereInput;
    orderBy?: Prisma.PayrollLineOrderByWithRelationInput | Prisma.PayrollLineOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLineWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PayrollLineCountAggregateInputType;
    _avg?: PayrollLineAvgAggregateInputType;
    _sum?: PayrollLineSumAggregateInputType;
    _min?: PayrollLineMinAggregateInputType;
    _max?: PayrollLineMaxAggregateInputType;
};
export type GetPayrollLineAggregateType<T extends PayrollLineAggregateArgs> = {
    [P in keyof T & keyof AggregatePayrollLine]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePayrollLine[P]> : Prisma.GetScalarType<T[P], AggregatePayrollLine[P]>;
};
export type PayrollLineGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLineWhereInput;
    orderBy?: Prisma.PayrollLineOrderByWithAggregationInput | Prisma.PayrollLineOrderByWithAggregationInput[];
    by: Prisma.PayrollLineScalarFieldEnum[] | Prisma.PayrollLineScalarFieldEnum;
    having?: Prisma.PayrollLineScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PayrollLineCountAggregateInputType | true;
    _avg?: PayrollLineAvgAggregateInputType;
    _sum?: PayrollLineSumAggregateInputType;
    _min?: PayrollLineMinAggregateInputType;
    _max?: PayrollLineMaxAggregateInputType;
};
export type PayrollLineGroupByOutputType = {
    id: string;
    payrollItemId: string;
    componentId: string;
    type: $Enums.PayrollLineType;
    quantity: runtime.Decimal | null;
    rate: runtime.Decimal | null;
    baseAmount: runtime.Decimal | null;
    amount: runtime.Decimal;
    calculationDescription: string | null;
    displayOrder: number;
    createdAt: Date;
    _count: PayrollLineCountAggregateOutputType | null;
    _avg: PayrollLineAvgAggregateOutputType | null;
    _sum: PayrollLineSumAggregateOutputType | null;
    _min: PayrollLineMinAggregateOutputType | null;
    _max: PayrollLineMaxAggregateOutputType | null;
};
export type GetPayrollLineGroupByPayload<T extends PayrollLineGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PayrollLineGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PayrollLineGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PayrollLineGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PayrollLineGroupByOutputType[P]>;
}>>;
export type PayrollLineWhereInput = {
    AND?: Prisma.PayrollLineWhereInput | Prisma.PayrollLineWhereInput[];
    OR?: Prisma.PayrollLineWhereInput[];
    NOT?: Prisma.PayrollLineWhereInput | Prisma.PayrollLineWhereInput[];
    id?: Prisma.UuidFilter<"PayrollLine"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollLine"> | string;
    componentId?: Prisma.UuidFilter<"PayrollLine"> | string;
    type?: Prisma.EnumPayrollLineTypeFilter<"PayrollLine"> | $Enums.PayrollLineType;
    quantity?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollLine"> | string | null;
    displayOrder?: Prisma.IntFilter<"PayrollLine"> | number;
    createdAt?: Prisma.DateTimeFilter<"PayrollLine"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
};
export type PayrollLineOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrderInput | Prisma.SortOrder;
    rate?: Prisma.SortOrderInput | Prisma.SortOrder;
    baseAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    payrollItem?: Prisma.PayrollItemOrderByWithRelationInput;
    component?: Prisma.SalaryComponentOrderByWithRelationInput;
};
export type PayrollLineWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.PayrollLineWhereInput | Prisma.PayrollLineWhereInput[];
    OR?: Prisma.PayrollLineWhereInput[];
    NOT?: Prisma.PayrollLineWhereInput | Prisma.PayrollLineWhereInput[];
    payrollItemId?: Prisma.UuidFilter<"PayrollLine"> | string;
    componentId?: Prisma.UuidFilter<"PayrollLine"> | string;
    type?: Prisma.EnumPayrollLineTypeFilter<"PayrollLine"> | $Enums.PayrollLineType;
    quantity?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollLine"> | string | null;
    displayOrder?: Prisma.IntFilter<"PayrollLine"> | number;
    createdAt?: Prisma.DateTimeFilter<"PayrollLine"> | Date | string;
    payrollItem?: Prisma.XOR<Prisma.PayrollItemScalarRelationFilter, Prisma.PayrollItemWhereInput>;
    component?: Prisma.XOR<Prisma.SalaryComponentScalarRelationFilter, Prisma.SalaryComponentWhereInput>;
}, "id">;
export type PayrollLineOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrderInput | Prisma.SortOrder;
    rate?: Prisma.SortOrderInput | Prisma.SortOrder;
    baseAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrderInput | Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.PayrollLineCountOrderByAggregateInput;
    _avg?: Prisma.PayrollLineAvgOrderByAggregateInput;
    _max?: Prisma.PayrollLineMaxOrderByAggregateInput;
    _min?: Prisma.PayrollLineMinOrderByAggregateInput;
    _sum?: Prisma.PayrollLineSumOrderByAggregateInput;
};
export type PayrollLineScalarWhereWithAggregatesInput = {
    AND?: Prisma.PayrollLineScalarWhereWithAggregatesInput | Prisma.PayrollLineScalarWhereWithAggregatesInput[];
    OR?: Prisma.PayrollLineScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PayrollLineScalarWhereWithAggregatesInput | Prisma.PayrollLineScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"PayrollLine"> | string;
    payrollItemId?: Prisma.UuidWithAggregatesFilter<"PayrollLine"> | string;
    componentId?: Prisma.UuidWithAggregatesFilter<"PayrollLine"> | string;
    type?: Prisma.EnumPayrollLineTypeWithAggregatesFilter<"PayrollLine"> | $Enums.PayrollLineType;
    quantity?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.DecimalNullableWithAggregatesFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalWithAggregatesFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableWithAggregatesFilter<"PayrollLine"> | string | null;
    displayOrder?: Prisma.IntWithAggregatesFilter<"PayrollLine"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PayrollLine"> | Date | string;
};
export type PayrollLineCreateInput = {
    id?: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutLinesInput;
    component: Prisma.SalaryComponentCreateNestedOneWithoutPayrollLinesInput;
};
export type PayrollLineUncheckedCreateInput = {
    id?: string;
    payrollItemId: string;
    componentId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutLinesNestedInput;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutPayrollLinesNestedInput;
};
export type PayrollLineUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineCreateManyInput = {
    id?: string;
    payrollItemId: string;
    componentId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineListRelationFilter = {
    every?: Prisma.PayrollLineWhereInput;
    some?: Prisma.PayrollLineWhereInput;
    none?: Prisma.PayrollLineWhereInput;
};
export type PayrollLineOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PayrollLineCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLineAvgOrderByAggregateInput = {
    quantity?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type PayrollLineMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLineMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    payrollItemId?: Prisma.SortOrder;
    componentId?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    calculationDescription?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type PayrollLineSumOrderByAggregateInput = {
    quantity?: Prisma.SortOrder;
    rate?: Prisma.SortOrder;
    baseAmount?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    displayOrder?: Prisma.SortOrder;
};
export type PayrollLineCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput> | Prisma.PayrollLineCreateWithoutComponentInput[] | Prisma.PayrollLineUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutComponentInput | Prisma.PayrollLineCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.PayrollLineCreateManyComponentInputEnvelope;
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
};
export type PayrollLineUncheckedCreateNestedManyWithoutComponentInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput> | Prisma.PayrollLineCreateWithoutComponentInput[] | Prisma.PayrollLineUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutComponentInput | Prisma.PayrollLineCreateOrConnectWithoutComponentInput[];
    createMany?: Prisma.PayrollLineCreateManyComponentInputEnvelope;
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
};
export type PayrollLineUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput> | Prisma.PayrollLineCreateWithoutComponentInput[] | Prisma.PayrollLineUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutComponentInput | Prisma.PayrollLineCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.PayrollLineUpsertWithWhereUniqueWithoutComponentInput | Prisma.PayrollLineUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.PayrollLineCreateManyComponentInputEnvelope;
    set?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    disconnect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    delete?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    update?: Prisma.PayrollLineUpdateWithWhereUniqueWithoutComponentInput | Prisma.PayrollLineUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.PayrollLineUpdateManyWithWhereWithoutComponentInput | Prisma.PayrollLineUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
};
export type PayrollLineUncheckedUpdateManyWithoutComponentNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput> | Prisma.PayrollLineCreateWithoutComponentInput[] | Prisma.PayrollLineUncheckedCreateWithoutComponentInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutComponentInput | Prisma.PayrollLineCreateOrConnectWithoutComponentInput[];
    upsert?: Prisma.PayrollLineUpsertWithWhereUniqueWithoutComponentInput | Prisma.PayrollLineUpsertWithWhereUniqueWithoutComponentInput[];
    createMany?: Prisma.PayrollLineCreateManyComponentInputEnvelope;
    set?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    disconnect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    delete?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    update?: Prisma.PayrollLineUpdateWithWhereUniqueWithoutComponentInput | Prisma.PayrollLineUpdateWithWhereUniqueWithoutComponentInput[];
    updateMany?: Prisma.PayrollLineUpdateManyWithWhereWithoutComponentInput | Prisma.PayrollLineUpdateManyWithWhereWithoutComponentInput[];
    deleteMany?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
};
export type PayrollLineCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLineCreateWithoutPayrollItemInput[] | Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLineCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
};
export type PayrollLineUncheckedCreateNestedManyWithoutPayrollItemInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLineCreateWithoutPayrollItemInput[] | Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLineCreateManyPayrollItemInputEnvelope;
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
};
export type PayrollLineUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLineCreateWithoutPayrollItemInput[] | Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollLineUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLineUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLineCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    disconnect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    delete?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    update?: Prisma.PayrollLineUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLineUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollLineUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollLineUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
};
export type PayrollLineUncheckedUpdateManyWithoutPayrollItemNestedInput = {
    create?: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput> | Prisma.PayrollLineCreateWithoutPayrollItemInput[] | Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput[];
    connectOrCreate?: Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput | Prisma.PayrollLineCreateOrConnectWithoutPayrollItemInput[];
    upsert?: Prisma.PayrollLineUpsertWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLineUpsertWithWhereUniqueWithoutPayrollItemInput[];
    createMany?: Prisma.PayrollLineCreateManyPayrollItemInputEnvelope;
    set?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    disconnect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    delete?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    connect?: Prisma.PayrollLineWhereUniqueInput | Prisma.PayrollLineWhereUniqueInput[];
    update?: Prisma.PayrollLineUpdateWithWhereUniqueWithoutPayrollItemInput | Prisma.PayrollLineUpdateWithWhereUniqueWithoutPayrollItemInput[];
    updateMany?: Prisma.PayrollLineUpdateManyWithWhereWithoutPayrollItemInput | Prisma.PayrollLineUpdateManyWithWhereWithoutPayrollItemInput[];
    deleteMany?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
};
export type EnumPayrollLineTypeFieldUpdateOperationsInput = {
    set?: $Enums.PayrollLineType;
};
export type PayrollLineCreateWithoutComponentInput = {
    id?: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
    payrollItem: Prisma.PayrollItemCreateNestedOneWithoutLinesInput;
};
export type PayrollLineUncheckedCreateWithoutComponentInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineCreateOrConnectWithoutComponentInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput>;
};
export type PayrollLineCreateManyComponentInputEnvelope = {
    data: Prisma.PayrollLineCreateManyComponentInput | Prisma.PayrollLineCreateManyComponentInput[];
    skipDuplicates?: boolean;
};
export type PayrollLineUpsertWithWhereUniqueWithoutComponentInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollLineUpdateWithoutComponentInput, Prisma.PayrollLineUncheckedUpdateWithoutComponentInput>;
    create: Prisma.XOR<Prisma.PayrollLineCreateWithoutComponentInput, Prisma.PayrollLineUncheckedCreateWithoutComponentInput>;
};
export type PayrollLineUpdateWithWhereUniqueWithoutComponentInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollLineUpdateWithoutComponentInput, Prisma.PayrollLineUncheckedUpdateWithoutComponentInput>;
};
export type PayrollLineUpdateManyWithWhereWithoutComponentInput = {
    where: Prisma.PayrollLineScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollLineUpdateManyMutationInput, Prisma.PayrollLineUncheckedUpdateManyWithoutComponentInput>;
};
export type PayrollLineScalarWhereInput = {
    AND?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
    OR?: Prisma.PayrollLineScalarWhereInput[];
    NOT?: Prisma.PayrollLineScalarWhereInput | Prisma.PayrollLineScalarWhereInput[];
    id?: Prisma.UuidFilter<"PayrollLine"> | string;
    payrollItemId?: Prisma.UuidFilter<"PayrollLine"> | string;
    componentId?: Prisma.UuidFilter<"PayrollLine"> | string;
    type?: Prisma.EnumPayrollLineTypeFilter<"PayrollLine"> | $Enums.PayrollLineType;
    quantity?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.DecimalNullableFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFilter<"PayrollLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.StringNullableFilter<"PayrollLine"> | string | null;
    displayOrder?: Prisma.IntFilter<"PayrollLine"> | number;
    createdAt?: Prisma.DateTimeFilter<"PayrollLine"> | Date | string;
};
export type PayrollLineCreateWithoutPayrollItemInput = {
    id?: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
    component: Prisma.SalaryComponentCreateNestedOneWithoutPayrollLinesInput;
};
export type PayrollLineUncheckedCreateWithoutPayrollItemInput = {
    id?: string;
    componentId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineCreateOrConnectWithoutPayrollItemInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollLineCreateManyPayrollItemInputEnvelope = {
    data: Prisma.PayrollLineCreateManyPayrollItemInput | Prisma.PayrollLineCreateManyPayrollItemInput[];
    skipDuplicates?: boolean;
};
export type PayrollLineUpsertWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    update: Prisma.XOR<Prisma.PayrollLineUpdateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedUpdateWithoutPayrollItemInput>;
    create: Prisma.XOR<Prisma.PayrollLineCreateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedCreateWithoutPayrollItemInput>;
};
export type PayrollLineUpdateWithWhereUniqueWithoutPayrollItemInput = {
    where: Prisma.PayrollLineWhereUniqueInput;
    data: Prisma.XOR<Prisma.PayrollLineUpdateWithoutPayrollItemInput, Prisma.PayrollLineUncheckedUpdateWithoutPayrollItemInput>;
};
export type PayrollLineUpdateManyWithWhereWithoutPayrollItemInput = {
    where: Prisma.PayrollLineScalarWhereInput;
    data: Prisma.XOR<Prisma.PayrollLineUpdateManyMutationInput, Prisma.PayrollLineUncheckedUpdateManyWithoutPayrollItemInput>;
};
export type PayrollLineCreateManyComponentInput = {
    id?: string;
    payrollItemId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    payrollItem?: Prisma.PayrollItemUpdateOneRequiredWithoutLinesNestedInput;
};
export type PayrollLineUncheckedUpdateWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineUncheckedUpdateManyWithoutComponentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    payrollItemId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineCreateManyPayrollItemInput = {
    id?: string;
    componentId: string;
    type: $Enums.PayrollLineType;
    quantity?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: string | null;
    displayOrder?: number;
    createdAt?: Date | string;
};
export type PayrollLineUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    component?: Prisma.SalaryComponentUpdateOneRequiredWithoutPayrollLinesNestedInput;
};
export type PayrollLineUncheckedUpdateWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineUncheckedUpdateManyWithoutPayrollItemInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    componentId?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.EnumPayrollLineTypeFieldUpdateOperationsInput | $Enums.PayrollLineType;
    quantity?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    rate?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    baseAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    calculationDescription?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    displayOrder?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PayrollLineSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    componentId?: boolean;
    type?: boolean;
    quantity?: boolean;
    rate?: boolean;
    baseAmount?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    displayOrder?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLine"]>;
export type PayrollLineSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    componentId?: boolean;
    type?: boolean;
    quantity?: boolean;
    rate?: boolean;
    baseAmount?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    displayOrder?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLine"]>;
export type PayrollLineSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    payrollItemId?: boolean;
    componentId?: boolean;
    type?: boolean;
    quantity?: boolean;
    rate?: boolean;
    baseAmount?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    displayOrder?: boolean;
    createdAt?: boolean;
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["payrollLine"]>;
export type PayrollLineSelectScalar = {
    id?: boolean;
    payrollItemId?: boolean;
    componentId?: boolean;
    type?: boolean;
    quantity?: boolean;
    rate?: boolean;
    baseAmount?: boolean;
    amount?: boolean;
    calculationDescription?: boolean;
    displayOrder?: boolean;
    createdAt?: boolean;
};
export type PayrollLineOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "payrollItemId" | "componentId" | "type" | "quantity" | "rate" | "baseAmount" | "amount" | "calculationDescription" | "displayOrder" | "createdAt", ExtArgs["result"]["payrollLine"]>;
export type PayrollLineInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
};
export type PayrollLineIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
};
export type PayrollLineIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    payrollItem?: boolean | Prisma.PayrollItemDefaultArgs<ExtArgs>;
    component?: boolean | Prisma.SalaryComponentDefaultArgs<ExtArgs>;
};
export type $PayrollLinePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PayrollLine";
    objects: {
        payrollItem: Prisma.$PayrollItemPayload<ExtArgs>;
        component: Prisma.$SalaryComponentPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        payrollItemId: string;
        componentId: string;
        type: $Enums.PayrollLineType;
        quantity: runtime.Decimal | null;
        rate: runtime.Decimal | null;
        baseAmount: runtime.Decimal | null;
        amount: runtime.Decimal;
        calculationDescription: string | null;
        displayOrder: number;
        createdAt: Date;
    }, ExtArgs["result"]["payrollLine"]>;
    composites: {};
};
export type PayrollLineGetPayload<S extends boolean | null | undefined | PayrollLineDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload, S>;
export type PayrollLineCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PayrollLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PayrollLineCountAggregateInputType | true;
};
export interface PayrollLineDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PayrollLine'];
        meta: {
            name: 'PayrollLine';
        };
    };
    findUnique<T extends PayrollLineFindUniqueArgs>(args: Prisma.SelectSubset<T, PayrollLineFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PayrollLineFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PayrollLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PayrollLineFindFirstArgs>(args?: Prisma.SelectSubset<T, PayrollLineFindFirstArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PayrollLineFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PayrollLineFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PayrollLineFindManyArgs>(args?: Prisma.SelectSubset<T, PayrollLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PayrollLineCreateArgs>(args: Prisma.SelectSubset<T, PayrollLineCreateArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PayrollLineCreateManyArgs>(args?: Prisma.SelectSubset<T, PayrollLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends PayrollLineCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, PayrollLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends PayrollLineDeleteArgs>(args: Prisma.SelectSubset<T, PayrollLineDeleteArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PayrollLineUpdateArgs>(args: Prisma.SelectSubset<T, PayrollLineUpdateArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PayrollLineDeleteManyArgs>(args?: Prisma.SelectSubset<T, PayrollLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PayrollLineUpdateManyArgs>(args: Prisma.SelectSubset<T, PayrollLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends PayrollLineUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, PayrollLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends PayrollLineUpsertArgs>(args: Prisma.SelectSubset<T, PayrollLineUpsertArgs<ExtArgs>>): Prisma.Prisma__PayrollLineClient<runtime.Types.Result.GetResult<Prisma.$PayrollLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PayrollLineCountArgs>(args?: Prisma.Subset<T, PayrollLineCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PayrollLineCountAggregateOutputType> : number>;
    aggregate<T extends PayrollLineAggregateArgs>(args: Prisma.Subset<T, PayrollLineAggregateArgs>): Prisma.PrismaPromise<GetPayrollLineAggregateType<T>>;
    groupBy<T extends PayrollLineGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PayrollLineGroupByArgs['orderBy'];
    } : {
        orderBy?: PayrollLineGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PayrollLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPayrollLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PayrollLineFieldRefs;
}
export interface Prisma__PayrollLineClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    payrollItem<T extends Prisma.PayrollItemDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PayrollItemDefaultArgs<ExtArgs>>): Prisma.Prisma__PayrollItemClient<runtime.Types.Result.GetResult<Prisma.$PayrollItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    component<T extends Prisma.SalaryComponentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.SalaryComponentDefaultArgs<ExtArgs>>): Prisma.Prisma__SalaryComponentClient<runtime.Types.Result.GetResult<Prisma.$SalaryComponentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PayrollLineFieldRefs {
    readonly id: Prisma.FieldRef<"PayrollLine", 'String'>;
    readonly payrollItemId: Prisma.FieldRef<"PayrollLine", 'String'>;
    readonly componentId: Prisma.FieldRef<"PayrollLine", 'String'>;
    readonly type: Prisma.FieldRef<"PayrollLine", 'PayrollLineType'>;
    readonly quantity: Prisma.FieldRef<"PayrollLine", 'Decimal'>;
    readonly rate: Prisma.FieldRef<"PayrollLine", 'Decimal'>;
    readonly baseAmount: Prisma.FieldRef<"PayrollLine", 'Decimal'>;
    readonly amount: Prisma.FieldRef<"PayrollLine", 'Decimal'>;
    readonly calculationDescription: Prisma.FieldRef<"PayrollLine", 'String'>;
    readonly displayOrder: Prisma.FieldRef<"PayrollLine", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"PayrollLine", 'DateTime'>;
}
export type PayrollLineFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where: Prisma.PayrollLineWhereUniqueInput;
};
export type PayrollLineFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where: Prisma.PayrollLineWhereUniqueInput;
};
export type PayrollLineFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where?: Prisma.PayrollLineWhereInput;
    orderBy?: Prisma.PayrollLineOrderByWithRelationInput | Prisma.PayrollLineOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLineScalarFieldEnum | Prisma.PayrollLineScalarFieldEnum[];
};
export type PayrollLineFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where?: Prisma.PayrollLineWhereInput;
    orderBy?: Prisma.PayrollLineOrderByWithRelationInput | Prisma.PayrollLineOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLineScalarFieldEnum | Prisma.PayrollLineScalarFieldEnum[];
};
export type PayrollLineFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where?: Prisma.PayrollLineWhereInput;
    orderBy?: Prisma.PayrollLineOrderByWithRelationInput | Prisma.PayrollLineOrderByWithRelationInput[];
    cursor?: Prisma.PayrollLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PayrollLineScalarFieldEnum | Prisma.PayrollLineScalarFieldEnum[];
};
export type PayrollLineCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLineCreateInput, Prisma.PayrollLineUncheckedCreateInput>;
};
export type PayrollLineCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PayrollLineCreateManyInput | Prisma.PayrollLineCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PayrollLineCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    data: Prisma.PayrollLineCreateManyInput | Prisma.PayrollLineCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.PayrollLineIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type PayrollLineUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLineUpdateInput, Prisma.PayrollLineUncheckedUpdateInput>;
    where: Prisma.PayrollLineWhereUniqueInput;
};
export type PayrollLineUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PayrollLineUpdateManyMutationInput, Prisma.PayrollLineUncheckedUpdateManyInput>;
    where?: Prisma.PayrollLineWhereInput;
    limit?: number;
};
export type PayrollLineUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PayrollLineUpdateManyMutationInput, Prisma.PayrollLineUncheckedUpdateManyInput>;
    where?: Prisma.PayrollLineWhereInput;
    limit?: number;
    include?: Prisma.PayrollLineIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type PayrollLineUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where: Prisma.PayrollLineWhereUniqueInput;
    create: Prisma.XOR<Prisma.PayrollLineCreateInput, Prisma.PayrollLineUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PayrollLineUpdateInput, Prisma.PayrollLineUncheckedUpdateInput>;
};
export type PayrollLineDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
    where: Prisma.PayrollLineWhereUniqueInput;
};
export type PayrollLineDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PayrollLineWhereInput;
    limit?: number;
};
export type PayrollLineDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PayrollLineSelect<ExtArgs> | null;
    omit?: Prisma.PayrollLineOmit<ExtArgs> | null;
    include?: Prisma.PayrollLineInclude<ExtArgs> | null;
};
